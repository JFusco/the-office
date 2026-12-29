import type { ReadAttempt } from './read-observation';
import { releaseTakenBackPilots, stoppedPilots, unlistedPilots } from '../jira-azure/taken-back/release-pilots';
import { jiraAssignmentOwners, readJiraAssignments } from '../triage/jira-assignments';
import { reconcileTriageAssignments } from '../triage/reconcile-assignment';
import { triageGitHub } from '../triage/github-ready';
import { readBacklogCutoff } from '../triage/github-cutoff';
import { observeBacklog } from '../triage/github-backlog';
import { triageJira } from '../triage/jira-to-do';
import { jiraPilotAdmission, noticeMayRun, operatorIntakeRecheck } from '../triage/work-authority';
import { hasBackgroundAuthority } from '../triage/settings';
import { dashboardBindings, dashboardBlock } from '../delivery/intake/dependency-bots/dashboard-identity';
import { observeDashboard } from '../delivery/intake/dependency-bots/observe-dashboard';
import { readBackRepairAssignments } from '../maintenance/brain/repair-assignment-readback';
import { currentOutbox } from '../conversations/current-outbox';
import { twgConnection } from '../jira-azure/twg-connection';
import { validTicket } from '../office/ticket-key';
import { observeAssessmentAssignments } from '../features/handoff/observe-assignments';
import { holdAssessmentIntake } from '../features/handoff/intake-routing';
import { handsOff } from '../delivery/harness/scope';
import { reconcileMailbox } from '../jira-azure/reconcile-mailbox';
import { pendingTrackerLink } from '../delivery/intake/dependency-bots/pending-tracker-link';
import { adoptedTrackerHandoff } from '../delivery/intake/dependency-bots/adopted-tracker';
import { admitVerifiedCards } from '../delivery/intake/verified-pickup';
import { reconcileBacklogPromotions } from '../delivery/intake/backlog-promotion';
import { settleCardAdds } from '../delivery/intake/settle-card-adds';
import { markObservedPromotions, promotionEffects, rejectStalePromotions } from '../delivery/intake/backlog-promotion-ledger';
import { linkedPickup } from '../delivery/intake/linked-pickup';
import { admittedOwners, matchingOwner } from '../delivery/intake/admitted-assignees';
import { settleStoppedReviews } from '../delivery/intake/settle-stopped-reviews';
import { confirmedGone, goneQuery, stoppedReviewKeys } from '../delivery/intake/confirm-gone';
import { resumeParked, resumeRefusalParks } from '../delivery/parking/resume';
import { requeueUndispatchedAssessments } from '../delivery/recovery/undispatched-assessment';
import { requeueRefusedQAResults } from '../delivery/recovery/refused-qa-result';
import { retireBacklogged } from '../delivery/parking/retire-backlogged';
import { requeueReturned } from '../delivery/parking/requeue-returned';
import { purgeRemoved } from '../delivery/candidate/move-aside';
import { cleanupDeliveryScratch } from '../delivery/candidate/delivery-scratch';
import { cleanupRetiredCheckouts } from '../delivery/candidate/retired-checkout';
import { retryCandidateCleanup } from '../delivery/candidate/retry-candidate-cleanup';
import { adoptDependabot } from '../delivery/intake/dependabot/adopt';
import { trackDependabotAlerts } from '../delivery/intake/dependabot/track-alerts';
import { adoptDependencyBot } from '../delivery/intake/dependency-bots/adopt';
import { unparkReleasedWaits } from '../delivery/parking/release-unpark';
import { unparkSignedIn } from '../delivery/parking/sign-in-unpark';
import { pinCourier } from '../delivery/intake/dependency-bots/pin-courier';
import { sharedPullInventory } from '../delivery/intake/shared-pr-inventory';
import { observeGitHubMergeNotices } from '../conversations/observe-github-merges';
import { jiraBinding } from '../office/project-bindings';
import { holdReason } from '../office/project-holds';
import { noticeState, queueMergeNotice } from '../conversations/notifications';
import { GitHubDelivery } from '../delivery/pipeline/github-delivery';
import type { AssignedIssue } from '../../src/shared';
import type { Coordinator } from './coordination';
import { withGitHubSource } from '../github/call-scope';
import { finishRecoveryReadPoll, recordRecoveryReadSetupLoss, startRecoveryReadPass, withRecoveryReadPass } from '../github/recovery-read-scope';
import { githubIssueInventory } from './github-issue-inventory';
import { humanDefaultAssignee } from '../github/identity/human-default-assignee';
import { backgroundHold, GRAPHQL_WORK, type QuotaHold } from '../github/quota-governor';
import { heldBy, quotaCheck, type QuotaCheck } from '../github/quota-hold';
import { observePollSource, type PollTrace } from './poll-timings';
import { pollWhileHeld } from './held-poll';
import { nextPollDelay } from './assignment-poll-interval';

