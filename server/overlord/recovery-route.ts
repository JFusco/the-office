import { followPolicy } from './follow-policy';
import { decision } from './supervision/contract';
import { supervisionInbox } from './supervision/inbox';
import { intervene } from './supervision/decision';
import { wake } from './investigation/wake';
import { timingSafeEqual } from 'node:crypto';
import { lstatSync } from 'node:fs';
import { join } from 'node:path';
import { z } from 'zod';
import { planningOwner } from '../incidents/action-planning';
import { DATA, ROOT } from '../office/config';
import type { ServiceContext } from '../office/http/context';
import { declaredWithin } from '../office/http/declared-length';
import { json } from '../office/http/responses';
import { releaseIdentity } from '../office/release-identity';
import { sanitizeObject } from '../office/security';
import { deployLockPath } from '../release/deploy-lock';
import { deployPaths } from '../release/deploy-paths';
import { readBoundedNoFollowSync } from '../store/owned-artifact';
import { GitHubDelivery } from '../delivery/pipeline/github-delivery';
import { restartPlanning } from './restart-planning';
import { actions, advanceRecovery, type RecoveryActions } from './advance-recovery';
import { hoursApproval, type HoursReport } from './hours-approval';
import { investigateHours, type HoursActions } from './investigate-hours';
import { recoveryKey } from './drive-key';
import { eligibleSubjects, recoveryCases } from './recovery-cases';
import { checkFailedNative } from './failed-native-archive';
import { caseHistory } from './recovery-journal';

const hash = z.string().regex(/^[a-f0-9]{64}$/);
const body = z.strictObject({
    instance: z.string().min(1).max(128), commit: z.string().regex(/^[a-f0-9]{40}$/),
    targets: z.array(z.strictObject({
        id: z.string().regex(/^inc-[a-f0-9]{16}$/), revision: z.int().positive(),
        digests: z.array(hash).min(1).max(100),
    })).min(1).max(16),
}).or(z.strictObject({ instance: z.string().min(1).max(128), commit: z.string().regex(/^[a-f0-9]{40}$/), investigate: z.literal(true) }))
    .or(z.strictObject({ instance: z.string().min(1).max(128), commit: z.string().regex(/^[a-f0-9]{40}$/), supervision: decision }));
const ownerMap = z.record(z.string().regex(/^inc-[a-f0-9]{16}$/), z.string().min(1));
const exists = (path: string) => !!lstatSync(path, { throwIfNoEntry: false });
type Context = Pick<ServiceContext, 'offices' | 'loadedRevision'>;
type Options = { data?: string; release?: () => string | null; handlers?: RecoveryActions; hours?: HoursActions };

