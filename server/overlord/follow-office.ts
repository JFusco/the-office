import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { Incident, IncidentEvent, ResumeSwitch } from '../../src/contracts/incidents';
import { displayIncident, isDisplayRecovery } from '../incidents/display-check';
import { verifiedDisplayOutcome } from '../incidents/repair/display-recheck';
import { readActiveRelease } from '../release/active-release';
import { readBoundedNoFollowSync } from '../store/owned-artifact';
import { checkIncidents, ledger } from './check-incidents';
import type { Follow } from './follow-repair';
import { readRepairWindow } from './read-repair-window';
import { localRead, projectOwnership } from './read-office';
import { positive, requireProof } from './trial-github';

const status = z.object({
    ok: z.literal(true), mode: z.literal('running'), fence: z.object({ status: z.literal('open') }),
    busy: z.boolean(), serviceInstanceId: z.string().min(1),
    release: z.object({ status: z.literal('verified'), commit: z.string(), hash: z.string(), manifestDigest: z.string(), operation: z.string(), activatedAt: z.string().optional() }),
    readiness: z.array(z.object({ projectId: z.string(), ownershipFresh: z.boolean() })),
    repairResumes: z.object({ enabled: z.boolean(), revision: z.int().nonnegative(), reason: z.string(),
        at: z.string().nullable(), invalid: z.literal(true).optional() }),
});
const ownerMap = z.record(z.string().regex(/^inc-[a-f0-9]{16}$/), z.string().regex(/^[a-zA-Z0-9._-]{1,64}$/));

function unassigned(data: string, id: string) {
    const owner = readBoundedNoFollowSync(join(data, 'overlord/owners.json'), 65536, { singleLink: true });
    if (!('text' in owner)) return owner.reason === 'missing';
    try { return !Object.hasOwn(ownerMap.parse(JSON.parse(owner.text)), id); }
    catch { return false; }
}

function command(event: object) {
    const { eventId, ...body } = event as { eventId: string; kind: string; expectedRevision: number };
    const valid = body.kind === 'repair-started' ? /^start-[a-f0-9]{64}$/.test(eventId) :
        body.kind === 'fix-bound' && /^bind-[a-f0-9]{64}$/.test(eventId);
    return valid && positive(body.expectedRevision) ? { eventId, body } : null;
}

/** The immutable request, including its original revision, must have one unambiguous receipt. */
export function recordedEvent(id: string, event: object, events: IncidentEvent[]) {
    const original = command(event);
    if (!original) return false;
    const matches = events.filter(e => e.id === original.eventId);
    const [saved] = matches;
    return matches.length === 1 && saved?.incident === id && saved.kind === original.body.kind &&
        isDeepStrictEqual(saved.body?.request, original.body);
}