/** The background poll supplies `check` for the assignment read, each board page and the completed read. */
export async function readAssignments(this: Coordinator, check?: QuotaCheck, trace?: PollTrace, pollInventory = false): Promise<AssignedIssue[]>  {
    const settings = this.store.state.coordination?.triage;
    if (this.store.project.provider === 'github') {
        check?.();
        const verifiedPromotions = promotionEffects(this.store, 'verified');
        const preparedPromotions = promotionEffects(this.store, 'prepared');
        const triaging = pollInventory && settings?.enabled;
        const automatic = (triaging || handsOff(this.store) && (!!settings || this.pickup.enabled)) && this.state.enabled && !this.store.state.paused && !this.store.state.draining;
        const assignee = automatic ? undefined : settings?.assignee ?? humanDefaultAssignee(this.store);
        const active = this.state.jobs?.filter(job => !['completed','cancelled'].includes(job.status)) || [];
        const readPages = (login?: string) => observePollSource(trace, 'issues', async dispatched => {
            check?.();
            const filter = login ? `&assignee=${encodeURIComponent(login)}` : '';
            dispatched();
            return JSON.parse(await this.execute('gh', ['api', `repos/${this.store.project.repository}/issues?state=open${filter}&per_page=100`, '--paginate', '--slurp'], { cwd: this.store.project.repo, timeout: 60000, readOnly: true }));
        });
        if (triaging && !settings.githubCutoff) {
            const cutoff = await readBacklogCutoff(this.store, this.execute);
            if (settings !== this.state.triage) throw new Error('Triage settings changed before the board scan');
            this.store.transaction(() => { settings.githubCutoff = cutoff; });
        }
        const pages = await readPages(assignee);
        const board = await observePollSource(trace, 'board', dispatched => this.engine.github.board(check, undefined, dispatched));
        if (!board || board.error)
            throw new Error(board?.error || 'Project board is unavailable');
        check?.();
        const repository = this.store.project.repository;
        const binding = dashboardBindings.find(row => row.repository === repository);
        let repositoryNode: string | undefined;
        if (binding && Array.isArray(pages) && pages.some(page => Array.isArray(page) && page.some(issue => issue?.number === binding.number))) {
            try {
                const current = await new GitHubDelivery(this.store, this.engine, this.execute).api('');
                if (current.full_name === repository) repositoryNode = current.node_id;
            } catch (error) { if (heldBy(error)) throw error; }
            check?.();
        }
        const rows = githubIssueInventory(pages, board, repository, assignee, repositoryNode);
        if (assignee) {
            const previousOwners = new Set(active.flatMap(admittedOwners).map(login => login.toLowerCase()));
            previousOwners.delete(assignee.toLowerCase());
            for (const owner of previousOwners) {
                const observations = githubIssueInventory(await readPages(owner), board, repository, owner, repositoryNode);
                for (const row of observations) {
                    const job = active.find(job => job.key === row.key);
                    if (job && matchingOwner(job, row.assignees?.map(login => ({ login }))) && !rows.some(other => other.key === row.key))
                        rows.push({ ...row, observationOnly: true });
                }
            }
        }
        check?.();
        if (triaging && settings === this.state.triage) observeBacklog(this.store, this.state, board, rows, settings.generation);
        if (this.store.state.github) this.store.state.github.board = board;
        rejectStalePromotions(this.store, rows, preparedPromotions);
        markObservedPromotions(rows, verifiedPromotions, this.store);
        return rows;
    }
    if (settings) return readJiraAssignments(this);
    const jira = jiraBinding(this.store.project);
    const raw = JSON.parse(await this.execute('twg', ['jira', 'workitem', 'query', '--jql', `project = ${jira.projectKey} AND assignee = "${jira.account}" AND resolution = Unresolved ORDER BY key ASC`, '--fields', 'summary,status,assignee,updated,issuetype', '--first', '100', ...twgConnection(jira), '-o', 'json', '--output-summary', 'none'], { timeout: 60000, readOnly: true }));
    if (raw.error || raw.ok === false || !Array.isArray(raw.data?.issues) || raw.data.issues.length >= 100 ||
        raw.pageInfo?.hasNextPage === true || raw.data.pageInfo?.hasNextPage === true || raw.data.total > raw.data.issues.length)
        throw new Error('Jira assignment query failed or pagination coverage is incomplete');
    return raw.data.issues.filter((i: any) => validTicket(this.store.project, i.key) && i.assignee?.accountId === jira.account && !i.issuetype?.subtask).map((i: any) => ({ key: i.key, summary: i.summary, url: i.url, assignee: i.assignee.accountId, status: i.status.name, statusId: i.status.id, updated: i.updated, type: i.issuetype.name, subtask: false }));
}

