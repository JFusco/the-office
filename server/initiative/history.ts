import { isDeepStrictEqual } from 'node:util';
import { resolve } from 'node:path';
import { completedReviewResult, readIssuedReview } from '../delivery/pipeline/technical-review/completion';
import { listReviewAttempts } from '../delivery/pipeline/technical-review/receipt-store';
import { verifyReviewBytes } from '../delivery/pipeline/technical-review/artifacts';
import { officeQAEvidenceGap } from '../qa/report-evidence';
import { readOwnedSessionArtifact } from '../store/owned-artifact';
import { digest } from '../store/readback-evidence';
import type { Store } from '../store/store';
import { completedResult } from '../workers/worker-completion';
import type { TicketJob, WorkTime, StageResult } from '../../src/shared';
import type { Experience } from '../../src/contracts/initiative';

function native(store: Store, w: WorkTime, head: string): StageResult | undefined {
    const saved = completedResult(store,w);
    if (!saved) return;
    const packet = JSON.parse(saved.bytes.toString());
    if (packet.session === w.sessionId && packet.provider === w.provider &&
        packet.result?.outcome === 'passed' && packet.result.commit === head) return packet.result;
}

/** Preserve the narrow fact proved by the independent reader, never the original prose as a rule. */
export function historicalWork(store: Store, job: TicketJob, workers: Map<string,WorkTime>) {
    const found: Experience[] = [];
    const record = (w: WorkTime, topic: string, fact: string, head: string, proof: string) =>
        found.push({ id:'work-' + w.id, assignment:w.id, owner:w.role, at:w.endedAt, topic, context:job.key,
            text:fact + ' · ' + job.key + ' at ' + head.slice(0,10), source:proof, status:'verified', notes:[] });
    for (const attempt of listReviewAttempts(store.db,store.project.id,job.id)) {
        const d = attempt.decision;
        if (d?.disposition !== 'accepted' || d.reason !== 'accepted-technical-review' || d.verdict !== 'passed' || d.unresolvedWrite) continue;
        try {
            const issued = readIssuedReview(store.dataRoot,attempt);
            const { result } = completedReviewResult(store,attempt);
            const reviewer = workers.get(attempt.id), writer = issued.writer;
            if (!reviewer || issued.repository !== store.project.repository || issued.ticket !== job.key ||
                result.outcome !== 'passed' || !result.commit || result.commit !== writer.candidate.head ||
                !job.steps.some(s => s.stage === 'review' && s.workerId === attempt.id &&
                    s.result.commit === result.commit && s.result.outcome === 'passed')) continue;
            record(reviewer,'Code review','Completed an accepted technical review',result.commit,attempt.id);
            const developer = workers.get(writer.attempt), step = job.steps[writer.step];
            if (!developer || developer.role !== 'developer' || developer.stage !== 'github-implement' ||
                developer.status !== 'completed' || developer.ticket !== job.key || developer.requestId !== job.id ||
                developer.claimId !== writer.claim || developer.claimId === attempt.claim || developer.id === reviewer.id ||
                step?.stage !== 'implement' || step.result.outcome !== 'passed' || step.result.commit !== result.commit ||
                digest(step.result) !== writer.resultSha256 ||
                !isDeepStrictEqual(JSON.parse(verifyReviewBytes(store.dataRoot,writer.savedResult).toString()), step.result) ||
                !native(store,developer,result.commit)) continue;
            record(developer,'Implementation','Independent review accepted the candidate',result.commit,attempt.id);
        } catch { /* incomplete archives cannot support a new claim */ }
    }
    for (const {stage,result} of job.steps) {
        if (stage !== 'validate' || result.outcome !== 'passed' || !result.qa || !result.commit) continue;
        const matches = [...workers.values()].filter(w => w.role === 'qa' && w.stage === 'github-validate' &&
            w.status === 'completed' && w.requestId === job.id && w.ticket === job.key);
        const qualified: WorkTime[] = [];
        for (const w of matches) try {
            const proof = native(store,w,result.commit);
            const saved = readOwnedSessionArtifact(store.dataRoot,w.id,'assignment.json',65536);
            if (!proof || !('text' in saved)) continue;
            const binding = JSON.parse(saved.text);
            if (binding.id !== w.id || binding.role !== 'qa' || binding.stage !== w.stage || !w.claimId ||
                binding.claimId !== w.claimId || binding.work?.projectId !== store.project.id || binding.work?.id !== job.id ||
                binding.scope?.repository !== store.project.repository || !isDeepStrictEqual(proof.qa,result.qa) ||
                !isDeepStrictEqual(proof.evidence,result.evidence) || officeQAEvidenceGap(result,
                    {key:job.key,head:result.commit,stage:'github-validate',approach:job.approach},resolve(store.dataRoot,'ticket-work',job.id))) continue;
            qualified.push(w);
        } catch { /* missing or changed evidence */ }
        if (qualified.length === 1) record(qualified[0],'Regression testing','Verified the retained QA report and its artifacts',result.commit,qualified[0].id);
    }
    return found;
}
