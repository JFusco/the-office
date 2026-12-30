import type { BotRedo, DependabotAdoption, OfficeSnapshot, TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { matchesRedo, type RedoPayload } from './ledger';
import { pinCourierAccount } from '../../intake/dependency-bots/pin-courier-account';

export const MISSING_NATIVE_LINK = 'Error: PR is not natively linked to this exact project issue';
export const LINK_RESTORED_AWAITING_OBSERVATION = 'Native issue link restored; waiting for replacement checks.';
export class LinkObservationConflict extends Error {}
const WINDOW_MS = 3 * 60_000;
export const missingNativeLink = (detail: string) => [MISSING_NATIVE_LINK, 'PR observation unavailable: ' + MISSING_NATIVE_LINK].includes(detail);
export const lostLinkStop = (job: TicketJob) => job.stage === 'merge' && job.status === 'blocked' &&
    missingNativeLink(job.detail);

function matchesWait(record: DependabotAdoption, job: TicketJob, redo: BotRedo) {
    const wait = redo.linkWait;
    return wait && !redo.closed && !redo.settled && redo.bot === 'pin-courier' && redo.route === 'renovate-checkbox' &&
        wait.job === job.id && wait.adoption === record.id && !!wait.effect && wait.effect === redo.effectId &&
        wait.pr === job.pr && redo.pr === wait.pr && wait.issue === record.issue && redo.issue === wait.issue &&
        wait.sha === job.head && redo.sha === wait.sha && wait.branch === job.branch && redo.branch === wait.branch &&
        /^[a-f0-9]{40}$/.test(wait.replacement) && wait.replacement !== wait.sha &&
        Date.parse(wait.deadline) === Date.parse(wait.firstSeenAt) + WINDOW_MS;
}

/** Only the authenticated request on this delivery, adoption and original head can defer escalation. */
export function verifiedLinkRedo(store: Store, record: DependabotAdoption, job: TicketJob, redo: BotRedo) {
    if (record.bot !== 'pin-courier' || !job.existingPR || job.pr !== record.pr || job.key !== 'GH-' + record.issue ||
        job.prUrl !== record.url || record.url !== `https://github.com/${store.project.repository}/pull/${record.pr}` ||
        redo.issueUrl !== `https://github.com/${store.project.repository}/issues/${record.issue}` ||
        !record.redos?.includes(redo) || redo.linkWait && !matchesWait(record, job, redo) || redo.closed || redo.settled || redo.sha !== job.head || redo.branch !== job.branch ||
        redo.route !== 'renovate-checkbox' || !redo.effectId || job.mergeAttempt || job.mergeCommit || job.mergeIntentId) return false;
    const effect = store.getEffect<RedoPayload>(redo.effectId);
    return effect?.status === 'verified' && !!effect.dispatchedAt && effect.work.id === job.id && effect.attemptId === job.id &&
        effect.operation === 'github-pr-body' && effect.target === record.url && effect.payload?.target === store.project.target &&
        matchesRedo(store, record, redo, effect);
}

export function linkWaitCandidate(store: Store, record: DependabotAdoption, redo: BotRedo, pr: any) {
    const replacement = pr.head?.sha;
    return pinCourierAccount(pr.user) && pr.number === record.pr && pr.html_url === record.url && pr.state === 'open' && !pr.draft && !pr.merged && !pr.merged_at &&
        pr.head?.ref === redo.branch && pr.head.repo?.full_name === store.project.repository &&
        pr.base?.ref === store.project.target && pr.base.repo?.full_name === store.project.repository &&
        /^[a-f0-9]{40}$/.test(replacement) && replacement !== redo.sha;
}

/** Keep the failed merge preflight visible. Wake the adoption poll once, without extending the deadline. */
export function waitForLink(store: Store, job: TicketJob, record: DependabotAdoption, redo: BotRedo, pr: any, conflict = false) {
    job.stage = 'merge'; job.status = 'blocked'; job.detail = MISSING_NATIVE_LINK;
    if (!verifiedLinkRedo(store, record, job, redo)) return;
    const replacement = pr.head?.sha, eligible = linkWaitCandidate(store, record, redo, pr);
    if (redo.linkWait) {
        const wait = redo.linkWait;
        const changed = wait.restored || !wait.conflict && (conflict || !eligible || wait.replacement !== replacement);
        delete wait.restored;
        if (conflict || !eligible || wait.replacement !== replacement) wait.conflict = true;
        if (changed) store.save();
        return;
    }
    if (!eligible) return;
    const now = store.clock.now();
    redo.linkWait = { job: job.id, adoption: record.id, effect: redo.effectId!, pr: record.pr, issue: record.issue,
        branch: redo.branch, sha: redo.sha, replacement, firstSeenAt: now.toISOString(), deadline: new Date(now.getTime() + WINDOW_MS).toISOString(),
        ...(conflict ? { conflict } : {}) };
    store.state.coordination!.listener.nextCheckAt = '';
    store.save();
}

export function uniqueLinkOwner(jobs: TicketJob[], records: DependabotAdoption[], job: TicketJob, record: DependabotAdoption) {
    const live = jobs.filter(j => j.pr === job.pr && !['cancelled', 'completed'].includes(j.status));
    const adoptions = records.filter(a => a.pr === job.pr);
    return live.length === 1 && live[0] === job && adoptions.length === 1 && adoptions[0] === record;
}

/** A later failure, including QA on the replacement, has no part in the original link wait. */
export function linkRepairEpisode(state: OfficeSnapshot, job: TicketJob): BotRedo['linkWait'] {
    if (!lostLinkStop(job) || !job.existingPR || job.mergeAttempt || job.mergeCommit || job.mergeIntentId) return;
    const { adoptions = [], jobs = [] } = state.coordination ?? {};
    const record = adoptions.find(a => a.pr === job.pr && job.key === 'GH-' + a.issue);
    if (!record || !uniqueLinkOwner(jobs, adoptions, job, record)) return;
    if (record.bot !== 'pin-courier' || !['adopted', 'blocked'].includes(record.status) || record.url !== job.prUrl ||
        record.url !== `https://github.com/${state.project?.repository}/pull/${job.pr}`) return;
    return record.redos?.find(redo => matchesWait(record, job, redo) && !redo.linkWait?.conflict &&
        redo.issueUrl === `https://github.com/${state.project?.repository}/issues/${record.issue}`)?.linkWait;
}

export function linkRepairPending(state: OfficeSnapshot, job: TicketJob, now: Date) {
    if (job.stage === 'merge' && job.status === 'blocked' && job.detail === LINK_RESTORED_AWAITING_OBSERVATION) return true;
    const wait = linkRepairEpisode(state, job);
    return !!wait && (wait.restored === true || now.getTime() < Date.parse(wait.deadline));
}