/** The confirming read is made at most this often per project; while it confirms nothing there is nothing new to learn sooner. */
export const GONE_READ_MS = 10 * 60 * 1000;
/** One confirming read asks about at most this many tickets; successive reads take turns through a longer list. */
export const GONE_READ_KEYS = 90;
const goneRead = new WeakMap<object, { at: number; said: string; turn: number }>();

/**
 * Which of these tickets Jira reports as resolved or no longer the Office's. Jira projects only. A read that
 * fails confirms nothing and is said once per distinct failure; the next read waits `GONE_READ_MS`.
 */
export async function readGoneTickets(this: Coordinator, keys: string[]): Promise<Set<string>> {
    if (this.store.project.provider !== 'azure') return new Set();
    const jira = jiraBinding(this.store.project);
    const last = goneRead.get(this.store), now = this.store.clock.now().getTime(), turn = last?.turn ?? 0;
    // A ticket Jira keeps not confirming must not stand in front of the others for ever.
    const start = keys.length > GONE_READ_KEYS ? turn * GONE_READ_KEYS % keys.length : 0, asked = [...keys.slice(start), ...keys.slice(0, start)].slice(0, GONE_READ_KEYS);
    const base = goneQuery(jira.projectKey, jira.account, asked);
    const triage = this.store.state?.coordination?.triage;
    const owners = triage ? [...jiraAssignmentOwners(this.store)].map(owner => JSON.stringify(owner)).join(', ') : '';
    const jql = base && owners ? base.replace(`assignee != "${jira.account}"`, `assignee NOT IN (${owners})`) : base;
    if (!jql || last && now - last.at < GONE_READ_MS) return new Set();
    let said = '';
    // The bound counts reads sent: it is recorded before the answer, which a change of owners meanwhile discards.
    goneRead.set(this.store, { at: now, said: last?.said ?? '', turn: turn + 1 });
    try {
        const raw = JSON.parse(await this.execute('twg', ['jira', 'workitem', 'query', '--jql', jql, '--fields', 'summary,status,assignee', '--first', '100', ...twgConnection(jira), '-o', 'json', '--output-summary', 'none'], { timeout: 60000, readOnly: true }));
        if (raw.error || raw.ok === false || !Array.isArray(raw.data?.issues) || raw.data.issues.length >= 100 ||
            raw.pageInfo?.hasNextPage === true || raw.data.pageInfo?.hasNextPage === true || raw.data.total > raw.data.issues.length)
            throw new Error('Jira returned no usable answer');
        if (this.store.state?.coordination?.triage !== triage ||
            triage && [...jiraAssignmentOwners(this.store)].map(owner => JSON.stringify(owner)).join(', ') !== owners) return new Set();
        goneRead.set(this.store, { at: now, said, turn: turn + 1 });
        return confirmedGone(raw.data.issues, asked);
    }
    catch (error) {
        said = `Tickets that may have left the Office could not be checked against Jira, so none was closed: ${String(error).replace(/^Error:\s*/, '').slice(0, 300)}`;
        if (last?.said !== said) this.store.emit('intake-reviews-unchecked', said, 'pm');
        goneRead.set(this.store, { at: now, said, turn: turn + 1 });
        return new Set();
    }
}
/** Returns the GitHub quota hold that deferred this poll's background reads; otherwise nothing. */
export async function poll(this: Coordinator, now = new Date(), trace = this.pollTimings?.begin(), attempt?: ReadAttempt): Promise<QuotaHold | undefined> {
    const evidence = this.recoveryReadEvidence;
    const proof = evidence && trace ? this.pollTimings?.takeScheduledClaim(trace) : undefined;
    if (!this.state.enabled || this.store.state.paused || this.polling) {
        trace?.finish('skipped');
        return;
    }
    this.polling = true;
    // Stamped while due, so a forcing path that clears it during a GitHub poll is still seen in `finally`.
    this.state.listener.nextCheckAt ||= this.store.clock.now().toISOString();
    trace?.start();
    let outcome: 'completed' | 'held' | 'failed' = 'failed';
    let recoveryReadPass: ReturnType<typeof startRecoveryReadPass>;
    try {
        if (this.store.project.provider === 'github') {
            await reconcileBacklogPromotions(this.store, this.execute);
            if (this.state.triage) await reconcileTriageAssignments(this.store, this.execute);
        }
        // Under a GitHub quota hold only protected work runs, and no reader error is written (./held-poll.ts). The
        // assignment read and everything that consumes it depend on the GraphQL board, so both resources count.
        const quotaHold = backgroundHold(this.store.project, this.engine.quota, GRAPHQL_WORK);
        if (quotaHold) {
            if (attempt) attempt.read = 'deferred';
            await pollWhileHeld(this, quotaHold, now);
            if (attempt) attempt.publication = 'returned';
            outcome = 'held';
            return quotaHold;
        }
        delete this.state.listener.deferredUntil;
        // Taken before the read: a ticket that changes while Jira is read no longer matches and is left for the next poll.
        const stopped = this.store.project.provider === 'azure' ? stoppedPilots(this.store) : [];
        let assigned: AssignedIssue[];
        try { assigned = await this.readAssignments(quotaCheck(this.store.project, this.engine.quota), trace, true); }
        catch (error) {
            // A hold reached during the reads defers the poll just as a hold at entry does.
            const hold = heldBy(error);
            if (!hold) { if (attempt) attempt.read = 'failed'; throw error; }
            if (attempt) attempt.read = 'deferred';
            await pollWhileHeld(this, hold, now);
            if (attempt) attempt.publication = 'returned';
            outcome = 'held';
            return hold;
        }
        const listener = this.state.listener;
        const background = hasBackgroundAuthority(this.state);
        // Date the completed provider read, before downstream delivery work can make it older.
        const observedAt = this.store.clock.now().toISOString();
        if (attempt) { attempt.read = 'fresh'; attempt.observedAt = observedAt; }
        trace?.readComplete();
        if (background) await readBackRepairAssignments(this.store, this.engine, this.execute, assigned);
        const triageInventory = assigned;
        const selected = this.state.triage?.assignee.toLowerCase();
        if (this.store.project.provider === 'github' && selected && !handsOff(this.store)) {
            assigned = assigned.flatMap(issue => {
                const owner = issue.assignees?.find(login => login.toLowerCase() === selected);
                if (owner) return [{ ...issue, assignee: owner }];
                const active = this.state.jobs?.find(job => job.key === issue.key && job.status !== 'completed' && job.status !== 'cancelled');
                return active && matchingOwner(active, issue.assignees?.map(login => ({ login }))) ? [{ ...issue, observationOnly: true }] : [];
            });
        }
        const previous = new Map(listener.assigned.map(i => [i.key, i]));
        if (background && !handsOff(this.store) && !(this.state.triage && this.store.project.provider === 'azure')) observeAssessmentAssignments(this.store, assigned, this.pickup, this.store.clock.now());
        // The read is complete, so a stopped review can be settled against it; nothing else ever looks at one again.
        // An empty read settles a review only when Jira itself says that review's ticket is resolved or reassigned.
        const held = (key: string) => !!holdReason(this.store.project, key);
        const hasDelivery = (key: string) => !!this.store.state.tickets.find(ticket => ticket.key === key)?.pilot || !!this.state.jobs?.some(job => job.key === key && job.status !== 'cancelled');
        // A pilot with nothing of its own that the read no longer lists is asked about in the same confirming read.
        const pilots = unlistedPilots(stopped, assigned);
        const confirmedGone = assigned.length && !pilots.length ? undefined
            : await this.readGoneTickets([...pilots.map(pilot => pilot.key), ...(assigned.length ? [] : stoppedReviewKeys(listener.reviews, key => held(key) || hasDelivery(key)))]);
        // Released first: its stopped review is then history too, and would otherwise keep intake from starting the ticket again.
        if (pilots.length && confirmedGone) releaseTakenBackPilots(this.store, pilots, confirmedGone);
        const settled = settleStoppedReviews(listener.reviews, { assigned, confirmedGone, now: this.store.clock.now(), held, hasDelivery });
        if (settled.length) this.store.emit('intake-reviews-settled', `Assignment reviews closed as history, their tickets no longer assigned or open: ${settled.join(', ')}.`, 'pm');
        if (this.store.project.provider === 'azure' && !this.state.triage)
            reconcileMailbox(this.store.state, new Set(assigned.filter(issue => (issue.pickupStatus ?? issue.status) === this.pickup.status).map(issue => issue.key)));
        for (const issue of assigned) {
            const before = previous.get(issue.key), eligible = !issue.observationOnly && this.pickup.enabled && (issue.pickupStatus ?? issue.status) === this.pickup.status;
            const latest = listener.reviews.slice().reverse().find(r => r.key === issue.key);
            const transitioned = eligible && (!before || (before.pickupStatus ?? before.status) !== this.pickup.status);
            const ticket = this.store.state.tickets.find(t => t.key === issue.key);
            if (ticket)
                Object.assign(ticket, { summary: issue.summary, assignee: issue.assignee, updated: issue.updated,
                    ...(this.store.project.provider === 'azure' ? { status: issue.status, statusId: issue.statusId } : {}),
                    ...(Object.hasOwn(issue, 'priority') && { priority: issue.priority }) });
            else
                this.store.state.tickets.push({ ...issue, boardMember: false, stage: 'mailbox', activity: 'waiting', blocker: '', runId: '', attempt: 0, commit: '', branch: '', worktree: '', previewUrl: '', prId: 0, results: {}, findings: [], evidence: [], pilot: false, observedAt: now.toISOString() });
            // Hands-off projects admit work deterministically after PR discovery below.
            if (this.state.triage || this.state.triageUnavailable || handsOff(this.store))
                continue;
            if (latest?.status === 'blocked' && latest.workRequested === 'automatic' && !eligible && !this.state.jobs?.some(j => j.key === issue.key && j.status !== 'cancelled')) {
                latest.status = 'held';
                latest.workRequested = undefined;
                latest.detail = `${issue.key} is now ${issue.pickupStatus ?? issue.status}; automatic new development is not requested.\nEarlier intake: ${latest.detail}`;
            }
            if (latest?.status === 'queued' && !eligible && latest.workRequested !== 'manual') {
                latest.status = 'held';
                latest.detail = `${issue.key} is in ${issue.pickupStatus ?? issue.status}; waiting for ${this.pickup.status}. No automatic work is queued.`;
                latest.workRequested = undefined;
            }
            if (latest && ['queued', 'working'].includes(latest.status)) {
                if (eligible && !latest.workRequested)
                    latest.workRequested = 'automatic';
                continue;
            }
            // Terminal work and uncertain effects require reconciliation, never polling replay.
            // Narrative mentions in a model report cannot authorize resuming a hold.
            const protectedWork = ticket?.pilot || this.state.jobs?.some(j => j.key === issue.key && j.status !== 'cancelled') || latest && ['blocked', 'interrupted'].includes(latest.status);
            if (protectedWork)
                continue;
            // A completed intake without a delivery job is an orphaned handoff.
            // Wait for any intake finalization, then recheck live ownership rather
            // than reusing the old result to dispatch.
            if (eligible && (!before || transitioned || latest?.status === 'ready' && !this.engine.busy))
                this.enqueue(issue, 'automatic');
        }
        if (this.state.triage && this.store.project.provider === 'azure') await triageJira(this);
        if (this.store.project.provider === 'azure' && (noticeState(this.store).policy.enabled || noticeState(this.store).policy.channel?.enabled)) {
            const notices = noticeState(this.store), watched = this.store.state.azure.prs.filter(p => p.status === 'completed' && p.mergeCommit && p.closedAt && !notices.entries.some(n => n.prUrl === p.url && n.mergeCommit === p.mergeCommit)).flatMap(pr => {
                const ticket = this.store.state.tickets.find(t => t.prId === pr.id);
                if (!ticket) return [];
                const deliveryId = jiraPilotAdmission(this.store.state, ticket)?.id;
                return noticeMayRun(this.state, { key: ticket.key, prUrl: pr.url, mergeCommit: pr.mergeCommit, deliveryId }, this.store.state)
                    ? [{ pr, ticket, deliveryId }] : [];
            });
            if (watched.length) {
                const keys = [...new Set(watched.map(x => x.ticket!.key))];
                const raw = JSON.parse(await this.execute('twg', ['jira', 'workitem', 'get', ...keys, '--fields', 'assignee,reporter', ...twgConnection(jiraBinding(this.store.project)), '-o', 'json', '--output-summary', 'none'], { timeout: 60000, readOnly: true }));
                if (raw.error || !Array.isArray(raw.data) || raw.data.length !== keys.length)
                    throw new Error('Jira notice identity read is incomplete');
                for (const { pr, ticket, deliveryId } of watched) {
                    const issue = raw.data.find((i: any) => i.key === ticket!.key);
                    if (!issue)
                        throw new Error('Jira notice issue identity is missing');
                    queueMergeNotice(this.store, { key: ticket.key, deliveryId, prUrl: pr.url, mergeCommit: pr.mergeCommit, mergedAt: pr.closedAt!, summary: 'Azure build and deployment results are monitored separately in the Office.', pr: { title: pr.title, body: pr.description }, assignees: issue.assignee?.accountId ? [{ id: issue.assignee.accountId, email: issue.assignee.emailAddress }] : [], reporter: issue.reporter?.accountId ? { id: issue.reporter.accountId, email: issue.reporter.emailAddress } : undefined });
                }
            }
        }
        if (this.store.project.provider === 'github') {
            const delivery = new GitHubDelivery(this.store, this.engine, this.execute, this.sessionBridge);
            const ownedAssignments = (jobs: NonNullable<typeof this.state.jobs>) => assigned.filter(issue => {
                if (dashboardBlock(this.store.project.repository, issue.key, issue.dashboardDisposition)) return false;
                const job = jobs.find(row => row.key === issue.key && row.status !== 'cancelled');
                return !job || !!matchingOwner(job, (issue.assignees ?? [issue.assignee]).map(login => ({ login })));
            });
            // A card put back in In review asks for a stopped candidate review to run again; a card put back in the lane
            // a spent base-update preflight stopped it from asks for that update-base to run again. It needs only the
            // completed assignment read and local job state, so it runs before any provider step below can end the poll.
            const returned = delivery.observableJobs();
            requeueReturned(this.store, returned, ownedAssignments(returned));
            const inventory = sharedPullInventory(delivery);
            if (this.state.triage) await triageGitHub(this, delivery, triageInventory, inventory, now);
            if (background) {
                // One complete open-PR list serves this pass's readers; a PR-body PATCH makes the next reader read it again.
                for (const issue of assigned) {
                    if (!issue.dashboardDisposition) continue;
                    try { await observeDashboard(delivery, issue); }
                    catch (error) {
                        if (heldBy(error)) throw error;
                        const detail = issue.key + ' dashboard assignment awaits original read-back: ' + String(error);
                        if (!this.store.state.events.some(e => e.kind === 'dashboard-readback-held' && e.message === detail))
                            this.store.emit('dashboard-readback-held', detail, 'pm', issue.key);
                    }
                }
                // Adoption creates the tracking issue; discovery routes the linked PR once the issue is assigned.
                // Wiki-sync PRs are not adopted: each wiki repository merges its own (wiki/guides/wiki-sync-adoption.md).
                if (attempt) attempt.adoptions = 'started';
                await withGitHubSource('bot-adoption', async () => {
                    await adoptDependabot(this.store, this.execute, this.state.jobs ??= [], this.pickup, inventory);
                    await adoptDependencyBot(this.store, this.execute, this.state.jobs!, this.pickup, pinCourier, inventory, undefined,
                        record => pendingTrackerLink(this, delivery, assigned, record),
                        { delivery, stores: () => this.dependencyStores() });
                });
                if (attempt) attempt.adoptions = 'returned';
                // An alert Dependabot left without a pull request becomes an issue; admission below picks it up like any other.
                const retired = await withGitHubSource('alerts', () =>
                    trackDependabotAlerts(this.store, this.execute, this.state.jobs!, this.pickup, undefined, inventory, undefined,
                        { delivery, stores: () => this.dependencyStores() }));
                if (retired) assigned = assigned.filter(issue => !retired.has(issue.key));
                // A card add a finished adoption or alert left uncertain is read back; nothing is resent.
                await settleCardAdds(this.store, this.execute);
                const linked = new Set<string>();
                const routeLinked = linkedPickup(this, delivery, assigned, linked);
                await withGitHubSource('discovery', () => delivery.discover(assigned, inventory, (key, pr, native, evidence) =>
                    !this.state.triage || this.state.jobs?.some(job => job.key === key && job.status !== 'cancelled') ||
                        assigned.some(issue => issue.key === key && adoptedTrackerHandoff(this.store, issue, pr))
                        ? routeLinked(key, pr, native, evidence) : Promise.resolve(false)));
                if (handsOff(this.store)) {
                    for (const issue of assigned) if (linked.has(issue.key)) issue.linkedPickup = true;
                    observeAssessmentAssignments(this.store, assigned, this.pickup, this.store.clock.now());
                    await unparkReleasedWaits(this.store, this.execute, this.state.jobs!, this.pickup, now);
                    await unparkSignedIn(this.store, this.execute, this.state.jobs!, this.pickup);
                    const owned = ownedAssignments(this.state.jobs!);
                    resumeParked(this.store, this.state.jobs!, owned, this.pickup, this.dependencyStores(), now);
                    await resumeRefusalParks(this.store, this.execute, this.state.jobs!, owned, () => this.dependencyStores());
                    requeueUndispatchedAssessments(this.store, this.state.jobs!);
                    requeueRefusedQAResults(this.store, this.state.jobs!);
                    await retryCandidateCleanup(this.store, this.execute, this.state.jobs!);
                    if (!this.state.triage) await admitVerifiedCards(this, delivery, assigned, now, linked);
                }
            }
            if (!background && this.state.triage && handsOff(this.store) && this.pickup.enabled) {
                const approved = delivery.observableJobs(), owned = ownedAssignments(approved);
                resumeParked(this.store, approved, owned, this.pickup, this.dependencyStores(), now);
                await resumeRefusalParks(this.store, this.execute, approved, owned, () => this.dependencyStores());
            }
            // A move to Backlog can retire a stopped job the Office may act on in any mode.
            const stopped = delivery.observableJobs(), cards = ownedAssignments(stopped);
            await retireBacklogged(this.store, this.execute, stopped, cards, delivery.sessionBridge);
            await withGitHubSource('dependency-refresh', () => delivery.refreshDependencies(inventory));
            if (attempt) attempt.publication = 'started';
            await withGitHubSource('pr-observation', () => {
                if (evidence && proof) {
                    try {
                        recoveryReadPass = startRecoveryReadPass(evidence, trace, proof.claim, claim =>
                            this.store.activeClaims().some(saved => saved.id === claim.id && saved.claimedAt === claim.claimedAt &&
                                saved.status === 'running' && saved.endedAt === '' && saved.stage === 'poll' &&
                                saved.work.kind === 'reconciliation' && saved.work.projectId === evidence.project &&
                                saved.work.id === trace?.requestId), proof.lost);
                    } catch { recordRecoveryReadSetupLoss(evidence); }
                }
                return withRecoveryReadPass(recoveryReadPass, () => delivery.observe(() => this.dependencyStores(), background ? inventory : undefined));
            });
            if (!this.store.state.paused && !this.store.state.draining)
                await cleanupRetiredCheckouts(delivery, () => this.dependencyStores());
            if (!this.store.state.paused && !this.store.state.draining)
                void cleanupDeliveryScratch(this.store, delivery.observableJobs());
            if (!this.store.state.paused && !this.store.state.draining && hasBackgroundAuthority(this.state))
                purgeRemoved(this.execute, this.store.project.repo);
            if (attempt) attempt.publication = 'returned';
            if (background) await withGitHubSource('merge-notices', () => observeGitHubMergeNotices(delivery, inventory, this.mergeNoticeEvidence));
        }
        for (const review of listener.reviews) if (review.status === 'queued') {
            if (this.state.triage && review.workRequested === 'automatic' && !operatorIntakeRecheck(review)) {
                review.status = 'held';
                review.detail = 'Automatic intake now waits for the project triage rule.';
            } else if (background) holdAssessmentIntake(this.store, review);
        }
        listener.assigned = assigned;
        listener.lastCheckedAt = observedAt;
        listener.error = '';
        this.store.state.outbox = currentOutbox(this.store);
        outcome = 'completed';
    }
    catch (error) {
        this.state.listener.error = String(error);
    }
    finally {
        if (this.state.listener.nextCheckAt || this.store.project.provider !== 'github') this.state.listener.nextCheckAt = new Date(this.store.clock.now().getTime() + nextPollDelay(this.store, outcome)).toISOString();
        this.polling = false;
        try { this.store.save(); }
        catch (error) { outcome = 'failed'; throw error; }
        finally {
            trace?.finish(outcome);
            if (recoveryReadPass) finishRecoveryReadPoll(recoveryReadPass, trace, outcome);
        }
    }
}
