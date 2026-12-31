import { nextHistoricalFollowUp, historicalReader } from '../maintenance/historical-follow-up';
import { resumeHandoffRead } from '../maintenance/handoff-retry';
import { jobMayRun, runnableTickets, runtimeOnly } from '../triage/work-authority';
import { dailyCheckpointRoute } from '../office/daily-checkpoint-route';
import { scheduleStoppedCards } from '../delivery/stopped-card/schedule';
import { pruneStoredReads } from '../operations/request-retention';
import { reconcileContinuations } from '../maintenance/continuations';
import { reconcileCompletedCheckpoints } from '../maintenance/completed-checkpoints';
import { checkpointOutcome } from '../maintenance/checkpoint-outcome';
import { enqueueRequest } from './requests';
import { validatePrerequisites, dependencyEligibility, dependencyCompletionKey } from '../delivery/pipeline/dependencies';
import { reconcileReadRetries } from './read-retries';
import { holdReason } from '../office/project-holds';
import { captureTime } from '../time/time-accounting';
import { captureCost } from '../telemetry/cost-entries';
import { reconcileNoticeConfirmations } from '../conversations/notifications';
import { BrainFollowup } from '../maintenance/brain/brain-followup';
import type { Coordinator } from './coordination';
import { checkpointWindow } from './coordination';
import { projectPolicy } from '../office/project-policy';

