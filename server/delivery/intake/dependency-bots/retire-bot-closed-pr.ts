import { isDeepStrictEqual } from 'node:util';
import { reconcileGitHubWrite } from '../../../github/identity/write-boundary';
import { assessDeliveryEligibility, deliveryHumanHeld } from '../../harness/delivery-authority';
import { activeEffectId, harnessEffect } from '../../harness/effect';
import { assertMayMutate } from '../../harness/guards';
import { hasUncertainEffects } from '../../pipeline/uncertain-effects';
import { deliveryEffectsSettled } from '../../recovery/delivery-effects-settled';
import { adoptionFor, botOf, redoEffects } from '../../repairs/bot-redo/ledger';
import { DEPENDABOT, readRepo } from '../dependabot/qualify';
import { pinCourierAccount } from './pin-courier-account';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { DependabotAdoption, EffectIntent, TicketJob } from '../../../../src/shared';

const STAGES = ['prepare-pr', 'lead-pr', 'merge'], STATUSES = ['blocked', 'interrupted', 'watching'];
const LABEL: Record<string, string> = { dependabot: 'Dependabot', 'pin-courier': 'pin-courier' };
const closeKey = 'bot-closed-tracker-close', CLOSE_SKEW_MS = 5000;

/** The adopted bot's own GitHub account. */
const botAccount = (bot: string, user: any) => bot === 'dependabot' ? user?.login === DEPENDABOT : pinCourierAccount(user);

/**
 * The adopted record of a job that is not running and never merged, with nothing of its own still open. A PR with a
 * bot redo still unsettled is left to the redo's own closure stop (`../../repairs/bot-redo/`).
 */
function retirable(delivery: GitHubDelivery, job: TicketJob, closeId?: string) {
    const { store } = delivery;
    if (store.state.paused || store.state.draining || !STAGES.includes(job.stage) || !STATUSES.includes(job.status) ||
        !/^GH-[1-9]\d*$/.test(job.key) || !job.existingPR || !job.pr || job.prUrl !== `https://github.com/${store.project.repository}/pull/${job.pr}` ||
        job.mergeAttempt || job.mergeIntentId || job.mergeCommit || deliveryHumanHeld(store, job) ||
        job.boardUpdates?.some(update => update.status !== 'verified') || job.steps.some(step => hasUncertainEffects(step.stage, step.result))) return null;
    const record = adoptionFor(store, job), redos = record?.redos?.filter(redo => redo.pr === job.pr) ?? [];
    // A redo a replacement head settled no longer owns the PR; an open or closed one does, as does a request no settled redo owns.
    if (!record || !['dependabot', 'pin-courier'].includes(botOf(record)) || redos.some(redo => !redo.settled) ||
        redoEffects(store, job.pr).some(effect => !redos.some(redo => redo.settled && redo.sha === effect.payload?.sha))) return null;
    // The shared delivery check: claims bound to this job, its running workers, and any claim that cannot be resolved.
    if (store.activeClaims().some(claim => claim.work.id === job.id || claim.work.id === `ticket:${job.key}`) ||
        assessDeliveryEligibility(store, job).conflicts.length ||
        store.state.coordination?.requests?.some(request => request.key === job.key && ['queued', 'working'].includes(request.status))) return null;
    // Exempt only the close being processed. Retirement checks all Effects again before committing.
    const effectId = closeId ?? activeEffectId(store, `harness:${job.id}:${closeKey}`);
    return deliveryEffectsSettled(store, job.id, new Set([effectId])) ? { record, closeId: effectId } : null;
}

/**
 * The PR's single close event, at its close time, names the bot's own account, and no reopen follows it. GitHub can
 * stamp the event a second after the PR's `closed_at`, so the two must agree within `CLOSE_SKEW_MS`.
 */
