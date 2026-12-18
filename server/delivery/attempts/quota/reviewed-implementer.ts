import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { TicketJob, WorkTime } from '../../../../src/shared';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { completedResult } from '../../../workers/worker-completion';
import { retiredStageClaim } from '../../harness/retired-stage-claim';
import { verifyReviewBytes } from '../../pipeline/technical-review/artifacts';
import { sha256Schema } from '../../pipeline/technical-review/assignment';
import { readIssuedReview } from '../../pipeline/technical-review/completion';
import { readReviewAttempt } from '../../pipeline/technical-review/receipt-store';
import { creditedTechnicalReview } from '../../pipeline/technical-review/review-credit';

/** An older implementation step can identify its worker through the sealed review handoff. */
export function reviewedImplementer(store: Store, job: TicketJob, work: WorkTime): boolean {
    const writer = job.technicalReviewWriter, credit = job.technicalReviewCredit;
    if (job.stage !== 'update-base' || !job.pr || !writer || !credit || credit.step <= writer.step ||
        work.stage !== 'github-implement' || work.role !== 'developer' || work.status !== 'completed' || work.quotaWriter ||
        work.lane !== 'delivery' || work.ticket !== job.key || work.requestId !== job.id ||
        work.id !== writer.attempt || work.claimId !== writer.claim || credit.attempt === writer.attempt ||
        !/^[a-f0-9-]{36}$/i.test(work.id) || store.state.workLog?.filter(w => w.id === work.id).length !== 1)
        return false;
    try {
        const step = job.steps[writer.step], candidate = writer.candidate;
        if (step?.stage !== 'implement' || step.workerId !== undefined || step.quotaWriter || step.result.outcome !== 'passed' ||
            candidate.head !== job.head || candidate.branch !== job.branch || candidate.worktree !== job.worktree ||
            step.result.commit !== job.head || step.result.branch !== job.branch || step.result.worktree !== job.worktree ||
            writer.resultSha256 !== digest(step.result) || writer.savedResult.sha256 !== writer.resultSha256 ||
            writer.savedResult.path !== resolve(store.dataRoot, 'sessions', work.id, 'review-accepted-writer.json') ||
            retiredStageClaim(store, job, 'implement', work.claimId).status !== 'completed') return false;
        verifyReviewBytes(store.dataRoot, writer.savedResult);
        const original = completedResult(store, work);
        if (!original) return false;
        const saved = JSON.parse(original.bytes.toString('utf8'));
        if (saved.provider !== work.provider || saved.session !== work.sessionId || !isDeepStrictEqual(saved.result, step.result))
            return false;

        const reviewed = job.steps[credit.step];
        const attempt = readReviewAttempt(store.db, store.project.id, credit.attempt);
        const completion = attempt?.completion;
        if (credit.writerSha256 !== writer.resultSha256 || creditedTechnicalReview(job)?.outcome !== 'passed' ||
            reviewed?.stage !== 'review' || reviewed.workerId !== credit.attempt || reviewed.result.outcome !== 'passed' ||
            reviewed.result.commit !== candidate.head || reviewed.result.branch !== candidate.branch ||
            reviewed.result.worktree !== candidate.worktree ||
            attempt?.job !== job.id || attempt.claim === writer.claim || !completion ||
            (completion.provider !== 'codex' && completion.provider !== 'claude') ||
            typeof completion.session !== 'string' || !completion.session.trim() ||
            !sha256Schema.safeParse(completion.resultSha256).success ||
            attempt.decision?.disposition !== 'accepted' || attempt.decision.verdict !== 'passed' ||
            attempt.decision.unresolvedWrite !== false) return false;
        const review = readIssuedReview(store.dataRoot, attempt);
        return review.ticket === job.key && review.repository === store.project.repository &&
            isDeepStrictEqual(review.writer, writer);
    } catch {
        return false;
    }
}
