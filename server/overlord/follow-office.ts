import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { Incident, IncidentEvent, ResumeSwitch } from '../../src/contracts/incidents';
import { displayIncident, isDisplayRecovery } from '../incidents/display-check';
import { readActiveRelease } from '../release/active-release';
import { checkIncidents, ledger } from './check-incidents';
import type { Follow } from './follow-repair';
import { localRead, projectOwnership } from './read-office';
import { positive, requireProof } from './trial-github';

const status = z.object({
    ok: z.literal(true), mode: z.literal('running'), fence: z.object({ status: z.literal('open') }),
    busy: z.boolean(), serviceInstanceId: z.string().min(1),
    release: z.object({ status: z.literal('verified'), commit: z.string(), hash: z.string(), manifestDigest: z.string(), operation: z.string() }),
    readiness: z.array(z.object({ projectId: z.string(), ownershipFresh: z.boolean() })),
    repairResumes: z.object({ enabled: z.boolean(), revision: z.int().nonnegative(), reason: z.string(),
        at: z.string().nullable(), invalid: z.literal(true).optional() }),
});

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
    async function health() {
        const info = status.parse(await read('/api/health')), active = release(data);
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
        async active(id: string, original?: Partial<Pick<Follow,'source'|'instance'|'issue'>>, idle = false,
            sourceDrift?: (reason: string) => void) {
            base(id);
            const info = await health();
            if (idle && info.busy || !info.repairResumes.enabled || info.repairResumes.invalid) return null;
            const changed = original?.instance !== undefined && info.serviceInstanceId !== original.instance ? 'Office instance changed.'
                : original?.source !== undefined && info.release.commit !== original.source ? 'Office source release changed.' : undefined;
            if (changed) {
                if (sourceDrift) {
                    const latest = await health();
                    if (info.serviceInstanceId === latest.serviceInstanceId && isDeepStrictEqual(info.release, latest.release) &&
                        isDeepStrictEqual(info.repairResumes, latest.repairResumes)) sourceDrift(changed);
                }
                return null;
            }
            const raw = await read('/api/incidents?open=1') as { incidents: Incident[] };
            const { incidents } = ledger.parse(raw);
            const latest = await health();
            if (info.serviceInstanceId !== latest.serviceInstanceId || !isDeepStrictEqual(info.release, latest.release) ||
                !isDeepStrictEqual(info.repairResumes, latest.repairResumes) || idle && latest.busy) return null;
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
            if (incident.expected !== null || incident.cause.source === 'display-check' && !displayIncident(incident, info.release.commit)) return null;
            return { incident, instance: info.serviceInstanceId, source: info.release.commit };
        },
        evidence: (id: string) => read(base(id) + '/evidence'),
        async inspectRelease(id: string, original?: Pick<Follow, 'source' | 'manifestDigest'>) {
            const first = await health(), result = await detail(id), latest = await health();
            requireProof(first.serviceInstanceId === latest.serviceInstanceId && isDeepStrictEqual(first.release, latest.release) &&
                isDeepStrictEqual(first.repairResumes, latest.repairResumes));
            if (result.incident.state === 'verified' && isDisplayRecovery(result.incident)) {
                const recorded = result.incident.fixes?.at(-1)?.deployed?.release;
                const { active } = latest;
                const source = result.incident.subjects[0]?.head;
                requireProof(recorded && recorded.commit === latest.release.commit && recorded.hash === latest.release.hash &&
                    recorded.operation === latest.release.operation && recorded.manifestDigest === latest.release.manifestDigest &&
                    recorded.activatedAt === active.activatedAt && active.previous === source &&
                    (!original || original.source === source) &&
                    (original?.manifestDigest === undefined || active.manifestDigest === original.manifestDigest) &&
                    isDeepStrictEqual(first.active, active));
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
