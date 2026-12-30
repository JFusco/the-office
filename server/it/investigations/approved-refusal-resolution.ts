import { homedir } from 'node:os';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { ITInvestigation } from '../../../src/contracts/it-investigations';
import { readWriterReceipts, requireAssignedCandidate, requireEmptyWriterSession } from '../../delivery/attempts/quota/original-receipts';
import { retiredStageClaim } from '../../delivery/harness/retired-stage-claim';
import { digest, terminationObservation } from '../../store/readback-evidence';
import type { Store } from '../../store/store';
import { refusalProof } from '../../workers/quota/refusal';
import { investigationId } from './candidates';

export const APPROVED_REFUSAL = 'approved-quota-refusal:';

/** The consumed decision proves what the original worker did, independently of the replacement's outcome. */
export function approvedRefusalResolution(store: Store, entry: ITInvestigation) {
    const source = entry.source;
    if (source.kind !== 'worker' || source.failureKind !== 'uncertain-effect' || entry.status === 'working' ||
        entry.retirement || entry.report?.officeFix?.status === 'proposed' || !source.workerIds?.includes(source.id) ||
        entry.id !== investigationId(store.project.id, source)) return;
    const jobs = store.state.coordination?.jobs?.filter(j => j.id === source.requestId) ?? [];
    const [job] = jobs;
    if (jobs.length !== 1 || job.key !== source.ticket || !job.worktree || !job.branch || !job.pr) return;
    const restarts = job.writerRestarts?.filter(r => r.workId === source.id || r.quotaDecision) ?? [];
    const [restart] = restarts, decision = restart?.quotaDecision;
    if (restarts.length !== 1 || !decision || restart.workId !== source.id || restart.stage !== 'update-base' ||
        restart.ref !== '' || restart.abandoned !== restart.accepted || decision.originalStop?.kind !== 'uncertain-effect' ||
        !/^[a-f0-9]{64}$/.test(decision.proof) || ![restart.accepted, decision.base, decision.target].every(s => /^[a-f0-9]{40}$/.test(s))) return;
    // Do not take the source from a live owner. Subsequent delivery work cannot undo an already proved refusal.
    if (!entry.resolution && (store.activeClaims().some(c => [source.requestId, source.id, entry.id].includes(c.work.id)) ||
        store.state.workLog?.some(w => [source.requestId, entry.id].includes(w.requestId) &&
            ['running', 'stopping'].includes(w.status)))) return;
    const workers = store.state.workLog?.filter(w => w.id === source.id || w.sessionId === source.id || w.claimId === decision.claim) ?? [];
    const [work] = workers, saved = work?.quotaRefusal;
    if (workers.length !== 1 || work.id !== source.id || work.sessionId !== work.id || work.claimId !== decision.claim ||
        work.requestId !== job.id || work.ticket !== job.key || work.stage !== 'github-update-base' || work.lane !== 'delivery' ||
        work.role !== 'developer' || work.provider !== 'claude' || work.status !== 'failed' || work.executionStatus || work.quotaWriter ||
        !work.failure?.dispatched || work.failure.code || work.failure.category !== source.failureKind ||
        !saved || saved.replaySafe !== false || saved.basis !== 'provider' || job.steps.some(s => s.workerId === work.id)) return;
    try {
        const claim = retiredStageClaim(store, job, restart.stage, decision.claim);
        terminationObservation(store, work);
        requireEmptyWriterSession(store, work);
        const packet = readWriterReceipts(store, job, work, claim);
        requireAssignedCandidate({ ...job, head: restart.accepted }, packet.assignment.candidate);
        const times = [claim.claimedAt, work.startedAt, saved.at, packet.at, work.endedAt, decision.originalStop.at,
            claim.endedAt, restart.at].map(Date.parse);
        if (claim.status !== 'completed' || times.some((t, i) => !Number.isFinite(t) || i > 0 && t < times[i - 1]) ||
            !(Date.parse(saved.until) <= Date.parse(restart.at) && Date.parse(restart.at) <= store.clock.now().getTime())) return;
        const login = { key: saved.account, projects: resolve(homedir(), '.claude', 'projects') };
        const native = refusalProof(login, store.project.id, work.id, job.worktree, packet.result, new Date(saved.at));
        if (!native?.loginRoute || native.sha256 !== decision.transcript ||
            !isDeepStrictEqual(native.observation, { ...saved, replaySafe: true })) return;
        const receipt = APPROVED_REFUSAL + digest([entry.id, job.id, job.key, restart, claim, packet.hashes]);
        const retained = store.state.it?.approvedRefusalReceipts?.[entry.id];
        if (retained !== undefined && retained !== receipt) return;
        if (entry.resolution?.receipt.startsWith(APPROVED_REFUSAL) && (entry.resolution.receipt !== receipt ||
            entry.resolution.sourceId !== work.id || entry.resolution.kind !== 'confirmed')) return;
        return { sourceId: work.id, receipt, kind: 'confirmed' as const };
    } catch { return; } // Missing, changed or unsafe original evidence is never a new approval.
}
