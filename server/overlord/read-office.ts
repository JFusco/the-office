import { z } from 'zod';
import type { ActiveRelease } from '../release/active-release';
import { checkIncidents, ledger, type ObservedIncident, type Owners } from './check-incidents';

const healthReply = z.object({ ok: z.literal(true), serviceInstanceId: z.string().min(1) });
const health = healthReply.extend({
    mode: z.literal('running'),
    fence: z.object({ status: z.literal('open') }),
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
        if (!response.ok) throw Error('Office read failed');
        return response.json();
    };
}

function sameRelease(receipt: ActiveRelease | null, current: z.infer<typeof health>['release']) {
    return receipt && receipt.commit === current.commit && receipt.hash === current.hash &&
        receipt.manifestDigest === current.manifestDigest && receipt.operation === current.operation;
}

export async function readOffice(source: Source) {
    let healthRead = false;
    const wait = (reason: string) => ({ reason, selected: null, rows: [], instance: null, commit: null, healthRead });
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
        const fresh = new Set(info.readiness.filter(row => row.ownershipFresh).map(row => row.projectId));
        reason = 'invalid incident input';
        return { reason: 'observed', ...checkIncidents(incidents, fresh, owners), instance: info.serviceInstanceId, commit: info.release.commit, healthRead };
    } catch { return wait(reason); }
}
export type Observation = Omit<Awaited<ReturnType<typeof readOffice>>, 'healthRead'>;
