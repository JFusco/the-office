import type { Store } from '../store/store';
import type { TicketJob } from '../../src/shared';
import { creditedTechnicalReview } from '../delivery/pipeline/technical-review/review-credit';
import { permitted } from './authorization';
import { teamFor, save } from './records';
import { gitRead } from './citations';
import { proveRegression } from './regression';
import type { command } from '../workers/process';
import { improvementDigest } from '../knowledge/propose-improvements';

export function assertEmployeeBase(store:Store, job:TicketJob, base:string) {
    if (!job.improvementId?.startsWith('employee-')) return;
    const team = teamFor(store), q = team.inquiries.find(q=>q.improvement === job.improvementId);
    if (!q || deliveryBlock(store,job)) throw Error('Employee delivery authority changed');
    if (q.base !== base) {
        q.state = 'deferred'; q.decision = 'The target changed. Reassess on the new base.';
        save(store.db,team);
        throw Error(q.decision);
    }
}

export const employeeAuthorityBlock = 'Employee delivery requires its current project grant and original proposal';

export function mergedCloseout(job:TicketJob) {
    return job.stage==='closeout' && !!job.mergeCommit && !!job.pr && !!job.head;
}

export function deliveryBlock(store:Store, job:TicketJob) {
    if (!job.improvementId?.startsWith('employee-')) return;
    const item = store.state.knowledge?.improvements?.find(i=>i.id===job.improvementId);
    if (!item || item.providerId!==job.key || (item.status!=='open' && !(item.status==='closed' && mergedCloseout(job))) || item.digest!==improvementDigest(item) || !permitted(store,item))
        return employeeAuthorityBlock;
}

/** Run before publication and at merge. A skipped review, stale base or extra path stops the candidate. */
export function assertCandidateScope(store: Store, job: TicketJob, git = gitRead) {
    if (!job.improvementId?.startsWith('employee-')) return;
    const reason = deliveryBlock(store,job);
    if (reason) throw Error(reason);
    const q = teamFor(store).inquiries.find(q => q.improvement === job.improvementId);
    const review = creditedTechnicalReview(job);
    if (!q?.proposal || !q.base || !job.worktree || job.candidateBase !== q.base || !/^[0-9a-f]{40}$/.test(job.head) ||
        job.approach?.review !== 'full' || job.approach.validation === 'developer-checks' ||
        review?.outcome !== 'passed' || review.approach?.review !== 'full' || review.commit !== job.head ||
        !job.steps.some(s => s.stage === 'validate' && s.result.outcome === 'passed' && s.result.commit === job.head))
        throw Error('Employee change needs an independent review and validation of this exact candidate');
    const paths = git(job.worktree,['diff','--no-renames','--name-only','-z',q.base,job.head]).split('\0').filter(Boolean);
    const stats = git(job.worktree,['diff','--no-renames','--numstat',q.base,job.head]).split('\n');
    if (paths.length !== q.proposal.paths.length || paths.some(p => !q.proposal!.paths.includes(p)) ||
        stats.some(line => !/^\d+\s+\d+\s/.test(line)) ||
        stats.reduce((n,line)=>{const [a,b]=line.split(/\s+/);return n+Number(a)+Number(b);},0)>250 ||
        paths.some(p=>/^tests?\//.test(p) && !!git(job.worktree,['ls-tree',q.base!,'--',p])) ||
        paths.some(p=>!git(job.worktree,['ls-tree',job.head,'--',p]).startsWith('100644 blob ')))
        throw Error('Candidate exceeds the approved employee change');
    if (q.proposal.category === 'bug' && q.regressionHead !== job.head)
        throw Error('Regression evidence is missing for this candidate');
}

export async function checkEmployeeDraft(store: Store, job: TicketJob, execute: typeof command) {
    if (!job.improvementId?.startsWith('employee-')) return;
    const team = teamFor(store), q = team.inquiries.find(q=>q.improvement === job.improvementId);
    const head = job.head;
    if (q?.proposal?.category === 'bug' && q.base && q.regressionHead !== head) {
        if (deliveryBlock(store,job) || !job.worktree || creditedTechnicalReview(job)?.outcome !== 'passed') throw Error('Employee change requires review');
        await proveRegression(q.proposal,q.base,head,job.worktree,execute);
        q.regressionHead = head; save(store.db,team);
    }
    assertCandidateScope(store,job);
}