export function followOffice(data: string, port: number, request = fetch, release = readActiveRelease) {
    const read = localRead(port, request);
    const readWithin = async (path: string, signal?: AbortSignal) => {
        if (!signal) return read(path);
        const result = await localRead(port, (url, options) => request(url, { ...options,
            signal: options?.signal ? AbortSignal.any([signal, options.signal]) : signal }))(path);
        signal.throwIfAborted();
        return result;
    };
    async function health(signal?: AbortSignal) {
        const info = status.parse(await readWithin('/api/health', signal)), active = release(data);
        requireProof(active && active.commit === info.release.commit && active.hash === info.release.hash &&
            active.operation === info.release.operation && active.manifestDigest === info.release.manifestDigest);
        return { ...info, active: { ...active } };
    }
    const base = (id: string) => {
        requireProof(/^inc-[a-f0-9]{16}$/.test(id));
        return '/api/incidents/' + id;
    };
    const detail = async (id: string) => {
        const result = await read(base(id)) as { incident: Incident; events: IncidentEvent[] };
        requireProof(result.incident.id === id && Array.isArray(result.events) && result.events.every(e => e.incident === id));
        return result;
    };
    return {
        async active(id: string, original?: Partial<Pick<Follow,'source'|'instance'|'issue'|'fixEvent'|'merge'>>, idle = false,
            sourceDrift?: (reason: string) => void, current?: () => boolean) {
            base(id);
            const wait = idle && original?.source && original.instance && original.issue && original.fixEvent && original.merge ? current : undefined;
            const window = await readRepairWindow(async next => {
                const first = await next();
                if (!first || !first.repairResumes.enabled || first.repairResumes.invalid) return null;
                const changed = original?.instance !== undefined && first.serviceInstanceId !== original.instance ? 'Office instance changed.'
                    : original?.source !== undefined && first.release.commit !== original.source ? 'Office source release changed.' : undefined;
                if (!changed) return first;
                if (sourceDrift) {
                    const latest = await next();
                    if (latest && first.serviceInstanceId === latest.serviceInstanceId && isDeepStrictEqual(first.release, latest.release) &&
                        isDeepStrictEqual(first.repairResumes, latest.repairResumes)) sourceDrift(changed);
                }
                return null;
            }, health, async signal => {
                const raw = await readWithin('/api/incidents?open=1', signal) as { incidents: Incident[] };
                return { ...raw, parsed: ledger.parse(raw) };
            }, id, idle, wait);
            if (!window) return null;
            const { info, raw, latest } = window;
            const { incidents } = raw.parsed;
            const { fresh, displayConflict } = projectOwnership(info.readiness);
            const confirmed = projectOwnership(latest.readiness);
            for (const project of fresh) if (!confirmed.fresh.has(project)) fresh.delete(project);
            // A prior start does not waive any of the per-subject checks. currentCase independently
            // checks its event, issue, subjects and age before the repair may advance.
            const rows = incidents.map(i => i.id === id && original?.issue && i.repair?.issue.number === original.issue &&
                ['fixing','shipped'].includes(i.state) ? { ...i, state: 'observed', research: { eligible: true }, repair: undefined } : i);
            const { rows: checked } = checkIncidents(rows, fresh, new Map(), undefined, info.release.commit,
                displayConflict || confirmed.displayConflict);
            if (!checked.some(r => r.id === id && r.candidate)) return null;
            const incident = raw.incidents.find(i => i.id === id)!;
            if (incident.expected !== null || wait && !unassigned(data, id) ||
                incident.cause.source === 'display-check' && !displayIncident(incident, info.release.commit)) return null;
            return { incident, instance: info.serviceInstanceId, source: info.release.commit };
        },
        evidence: (id: string) => read(base(id) + '/evidence'),
        async inspectRelease(id: string, original?: Pick<Follow, 'source' | 'manifestDigest'> & { independent?: string }) {
            const first = await health(), result = await detail(id), latest = await health();
            requireProof(first.serviceInstanceId === latest.serviceInstanceId && isDeepStrictEqual(first.release, latest.release) &&
                isDeepStrictEqual(first.repairResumes, latest.repairResumes));
            if (result.incident.state === 'verified' && isDisplayRecovery(result.incident)) {
                const fix = result.incident.fixes?.at(-1), recorded = fix?.deployed?.release;
                const { active } = latest;
                const source = result.incident.subjects[0]?.head;
                requireProof(recorded && recorded.commit === latest.release.commit && recorded.hash === latest.release.hash &&
                    recorded.operation === latest.release.operation && recorded.manifestDigest === latest.release.manifestDigest &&
                    recorded.activatedAt === active.activatedAt &&
                    (!original || original.source === source) &&
                    (original?.manifestDigest === undefined || active.manifestDigest === original.manifestDigest) &&
                    isDeepStrictEqual(first.active, active));
                if (recorded.commit === fix?.commit) requireProof(active.previous === source && !original?.independent);
                else requireProof(original?.independent === recorded.commit && original.manifestDigest === undefined &&
                    latest.release.activatedAt === active.activatedAt && !projectOwnership(first.readiness).displayConflict &&
                    !projectOwnership(latest.readiness).displayConflict && verifiedDisplayOutcome(result.incident, result.events));
            }
            return { ...result, control: latest.repairResumes as ResumeSwitch };
        },
        async event(id: string, event: object) {
            requireProof(command(event));
            // The Office ledger owns this idempotent local command. On a lost reply read the original
            // immutable event. Never infer acceptance from the current lane or the HTTP status.
            try {
                await request('http://127.0.0.1:' + port + base(id) + '/events', {
                    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(60000),
                    headers: { 'content-type': 'application/json' }, body: JSON.stringify(event),
                });
            } catch { /* read back below */ }
            requireProof(recordedEvent(id, event, (await detail(id)).events));
        },
    };
}