async function readBotClosure(delivery: GitHubDelivery, job: TicketJob, bot: string) {
    const pr = await delivery.api(`pulls/${job.pr}`);
    if (pr.number !== job.pr || pr.html_url !== job.prUrl || pr.base?.repo?.full_name !== delivery.store.project.repository ||
        !botAccount(bot, pr.user) || pr.state !== 'closed' || pr.merged || pr.merged_at) return null;
    const closedAt = Date.parse(pr.closed_at);
    if (!Number.isFinite(closedAt)) return null;
    const events = await readRepo(delivery.store, delivery.execute, `issues/${pr.number}/events?per_page=100`, true);
    const closes = events.filter((event: any) => event?.event === 'closed');
    if (closes.length !== 1 || !(Math.abs(Date.parse(closes[0].created_at) - closedAt) <= CLOSE_SKEW_MS) ||
        closes[0].actor?.type !== 'Bot' || !botAccount(bot, closes[0].actor) ||
        events.some((event: any) => event?.event === 'reopened' && Date.parse(event.created_at) >= closedAt)) return null;
    return { pr: { number: pr.number, head: pr.head?.sha, closedAt: pr.closed_at }, closedBy: closes[0].actor.login, eventId: closes[0].id };
}

async function retire(delivery: GitHubDelivery, job: TicketJob, record: DependabotAdoption, closeId: string): Promise<void> {
    const { store, execute } = delivery, repository = store.project.repository, prior = structuredClone(job), bot = botOf(record);
    const number = record.issue, issueUrl = `https://github.com/${repository}/issues/${number}`;
    const operation = 'github-issue-close', payload = { issue: number, pr: prior.pr, reason: 'not_planned' };
    const matchesClose = (intent: Readonly<EffectIntent>) => intent.work.projectId === store.project.id &&
        intent.work.kind === 'delivery' && intent.work.id === job.id && intent.attemptId === job.id &&
        intent.operation === operation && intent.target === issueUrl && intent.authorization === 'office-harness' &&
        isDeepStrictEqual(intent.payload, payload) && isDeepStrictEqual(intent.expectedState, { key: closeKey });

    const readTracker = async () => {
        const issue = await delivery.api(`issues/${number}`);
        if (issue.number !== number || issue.html_url !== issueUrl || issue.pull_request ||
            (issue.state !== 'open' && issue.state !== 'closed')) return null;
        return { state: issue.state, reason: typeof issue.state_reason === 'string' ? issue.state_reason : null };
    };
    const readBack = async () => {
        const tracker = await readTracker();
        return tracker?.state === 'closed' && tracker.reason === 'not_planned' ? { closed: true, stateReason: tracker.reason } : null;
    };
    /** A close prepared but never sent (a restart in between) is not sent once its grounds are gone. */
    const rejectUnsent = (reason: string) => {
        const current = store.getEffect(closeId);
        if (current?.status === 'prepared' && !current.dispatchedAt && matchesClose(current))
            store.updateEffect(closeId, 'prepared', intent => { intent.status = 'rejected'; intent.error = reason; });
    };
    const saved = store.getEffect(closeId);
    if (saved && !matchesClose(saved)) return;
    // A sent close can be read back under its saved writer even if the PR has reopened.
    if (saved?.status === 'dispatching' || saved?.status === 'uncertain') {
        const verified = await reconcileGitHubWrite(store, closeId, async intent => {
            const receipt = matchesClose(intent) ? await readBack() : null;
            return { verified: receipt !== null, receipt, requireUnchangedIntent: true };
        });
        if (!verified) return;
    }

    const closure = await readBotClosure(delivery, prior, bot);
    if (!closure) return rejectUnsent(`PR #${prior.pr} no longer shows a bot closure`);
    const sameClosure = (current: typeof closure | null) => current && current.pr.closedAt === closure.pr.closedAt &&
        current.eventId === closure.eventId && current.closedBy === closure.closedBy;
    const unchanged = () => delivery.jobs.find(current => current.id === job.id) === job && isDeepStrictEqual(job, prior) &&
        retirable(delivery, job, closeId)?.record === record && botOf(record) === bot;
    const changed = `${job.key} changed before its tracker was closed`;

    let tracker = await readTracker();
    if (!tracker) return;
    if (tracker.state === 'open') {
        const current = store.getEffect(closeId);
        if (current && (current.status !== 'prepared' || current.dispatchedAt || !matchesClose(current))) return;
        await harnessEffect(store, job, { key: closeKey, operation, target: issueUrl, payload,
            guard: async () => {
                assertMayMutate(store, delivery.jobs, job, prior.head);
                if (!unchanged()) throw new Error(changed);
                if (!sameClosure(await readBotClosure(delivery, prior, bot)))
                    throw new Error(`PR #${prior.pr} no longer shows the same bot closure`);
                if ((await readTracker())?.state !== 'open')
                    throw new Error(`Tracker #${number} is no longer verified open`);
            },
            claim: () => unchanged() ? undefined : changed,
            dispatch: async () => {
                await execute('gh', ['api', `repos/${repository}/issues/${number}`, '-X', 'PATCH', '-f', 'state=closed', '-f', 'state_reason=not_planned'], { cwd: store.project.repo, timeout: 60000 });
                return readBack();
            },
            readBack });
    }
    // The PR closure, then the tracker, are read once more just before the local settlement.
    const finalClosure = await readBotClosure(delivery, prior, bot);
    if (!finalClosure || !sameClosure(finalClosure)) return;
    tracker = await readTracker();
    if (tracker?.state !== 'closed') return;
    const { reason } = tracker;

    store.transaction(() => {
        if (!unchanged()) return;
        const attempt = store.getEffect(closeId);
        if (attempt && !matchesClose(attempt)) return;
        const verified = attempt?.status === 'verified' ? attempt : undefined;
        rejectUnsent(`Tracker #${number} was already closed before dispatch`);
        if (!deliveryEffectsSettled(store, job.id)) return;
        const at = store.clock.now().toISOString(), label = LABEL[bot];
        job.status = 'cancelled';
        job.updatedAt = at;
        job.detail = `${label} closed PR #${job.pr} without merging it and tracker #${number} is closed${reason === 'not_planned' ? ' as not planned' : ''}. The Office job was cancelled at ${prior.stage}; its history is kept.`;
        job.steps.push({ stage: 'source-lifecycle-readback', result: {
            outcome: 'passed', summary: job.detail, commit: job.head, evidence: [], findings: [],
            receipts: [{ id: `source-lifecycle:${job.id}`, action: 'source-lifecycle-readback', target: issueUrl, verified: true, uncertain: false,
                detail: JSON.stringify({ pr: finalClosure.pr, closedBy: finalClosure.closedBy, tracker: { reason, ...(verified ? { effectId: verified.id } : {}) }, observedAt: at }) }],
            previewUrl: '', worktree: job.worktree, branch: job.branch, prId: job.pr, qaRunDir: '', paidRuns: 0, blocker: '',
        } });
        Object.assign(record, { status: 'withdrawn', detail: `${label} closed PR #${record.pr} without merging it; its adoption is withdrawn.`, at });
        store.emit('github-delivery-retired', `${job.key}: ${job.detail}`, 'pm', job.key);
    });
}

/**
 * An adopted Dependabot or pin-courier PR that its own bot closed without merging settles its tracker without a person:
 * the tracker is closed as not planned through an Effect (no write when it is already closed), the job is cancelled
 * with its history kept and the adoption is withdrawn. A PR a person closed, a merged PR and a reopened PR are left
 * as they are. An unavailable or partial read is not evidence and leaves the job for the next poll.
 */
export async function retireBotClosedPRs(delivery: GitHubDelivery): Promise<void> {
    for (const job of delivery.jobs) {
        const eligible = retirable(delivery, job);
        if (!eligible) continue;
        try { await retire(delivery, job, eligible.record, eligible.closeId); }
        catch { /* The job keeps its stop for the next poll. */ }
    }
}
