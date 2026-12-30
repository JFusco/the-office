import type { Store } from '../../../store/store';
import { majorBranch } from '../../intake/dependency-bots/major-lane';
import { shown } from '../../parking/metadata-park-words';
import { digest } from '../../../store/readback-evidence';
import { assessDeliveryEligibility } from '../../harness/delivery-authority';
import { adoptionFor } from '../../repairs/bot-redo/ledger';
import { assertAutomationEffects } from '../automation-effects';
import { majorCandidate } from './candidate';
import { CandidateMismatch, legacyMismatch } from './candidate-proof';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';

export const mismatch = (text: string) => text === legacyMismatch || text.startsWith('Error: Major upgrade mismatch.');
const delay = 5 * 60_000;

export function beforeMajorQA(store: Store, job: TicketJob) {
    return !job.steps.some(s => s.stage === 'validate' || s.stage === 'major-checks' || s.stage === 'major-review' || s.major || s.supplementalQA) &&
        !store.state.workLog?.some(w => w.requestId === job.id && w.stage === 'github-major-checks');
}

/** A restart may schedule cards before the first poll. A newer stop time alone is not new evidence. */
export function repeatedMajorStop(store: Store, job: TicketJob) {
    if (job.stage === 'validate' && !beforeMajorQA(store, job)) return false;
    const card = job.stoppedCard, check = job.stop?.majorCheck;
    const original = check?.head === job.head ? check.reason : job.detail;
    if (!['merge', 'validate'].includes(job.stage) || !job.existingPR || !majorBranch(job.branch) || job.stop?.botRedo || card?.phase !== 'released' ||
        card.stage !== job.stage || card.repository !== store.project.repository || !mismatch(card.reason) ||
        !(job.stage === 'validate' && mismatch(original) || card.reason === shown(original, 2, 480))) return false;
    try {
        const saved = JSON.parse(card.stop);
        return Array.isArray(saved) && saved.length === 3 && saved[0] === job.stage && saved[1] === job.head;
    } catch { return false; }
}

/** Preserve the historical stop through transient PR reads, before a candidate can be checked. */
export function rememberMajorStop(job: TicketJob) {
    if (job.stage === 'merge' && job.status === 'blocked' && majorBranch(job.branch) && job.stop && !job.stop.majorCheck && mismatch(job.detail))
        job.stop.majorCheck = { head: job.head, merge: '', nextAt: '', reason: job.detail };
}

/** A new test merge or head can be checked immediately, even on the same branch. */
export function recheckDue(job: TicketJob, pr: any, now: Date) {
    const last = job.stop?.majorCheck;
    return !last || last.head !== job.head || last.merge !== (pr.merge_commit_sha || '') || !(Date.parse(last.nextAt) > now.getTime());
}

/** Observation cannot release a card on green hosted checks alone. Merge and preflight still reprove everything. */
export async function candidateReady(delivery: GitHubDelivery, job: TicketJob, pr: any, snapshot: string, adoption: string) {
    const { store } = delivery;
    const current = () => digest(job) === snapshot && digest(adoptionFor(store, job)) === adoption &&
        !job.mergeAttempt && !job.mergeCommit && !job.mergeApprovalRequired &&
        (!job.mergeAuthorization || job.mergeAuthorization.head === job.head) &&
        (store.state.coordination?.merges?.enabled || job.mergeAuthorization?.head === job.head) &&
        assessDeliveryEligibility(store, job).eligible;
    if (!current()) return false;
    try { await majorCandidate(delivery, job, pr); }
    catch (error) {
        if (!current()) return false;
        if (!(error instanceof CandidateMismatch) && !(error instanceof Error && error.message.startsWith('Major upgrade read unavailable'))) throw error;
        const now = store.clock.now();
        if (!job.stop || job.status !== 'blocked') job.stop = { kind: 'unclassified', at: now.toISOString() };
        job.status = 'blocked';
        const previous = job.stop.majorCheck;
        const reason = previous?.head === job.head ? previous.reason : mismatch(job.detail) ? job.detail : String(error);
        job.stop.majorCheck = { reason, head: job.head, merge: pr.merge_commit_sha || '', nextAt: new Date(now.getTime() + delay).toISOString() };
        job.detail = String(error) + '. Waiting for a fresh candidate. Next check after ' + job.stop.majorCheck.nextAt;
        store.save();
        return false;
    }
    if (!current()) return false;
    assertAutomationEffects(store, job);
    return true;
}
