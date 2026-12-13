import { z } from 'zod';
import { DISPLAY_PROJECT } from '../incidents/display-check';
import type { ActiveRelease } from '../release/active-release';
import { checkIncidents, ledger, type ObservedIncident, type Owners, type RecoveryTarget } from './check-incidents';

const healthReply = z.object({ ok: z.literal(true), serviceInstanceId: z.string().min(1) });
const health = healthReply.extend({
    mode: z.literal('running'),
    fence: z.object({ status: z.literal('open') }),
    repairResumes: z.object({ enabled: z.boolean(), invalid: z.boolean().optional() }).optional().catch(undefined),
    release: z.object({ status: z.literal('verified'), commit: z.string(), hash: z.string(), manifestDigest: z.string(), operation: z.string() }),
    readiness: z.array(z.object({ projectId: z.string(), ownershipFresh: z.boolean() })),
});

export interface Source {
    read: (path: string) => Promise<unknown>;
    release: () => ActiveRelease | null;
    locked: () => boolean;
    owners: (items: ObservedIncident[]) => Promise<Owners>;
}

export function localRead(port: number, request = fetch) {
    return async (path: string) => {
        const response = await request('http://127.0.0.1:' + port + path, { redirect: 'error', signal: AbortSignal.timeout(30000) });
        if (!response.ok || response.redirected) throw Error('Office read failed');
        return response.json();
    };
}

export function sameRelease(receipt: ActiveRelease | null, current: z.infer<typeof health>['release']) {
    return receipt && receipt.commit === current.commit && receipt.hash === current.hash &&
        receipt.manifestDigest === current.manifestDigest && receipt.operation === current.operation;
}

/** Reserved-ID conflicts survive freshness and duplicate filtering. */
export function projectOwnership(readiness: z.infer<typeof health>['readiness']) {
    const fresh = new Set<string>(), seen = new Set<string>();
    for (const { projectId, ownershipFresh } of readiness) {
        if (ownershipFresh && !seen.has(projectId)) fresh.add(projectId);
        else fresh.delete(projectId);
        seen.add(projectId);
    }
    return { fresh, displayConflict: seen.has(DISPLAY_PROJECT) };
}

export async function readOffice(source: Source) {
    let healthRead = false;
    const wait = (reason: string) => ({ reason, selected: null, rows: [], instance: null, commit: null, healthRead, recovery: null });
    if (source.locked()) return wait('deployment in progress or stopped');
    let reason = 'Office unavailable';
    try {
        const raw = await source.read('/api/health');
        healthRead = healthReply.safeParse(raw).success;
        reason = 'Office paused, fenced or unverified';
        const info = health.parse(raw);
        if (!sameRelease(source.release(), info.release)) return wait(reason);
        reason = 'incident ledger unavailable';
        const { incidents } = ledger.parse(await source.read('/api/incidents?open=1'));
        reason = 'ownership check unavailable';
        const owners = incidents.length ? await source.owners(incidents) : new Map<string, string>();
        if (source.locked() || !sameRelease(source.release(), info.release)) return wait('release changed during check');
        const { fresh, displayConflict } = projectOwnership(info.readiness);
        reason = 'invalid incident input';
        const targets: RecoveryTarget[] = [];
        const report = checkIncidents(incidents, fresh, owners, target => targets.push(target), info.release.commit, displayConflict);
        const instance = info.serviceInstanceId, commit = info.release.commit;
        const enabled = info.repairResumes?.enabled && !info.repairResumes.invalid && instance.length <= 128;
        return { reason: 'observed', ...report, instance, commit, healthRead,
            recovery: enabled ? { release: info.release, instance, commit, targets: targets.sort((a, b) => a.id.localeCompare(b.id)) } : null };
    } catch { return wait(reason); }
}
export type Observation = Omit<Awaited<ReturnType<typeof readOffice>>, 'healthRead' | 'recovery'>;
