import type { MergeNoticeEvidence } from './merge-notice-evidence';
import { noticeState, queueMergeNotice } from './notifications';
import { isMergeCommit, noticePolicyFingerprint, recordNoMergeNotice, settledWithoutNotice } from './no-merge-notice';
import { clearCooldown, coolDown, coolingDown } from './merge-notice-cooldown';
import type { GitHubDelivery } from '../delivery/pipeline/github-delivery';
import type { PullInventory } from '../delivery/intake/shared-pr-inventory';

/**
 * Completed native/external merges still produce notices even when their Office queue mirror never ran. A PR in the
 * poll's complete open inventory is not read. A closed unmerged PR, or a merge with nobody to tell yet, is read again
 * after a cooldown; a merge older than every enabled destination is settled by a marker on its job.
 */
export async function observeGitHubMergeNotices(delivery: GitHubDelivery, inventory?: PullInventory, evidence?: MergeNoticeEvidence): Promise<void> {
    const { store } = delivery, { policy, entries } = noticeState(store);
    // Direct messages and channel posts are independent; observe merges when either is on, from the earlier start.
    const starts = [policy.enabled ? policy.enabledAt : '', policy.channel?.enabled ? policy.channel.enabledAt : ''].filter(Boolean).map(at => Date.parse(at));
    if (!starts.length || store.state.paused) return;
    const since = Math.min(...starts);
    const candidates = delivery.jobs.filter(job => {
        if (!(job.pr && job.prUrl && Date.parse(job.requestedAt) >= since) || entries.some(notice => notice.prUrl === job.prUrl)) return false;
        const marker = job.noMergeNotice;
        const settled = settledWithoutNotice(store, job, policy);
        if (marker) evidence?.record(job, settled ? 'marker-held' : 'marker-invalidated', { mergeCommit: marker.mergeCommit });
        return !settled;
    }).sort((a, b) => b.requestedAt.localeCompare(a.requestedAt));
    if (!candidates.length) return;
    // Only a complete list shows a PR still open; without one every candidate takes its live read.
    const open = inventory && await inventory.read().then(rows => new Set(rows.map(p => p.number)), () => undefined);
    const inventoryStatus = open ? 'complete' : inventory ? 'failed' : 'not-provided';
    const settings = () => noticePolicyFingerprint(noticeState(store).policy);
    for (const job of candidates) {
        if (open?.has(job.pr)) { clearCooldown(store, job.pr); evidence?.open(job); continue; }
        const policyKey = settings();
        if (coolingDown(store, job.pr, policyKey)) { evidence?.record(job, 'cooldown-held', { scope: 'pr' }); continue; }
        if (coolingDown(store, job.pr, policyKey, job.key)) { evidence?.record(job, 'cooldown-held', { scope: 'issue' }); continue; }
        let stage: 'verify-pr' | 'read-issue' | 'queue-notice' | 'settle' = 'verify-pr';
        try {
            evidence?.verify(job, policyKey, inventoryStatus);
            const pull = await delivery.verifyPR(job, true);
            if (pull.number !== job.pr) { evidence?.record(job, 'pr-identity-mismatch'); continue; }
            if (pull.state !== 'closed') { evidence?.record(job, 'pr-not-closed'); continue; }
            if (pull.merged === false && pull.merged_at === null) {
                const policy = settings(), until = coolDown(store, job.pr, policy);
                evidence?.wait(job, 'pr', until, policy);
                continue;
            }
            if (pull.merged !== true || typeof pull.merged_at !== 'string' || !Number.isFinite(Date.parse(pull.merged_at)) ||
                !isMergeCommit(pull.merge_commit_sha)) { evidence?.record(job, 'merge-unconfirmed'); continue; }
            stage = 'read-issue';
            evidence?.record(job, stage);
            const issue = await delivery.api(`issues/${Number(job.key.slice(3))}`);
            if (issue.number !== Number(job.key.slice(3)) || issue.pull_request ||
                issue.html_url !== `https://github.com/${store.project.repository}/issues/${issue.number}`) {
                evidence?.record(job, 'issue-identity-mismatch');
                continue;
            }
            evidence?.record(job, 'issue-verified', { mergeCommit: pull.merge_commit_sha });
            stage = 'queue-notice';
            const before = evidence && noticeState(store).entries.length;
            queueMergeNotice(store, { key: job.key, prUrl: job.prUrl, mergeCommit: pull.merge_commit_sha,
                mergedAt: pull.merged_at, summary: 'GitHub Actions and issue acceptance are tracked separately by the Office.',
                pr: { title: pull.title, body: pull.body },
                assignees: (issue.assignees || []).map((user: any) => ({ id: user.login })),
                reporter: issue.user ? { id: issue.user.login } : undefined });
            const current = noticeState(store);
            if (current.entries.some(notice => notice.prUrl === job.prUrl)) {
                evidence?.record(job, before !== undefined && current.entries.length > before ? 'notice-created' : 'notice-present');
                continue;
            }
            stage = 'settle';
            // Nothing queued: a merge older than every enabled destination never will be; one with nobody to tell yet is read again later.
            if (recordNoMergeNotice(store, job, pull, current.policy)) {
                evidence?.record(job, 'marker-bound', { mergeCommit: pull.merge_commit_sha });
            } else {
                const policy = settings(), until = coolDown(store, job.pr, policy, job.key);
                evidence?.wait(job, 'issue', until, policy);
            }
        } catch {
            evidence?.record(job, 'failed', { stage });
        }
    }
}
