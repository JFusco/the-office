import { majorBranch } from '../intake/dependency-bots/major-lane';
import { freezeReads } from '../../incidents/repair/freeze-reads';
import { repairFreeze } from '../../incidents/repair/repair-freeze';
import { projectPolicy } from '../../office/project-policy';
import { staleBotPublisher, assertRefreshOwner } from '../repairs/bot-redo/stale-publisher';
import { assertAutomationEffects } from './automation-effects';
import { assessDeliveryEligibility } from '../harness/delivery-authority';
import { adoptionFor, botOf, redoOf } from '../repairs/bot-redo/ledger';
import { observeRedos } from '../repairs/bot-redo/reconcile';
import { nativeLinked } from '../repairs/bot-redo/recovery-reader';
import { automationMergePolicy } from './automation-merge-policy';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { BotRedo, TicketJob } from '../../../src/shared';

/**
 * Conflict handling for an adopted bot PR during observation: reads and local transitions only, never a provider
 * write. Null leaves the PR to ordinary automation observation; true or false is the observation's result.
 */
export async function observeAutomationConflict(delivery: GitHubDelivery, job: TicketJob, pr: any): Promise<boolean | null> {
    const { store } = delivery, record = adoptionFor(store, job);
    if (!record) return null;
    const { stage, status, key, pr: number, head, branch } = job, adoptedBot = botOf(record);
    const current = () => job.stage === stage && job.status === status &&
        (status === 'watching' || stage === 'merge' && ['blocked', 'interrupted'].includes(status)) &&
        job.key === key && job.pr === number && job.head === head && job.branch === branch &&
        !job.mergeAttempt && !job.mergeCommit && delivery.jobs.includes(job) &&
        adoptionFor(store, job) === record && botOf(record) === adoptedBot;
    if (await observeRedos(delivery, job, pr, record, nativeLinked(pr))) return true;
    if (!current()) return true;
    if (pr.state !== 'open' || pr.merged_at || pr.draft || !nativeLinked(pr)) return null;
    const stale = pr.mergeable !== false;
    const staleHeld = () => {
        if (adoptedBot !== 'pin-courier' && adoptedBot !== 'dependabot' || stage !== 'merge' || pr.mergeable !== true || pr.mergeable_state !== 'clean' ||
            pr.head?.sha !== head || pr.head?.ref !== branch || (!projectPolicy(store.project).npmPublisher && !majorBranch(branch))) return false;
        const now = store.clock.now();
        return !!repairFreeze(store.state, { kind: 'delivery', id: job.id }, now, freezeReads(store, now));
    };
    if (staleHeld()) return true;
    const sha = pr.head?.sha;
    let bot: string | null;
    try {
        if (stale && !await staleBotPublisher(delivery, job, pr, record)) return staleHeld() ? true : null;
        bot = await automationMergePolicy(delivery, { ...job, head: sha }, pr);
    } catch (error) {
        if (staleHeld()) return true;
        throw error;
    }
    if (!current() || staleHeld()) return true;
    if (!bot || job.mergeApprovalRequired || !store.state.coordination?.merges?.enabled && job.mergeAuthorization?.head !== sha) return null;
    if (!assessDeliveryEligibility(store, job).eligible) throw new Error('Automation head cannot change while delivery is held or owned');
    if (stale) {
        assertRefreshOwner(delivery, job, record);
        assertAutomationEffects(store, job);
    }
    let redo = redoOf(store, record, job.pr, sha);
    if (!redo) (record.redos ??= []).push(redo = { sha, pr: job.pr, issue: record.issue, bot: bot as BotRedo['bot'], branch: pr.head.ref,
        issueUrl: `https://github.com/${store.project.repository}/issues/${record.issue}`, firstSeenAt: store.clock.now().toISOString() });
    if (redo.settled || redo.closed) return null;
    const heads = record.redos!.filter(r => r.pr === job.pr).length;
    job.head = sha; job.branch = pr.head.ref;
    // Only a conflicting head or qualified replacement invalidates existing bot review evidence.
    if (!stale) { delete job.reviewContext; delete job.reviewInputSha256; }
    delete job.stop;
    job.stage = 'merge'; job.status = 'queued';
    job.detail = `${bot} PR #${job.pr} ${stale ? 'has a stale test merge against' : 'conflicts with'} ${store.project.target} at ${sha.slice(0, 7)}; the merge stage asks ${bot} to rebase it, once for this head${heads > 1 ? ` (conflicted head ${heads} of this PR)` : ''}.`;
    store.emit('bot-redo-conflict', `${job.key}: ${job.detail}`, 'pm', job.key);
    return true;
}