export async function tick(this: Coordinator, now = new Date()) {
    const c = this.state;
    // Retention is safe while paused and keeps idle projects from slowing every save and snapshot.
    if (pruneStoredReads(this.store, c.requests ??= []))
        this.store.save();
    if (!c.enabled || this.store.state.paused)
        return;
    if (!c.listener.nextCheckAt || now.getTime() >= Date.parse(c.listener.nextCheckAt)) {
        const due = c.listener.nextCheckAt ? Date.parse(c.listener.nextCheckAt) : now.getTime();
        const request = enqueueRequest(this.store, 'poll');
        this.pollTimings?.scheduled(request, due);
    }
    reconcileNoticeConfirmations(this.store);
    if (runtimeOnly(c)) {
        // A job the project may run still needs fresh prerequisite observations: dependencies.ts treats one over 150 s old as stale.
        if (c.jobs?.some(j => !['completed', 'cancelled'].includes(j.status) && j.prerequisites?.length && jobMayRun(c, j)))
            enqueueRequest(this.store, 'observe-dependencies');
        // A job the project may run still gets its stopped card, and its ticket its hours and estimated cost; every other job and ticket is skipped.
        // A Jira ticket has no job to narrow capture by, so Jira hours stay out. wiki/guides/office-process.md lists what else does.
        await scheduleStoppedCards(this.store, this);
        if (this.store.project.provider === 'github') { captureTime(this.store, runnableTickets(c)); captureCost(this.store); }
        return;
    }
    reconcileReadRetries(this.store, now);
    await scheduleStoppedCards(this.store, this);
    resumeHandoffRead(this.store, now);
    const historical = nextHistoricalFollowUp(this.store);
    if (historical) enqueueRequest(this.store, 'reconcile-maintenance', historical.id, historicalReader);
    reconcileContinuations(this.store);
    await reconcileCompletedCheckpoints(this.store, undefined, this.execute);
    captureTime(this.store);
    captureCost(this.store);
    c.lastTickAt = now.toISOString();
    const { due, next } = dailyCheckpointRoute(this.store.project)
        ? checkpointWindow(projectPolicy(this.store.project).checkpoint, now, c.backgroundActivatedAt ?? c.activatedAt)
        : { due: undefined, next: '' };
    c.nextDueAt = next;
    if (due && !c.checkpoints.some(p => p.date === due.date)) {
        // A durable record precedes dispatch; missed wakes coalesce, never backfill every day.
        c.checkpoints.push({ id: crypto.randomUUID(), date: due.date, dueAt: due.at, requestedAt: now.toISOString(), startedAt: '', endedAt: '', status: 'queued', runId: '', detail: '' });
        this.store.emit('checkpoint-queued', `${this.store.project.name} daily checkpoint queued for ${due.date}.`, 'pm');
    }
    if (this.store.project.id === 'brain')
        for (const run of this.store.state.maintenance?.runs || [])
            if (!run.retirement && ['blocked', 'interrupted'].includes(run.status) && !run.readbackRetry) {
                run.readbackRetry = { attempts: 0, nextAt: now.toISOString(), history: [], exhausted: false };
                this.store.emit('maintenance-recovery-queued', 'Morgan will reconcile the failed maintenance automatically before a native-gated retry.', 'pm');
            }
    new BrainFollowup(this.store, this.engine, this.execute).queue();
    this.store.save();
    const stores = this.dependencyStores();
    // Only live work needs dependency observation; finished, cancelled or superseded records never become eligible again.
    const dependencies = [...c.listener.reviews.filter(r => ['queued', 'working', 'held', 'blocked'].includes(r.status)).flatMap(r => r.prerequisites || []), ...(c.jobs || []).filter(j => !['completed', 'cancelled'].includes(j.status)).flatMap(j => j.prerequisites || [])];
    if (dependencies.length)
        enqueueRequest(this.store, 'observe-dependencies');
    for (const review of c.listener.reviews.filter(r => ['held', 'blocked'].includes(r.status) && r.prerequisites?.length && !r.prerequisiteError)) {
        if (validatePrerequisites(review.prerequisites!, { projectId: this.store.project.id, kind: 'issue', id: review.key.replace(/^GH-/, '') }, stores) || dependencyEligibility(review.prerequisites!, stores, now))
            continue;
        const key = dependencyCompletionKey(review.prerequisites!, stores);
        if (review.resumedFor === key)
            continue;
        review.resumedFor = key;
        this.state.listener.reviews.push({ id: crypto.randomUUID(), key: review.key, summary: review.summary, url: review.url, workRequested: review.workRequested, parentReviewId: review.id, prerequisites: [], status: 'queued', startedAt: '', endedAt: '', queuedAt: now.toISOString(), detail: 'Verified prerequisite completed; fresh intake queued.', owner: '', timing: [] });
        this.store.emit('prerequisites-completed', `${review.key}: verified prerequisites completed; one fresh ownership review queued.`, 'pm', review.key);
    }
    for (const review of c.listener.reviews.filter(review => review.legacyDependencyReviewPending)) {
        review.legacyDependencyReviewPending = false;
        const assigned = c.listener.assigned.find(issue => issue.key === review.key);
        if (!assigned || holdReason(this.store.project, review.key) || review.workRequested !== 'manual' && (assigned.pickupStatus ?? assigned.status) !== this.pickup.status)
            continue;
        if (!c.listener.reviews.some(next => next.parentReviewId === review.id))
            c.listener.reviews.push({ ...review, id: crypto.randomUUID(), parentReviewId: review.id, status: 'queued', startedAt: '', endedAt: '', queuedAt: now.toISOString(), detail: 'One read-only migration review to establish structured prerequisites; original hold remains in history.', timing: [] });
    }
    for (const checkpoint of c.checkpoints.filter(checkpoint => checkpoint.status === 'working')) {
        const outcome = checkpointOutcome(this.store.state.maintenance?.runs.find(run => run.id === checkpoint.runId));
        if (outcome) {
            checkpoint.status = outcome.status;
            checkpoint.endedAt = now.toISOString();
            checkpoint.detail = outcome.detail;
            this.store.emit('checkpoint-finished', checkpoint.detail, 'pm');
        }
    }
    // Reconcile only the old read-only capability failure once after the bridge
    // becomes healthy. This cannot replay source, PR, message or provider writes.
    const bridge = this.sessionBridge?.forProject(this.store);
    if (bridge?.complete && !c.listener.error && now.getTime() - Date.parse(c.listener.lastCheckedAt) < 90000) {
        const latest = [...new Map(c.listener.reviews.map(r => [r.key, r])).values()];
        for (const r of latest) {
            if (r.status !== 'blocked' || r.bridgeRetryVersion === 1 || this.state.jobs?.some(j => j.key === r.key && !['cancelled', 'completed'].includes(j.status)) || !/(?:session.*(?:inventory|read)|task.claim)/i.test(r.detail) || !/(?:unavailable|missing|not available|lacks|requires)/i.test(r.detail))
                continue;
            r.bridgeRetryVersion = 1;
            const issue = c.listener.assigned.find(i => i.key === r.key);
            if (holdReason(this.store.project, r.key) || !issue || (issue.pickupStatus ?? issue.status) !== this.pickup.status && r.workRequested !== 'manual') {
                r.status = 'held';
                r.detail = `No new development is due for ${r.key}${issue ? ` in ${issue.pickupStatus ?? issue.status}` : ''}. Prior intake retained below.\n${r.detail}`;
            }
            else {
                r.status = 'queued';
                r.queuedAt = now.toISOString();
                this.store.emit('ownership-bridge-recheck', `${r.key}: live session bridge is connected; Morgan will reconcile the earlier intake read.`, 'pm', r.key);
            }
        }
        this.store.save();
    }
}
