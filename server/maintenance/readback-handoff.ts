import type { MaintenanceRun } from '../../src/shared';
import { maintenanceCoverageSchema, type MaintenanceReadback } from './maintenance-readback';

type Packet = MaintenanceReadback['packet'];
type Observation = { verified: boolean; uncertain: boolean; evidence: string };
const EVIDENCE_LIMIT = 500;

/** A past check can explain where to look. It can never supply the current disposition. */
function priorCheck(run: MaintenanceRun, index: number, packet: Packet) {
    if (index < 0) return;
    const { result } = run.steps[index];
    // A reader could only have seen receipts from steps preceding its own reply.
    const receipts = packet.receipts.filter(row => !row.source.startsWith('step:') || Number(row.source.slice(5)) < index);
    const parsed = maintenanceCoverageSchema({ ...packet, receipts }).safeParse('coverage' in result ? result.coverage : null);
    if (!parsed.success || parsed.data.originalWorkId !== packet.originalWorkId || parsed.data.nativeSha256 !== packet.native.file.sha256) return;
    return parsed.data;
}

export function readbackHandoff(run: MaintenanceRun, packet: Packet) {
    const indices = run.steps.flatMap((step, i) => step.stage === 'maintenance-readback' ? [i] : []);
    const index = indices.at(-1) ?? -1;
    const last = run.steps[index];
    const previous = priorCheck(run, index, packet);
    const earlier = priorCheck(run, indices.at(-2) ?? -1, packet);
    const outstanding: string[] = [], changed: string[] = [];
    const observations: { id: string; matchesCurrentInput: boolean; latest: Observation | null }[] = [];
    function observe(id: string, sameInput: boolean, prior?: Observation, before?: Observation) {
        const open = !sameInput || !prior?.verified || prior.uncertain;
        const differs = last && (!sameInput || earlier && prior && (!before || prior.verified !== before.verified ||
            prior.uncertain !== before.uncertain || prior.evidence !== before.evidence));
        if (open) outstanding.push(id);
        if (differs) changed.push(id);
        if (open || differs) {
            observations.push({ id, matchesCurrentInput: sameInput, latest: prior ? {
                verified: prior.verified, uncertain: prior.uncertain,
                evidence: prior.evidence.length <= EVIDENCE_LIMIT ? prior.evidence : `${prior.evidence.slice(0, EVIDENCE_LIMIT - 1)}…`,
            } : null });
        }
    }
    for (const call of packet.calls) {
        const prior = previous?.calls.find(c => c.id === call.id);
        observe('call:' + call.id, prior?.inputSha256 === call.inputSha256, prior, earlier?.calls.find(c => c.id === call.id));
    }
    for (const receipt of packet.receipts) {
        const prior = previous?.receipts.find(r => r.id === receipt.id);
        observe('receipt:' + receipt.id, prior?.receiptSha256 === receipt.receiptSha256, prior, earlier?.receipts.find(r => r.id === receipt.id));
    }
    const retry = run.readbackRetry;
    const { steps, readbackRetry: _retry, ...original } = run;
    return {
        owner: 'Morgan', attempt: retry?.attempts, provisionalNextAt: retry && !retry.exhausted && retry.attempts < 3 ? retry.nextAt || null : null,
        lastResult: last && { at: last.at, outcome: last.result.outcome, summary: last.result.summary, blocker: last.result.blocker, ledger: last.result.ledger },
        outstanding, changedOrNew: changed, observations, priorCoverageAvailable: !!previous,
        missingProof: previous && Object.entries(previous).filter(([, ok]) => ok === false).map(([name]) => name),
        run: { ...original, steps: steps.filter(step => step.stage !== 'maintenance-readback') },
    };
}
