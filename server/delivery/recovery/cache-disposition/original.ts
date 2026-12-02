import { isDeepStrictEqual } from 'node:util';
import { canonicalDigest } from '../../../github/identity/route-entry';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { historicalPrLink } from '../workflow-audit/pr-link';
import { cache, subject, type CacheDecision } from './decision';
import type { TicketJob } from '../../../../src/shared';

export function jobFingerprint(job: TicketJob) {
    return canonicalDigest({ ...job, timing: job.timing || [], prerequisites: job.prerequisites || [] });
}

export function originalJob(store: Store, authority: CacheDecision) {
    const candidates = store.state.coordination?.jobs?.filter(j => j.key === subject.key && j.status !== 'cancelled');
    const job = candidates?.[0];
    if (candidates?.length !== 1 || !job || job.id !== subject.job || job.status !== 'blocked' || job.stage !== 'ci-recovery' ||
        job.stop?.at !== authority.stopAt || job.stop.kind !== 'uncertain-effect' || job.pr !== subject.pr ||
        jobFingerprint(job) !== authority.jobDigest) throw new Error('Original stopped job differs from the approved observation');
    const audits = job.workflowRecoveryAudits, audit = audits?.[0];
    if (audits?.length !== 1 || !audit) throw new Error('A unique current workflow audit is required');
    const { id, observedAt: _, ...evidence } = audit;
    if (id !== authority.audit || digest(evidence) !== id || audit.version !== 1 ||
        audit.subject.project !== subject.project || audit.subject.repository !== subject.repository ||
        audit.subject.job !== job.id || audit.subject.key !== job.key || audit.subject.stopAt !== job.stop.at ||
        audit.subject.pr !== job.pr || audit.subject.merge !== job.mergeCommit ||
        audit.request.runId !== subject.run || audit.request.originalAttempt !== 1 || audit.request.comparisonAttempt !== 2 ||
        !('value' in audit.original) || audit.original.value.number !== 1 || audit.original.value.conclusion !== 'cancelled' ||
        !('value' in audit.comparison) || audit.comparison.value.number !== 2 || audit.comparison.value.conclusion !== 'success' ||
        !('value' in audit.historicalPr) || !isDeepStrictEqual(audit.historicalPr, historicalPrLink(store, job)) ||
        audit.cache.disposition !== cache || audit.originalEffect !== 'uncertain')
        throw new Error('The retained audit no longer authenticates the approved cache uncertainty');
    return { job, audit };
}