/** Only local recovery adapters can act here. Never accept a route, project, write payload or proof from a caller. */
export async function recoveryRoute(req: Request, url: URL, context: Context, options: Options = {}) {
    if (url.pathname !== '/api/overlord/recoveries') return;
    const { offices } = context;
    const data = options.data ?? DATA, dir = join(data, 'overlord'), lock = deployLockPath(data);
    const authentic = () => {
        const supplied = req.headers.get('x-office-overlord');
        try { return !!supplied && hash.safeParse(supplied).success && timingSafeEqual(Buffer.from(supplied), Buffer.from(recoveryKey(dir))); }
        catch { return false; }
    };
    const stores = offices.stores();
    if (req.method === 'GET' && !authentic()) return json({ error: 'Recovery is not authorized' }, 403);
    if (req.method === 'GET' && url.searchParams.get('supervision') === '1') {
        if (offices.fenced() || exists(join(dir, 'PAUSE'))) return json({ error: 'Supervision paused' }, 409);
        return json(sanitizeObject(supervisionInbox(offices).packet));
    }
    if (req.method === 'GET' && url.searchParams.has('nativeArchive')) {
        const key = hash.safeParse(url.searchParams.get('nativeArchive'));
        const store = stores.get('brain');
        if (!key.success || !store || offices.fenced()) return json({ error: 'A current native case is required' }, 409);
        try {
            const current = () => authentic() && !offices.fenced() && !req.signal.aborted;
            if (current()) {
                const target = await checkFailedNative(store, key.data, ticket =>
                    offices.sessions.forProject(store, ticket));
                if (current()) return json({ target });
            }
        } catch { /* Never expose provider diagnostics or private paths. */ }
        return json({ error: 'The failed native case could not be verified' }, 409);
    }
    if (req.method === 'GET') return json(sanitizeObject({ cases: Array.from(stores.values()).flatMap(caseHistory) }));
    if (req.method !== 'POST') return json({ error: 'Expected GET or POST' }, 405);
    if (!authentic()) return json({ error: 'Recovery is not authorized' }, 403);
    const limit = 128 * 1024;
    if (!declaredWithin(req, limit)) return json({ error: 'Invalid recovery request size' }, 413);
    const raw = await req.text();
    const batch = Buffer.byteLength(raw) <= limit && body.safeParse((() => { try { return JSON.parse(raw); } catch { return null; } })()).data;
    if (!batch || 'targets' in batch && (batch.targets.reduce((n, t) => n + t.digests.length, 0) > 100 || new Set(batch.targets.map(t => t.id)).size !== batch.targets.length))
        return json({ error: 'Invalid recovery identity' }, 400);

    const release = options.release ?? (() => {
        const active = releaseIdentity({ root: ROOT, dataRoot: data, loadedHash: context.loadedRevision.hash });
        return active.status === 'verified' ? active.commit : null;
    });
    const open = () => authentic() && batch.instance === offices.serviceInstanceId &&
        !offices.fenced() && offices.resumes.read().enabled && release() === batch.commit &&
        ![join(dir, 'PAUSE'), lock, lock + '.reclaim', deployPaths(data).stop].some(exists);
    if (req.signal.aborted || !open()) return json({ error: 'Office recovery is paused or the release changed' }, 409);

    if ('supervision' in batch) {
        const config = followPolicy(dir);
        if (!config?.policy.investigate || !config.policy.supervise) return json({ error: 'Supervision disabled' }, 409);
        try {
            await offices.sessions.refresh();
            const { choices } = supervisionInbox(offices);
            if (!req.signal.aborted && open() && followPolicy(dir)?.hash === config.hash) {
                if (!choices.some(c => c.revision === batch.supervision.revision))
                    return json({ declined: 'offer-unavailable', revision: batch.supervision.revision }, 409);
                return json(intervene(choices, batch.supervision, batch.commit));
            }
        } catch { /* An indeterminate outcome never grants another submission. */ }
        return json({ error: 'Supervision decision no longer applies' }, 409);
    }
    if ('investigate' in batch) return json({ investigation: wake(offices, data, batch.commit, open) });
    const cases = [];
    const hours: HoursReport[] = [];
    const grant = hoursApproval(dir, batch.commit, new Date());
    for (const [id, entry] of offices.entries) {
        const read = (inspect?: { projectId: string; entryId: string }[]) => {
            if (req.signal.aborted || !open()) return [];
            const current = offices.incidents.current().filter(row => row.subjects.some(subject => subject.status === 'open'));
            if (!current.some(row => batch.targets.some(t => t.id === row.id) &&
                row.subjects.some(s => s.projectId === id && s.status === 'open'))) return [];
            const file = readBoundedNoFollowSync(join(dir, 'owners.json'), 65536, { singleLink: true });
            if ('reason' in file && file.reason !== 'missing') return [];
            const owners = new Map(Object.entries('text' in file ? ownerMap.parse(JSON.parse(file.text)) : {}));
            const fresh = new Set<string>();
            for (const [project, store] of stores) {
                const status = offices.sessions.forProject(store);
                if (status.fresh && status.complete && !store.state.paused && !store.state.draining) fresh.add(project);
            }
            if (!fresh.has(id)) return [];
            const subjects = eligibleSubjects(current, batch.targets, stores, fresh, owners, inspect, planningOwner(stores, offices.sessions));
            if (inspect) return [];
            return recoveryCases(entry.store, offices.projection(entry), subjects);
        };
        const handlers: RecoveryActions = options.handlers ?? { ...actions, planning: (job, reservation, current, commit) =>
            restartPlanning(new GitHubDelivery(entry.store, entry.engine, entry.coordinator?.execute, offices.sessions),
                job, reservation, current, commit) };
        cases.push(...await advanceRecovery(entry.store, batch.commit, () => read(), handlers, () => !req.signal.aborted));
        const subjects = () => {
            const candidates: { projectId: string; entryId: string }[] = [];
            read(candidates);
            return candidates.filter(row => row.projectId === id).map(row => row.entryId);
        };
        hours.push(...await investigateHours(entry.store, dir, batch.commit, subjects, grant, options.hours));
    }
    return json({ cases, ...(hours.length ? { hours } : {}) });
}
