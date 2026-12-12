import { relinkedTrackerLane } from './dependency-bots/relinked-tracker-lane';
import { anotherTrackerOwnsPR, dependabotTrackerProgress, trackerRecoveryHeld } from './dependency-bots/dependabot-tracker-progress';
import { heldBy } from '../../github/quota-hold';
import { dashboardBlock, dashboardDisposition } from './dependency-bots/dashboard-identity';
import { pendingIssueAssignment } from '../../github/pending-issue-assignment';
import type { AssignedIssue } from '../../../src/shared';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { IntakeContext } from './admission';
import type { LinkedPullObservation } from './pr-discovery';
import { linkedOwnershipApplies, pickupBlocker, pickupOwners } from './pickup-owners';
import { holdReason } from '../../office/project-holds';
import { handsOff } from '../harness/scope';
import { issueAssignees } from '../../github/identity/issue-assignees';
import { hasTriagePromotion, promotionWait } from './backlog-promotion-ledger';
import { settledTrackerLink } from './dependency-bots/adopted-tracker';
import { closingIssues } from './closing-issues';
import { DEPENDABOT, refusal } from './dependabot/qualify';
import { pinCourier } from './dependency-bots/pin-courier';

/** Resolve the already discovered PR against this pass's issue evidence. A missing verification suppresses ordinary admission too. */
export function linkedPickup(context: IntakeContext, delivery: GitHubDelivery, issues: AssignedIssue[], linked: Set<string>) {
    return async (key: string, pr: number, native: boolean, discovery?: LinkedPullObservation) => {
        linked.add(key);
        const { state, store } = context;
        if (promotionWait(store, key, undefined, false)) return false;
        const job = state.jobs?.find(row => row.key === key && row.status !== 'cancelled');
        if (anotherTrackerOwnsPR(state, key, pr)) return false;
        if (dashboardBlock(store.project.repository, key, issues.find(row => row.key === key)?.dashboardDisposition)) return false;
        if (job && (job.pr !== pr || !job.existingPR)) return false;
        if (!(job ? context.pickup.enabled : state.triage?.enabled ?? context.pickup.enabled) || !state.enabled || store.state.paused || store.state.draining) return false;
        if (job && !linkedOwnershipApplies(job, pr)) {
            const live = issues.find(row => row.key === key);
            if (!live || !native || holdReason(store.project, key) || holdReason(store.project, `GH-${pr}`) || pendingIssueAssignment(store, Number(key.slice(3)))) return false;
            if (job.status === 'blocked') {
                return job.stage === 'lead-pr' && job.detail === 'Error: PR repository or target does not match this project' &&
                    !job.prerequisites?.length && !state.listener.reviews.some(review => review.key === key && (review.prerequisiteError || review.status === 'interrupted')) &&
                    ['Ready', 'In progress', 'In review'].includes(live.pickupStatus || '');
            }
            return job.status === 'queued' || job.status === 'watching';
        }
        if (job && !handsOff(store)) return false;
        const adopted = state.adoptions?.find(a => a.status === 'adopted' && a.pr === pr && `GH-${a.issue}` === key);
        if (!(state.triage?.enabled ?? context.pickup.enabled) || !native && (job || !adopted)) return false;
        let issue = issues.find(row => row.key === key);
        let recovery: (() => boolean) | undefined;
        // Without a triage promotion, only the Office's own adoption of this exact bot PR hands its tracker over.
        let links = discovery?.nativeLinks;
        const adoptedHandoff = () => !!issue && settledTrackerLink(store, issue, pr, links);
        const triageHandoff = !!issue && hasTriagePromotion(store, issue);
        if (state.triage && !job && (!issue || !native || !triageHandoff && !adoptedHandoff())) return false;
        if (adopted && !state.triage) {
            // A specialist may have created and assigned its issue after the inventory was read.
            const firstDependabot = native && !job && adopted.bot === undefined;
            const number = Number(key.slice(3)), url = `https://github.com/${store.project.repository}/issues/${number}`;
            let stage = 'Issue assignment';
            try {
                const current = await delivery.api(`issues/${number}`);
                const owners = issueAssignees(current?.assignees);
                if (!owners?.length || current.pull_request || current.state !== 'open' || current.number !== number || current.html_url !== url)
                    return firstDependabot ? trackerRecoveryHeld(delivery, key, pr, stage, 'The open issue or its human assignees could not be verified.') : false;
                stage = 'Project card';
                const board = await delivery.engine.github.board();
                const cards = board?.items.filter(card => card.repository === store.project.repository && card.number === number && card.url === url);
                if (!board || board.error || cards?.length !== 1)
                    return firstDependabot ? trackerRecoveryHeld(delivery, key, pr, stage, 'The configured board did not verify one card.') : false;
                const [card] = cards, lane = card.status;
                const movedDependabot = firstDependabot && lane === 'In progress';
                if (lane !== 'In review' && !(lane === 'In progress' && native && !job && adopted.bot === 'pin-courier') && !movedDependabot) return false;
                issue = { dashboardDisposition: dashboardDisposition(store.project.repository, current), key, url, assignees: owners, assignee: owners[0], summary: current.title, status: 'open', statusId: '',
                    updated: current.updated_at, type: 'GitHub issue', subtask: false, pickupStatus: lane };
                if (movedDependabot) {
                    stage = 'Project status history';
                    const identity = board.url === store.project.githubProject?.url && card.pickupBoard?.item === card.id ? card.pickupBoard : undefined;
                    const proof = await dependabotTrackerProgress(context, delivery, adopted, issue, current, identity, discovery);
                    if (!proof) return false;
                    recovery = proof;
                }
            } catch (error) {
                if (!firstDependabot || heldBy(error)) throw error;
                return trackerRecoveryHeld(delivery, key, pr, stage, 'The required read was unavailable or incomplete.');
            }
        }
        if (!issue) return false;
        const observed = issue;
        try {
            let progress = !!recovery;
            if (!recovery) {
                const pull = await delivery.api(`pulls/${pr}`);
                if (pull.number !== pr || pull.html_url !== `https://github.com/${store.project.repository}/pull/${pr}` ||
                    pull.base?.repo?.full_name !== store.project.repository || !pull.head?.sha || pull.state !== 'open' || pull.merged_at) return false;
                // The adoption handoff rests on the closing link, which a bot push or description edit can drop: read it again.
                // The PR must also still qualify as the bot's own, as at adoption; a refusal waits here and the adoption stands.
                if (state.triage && !job && !triageHandoff) {
                    if (!adopted || pull.head.sha !== discovery?.head) return false;
                    if (adopted.bot !== 'pin-courier' && pull.user?.login !== DEPENDABOT) return false;
                    links = await closingIssues(store, delivery.execute, pr, {
                        head: pull.head.sha, base: pull.base.sha, headRef: pull.head.ref, baseRef: pull.base.ref,
                    });
                    if (!adoptedHandoff() || await (adopted.bot === 'pin-courier' ? pinCourier.refusal : refusal)(store, delivery.execute, pull)) return false;
                }
                // The adoption handoff needs no In review history; that read proves only the legacy lane.
                progress = !!adopted && observed.pickupStatus === 'In progress' && !adoptedHandoff() && await relinkedTrackerLane(store, delivery.execute, adopted);
            }
            const verified = recovery ? { owners: observed.assignees ?? [], lane: 'In progress', prerequisites: [] } : await pickupOwners(context, delivery, observed, pr, progress);
            if (!verified?.owners.length) return false;
            return store.transaction(() => {
                if (recovery && !recovery()) return trackerRecoveryHeld(delivery, key, pr, 'Admission', 'Ownership, controls, or the original receipts changed during read-back.');
                if (anotherTrackerOwnsPR(state, key, pr) || pickupBlocker(context, observed, pr, progress) || pendingIssueAssignment(store, Number(key.slice(3)))) return false;
                if (state.triage && !job && !triageHandoff && !adoptedHandoff()) return false;
                if (job) {
                    if (!linkedOwnershipApplies(job, pr)) return false;
                    job.admittedAssignees = [...verified.owners];
                } else {
                    delivery.enqueue(key, pr, verified.lane, { kind: 'linked-pr', reference: `https://github.com/${store.project.repository}/pull/${pr}` }, verified.owners);
                    const admitted = delivery.jobs.find(row => row.key === key && row.pr === pr && row.status !== 'cancelled')!;
                    if (observed.priority) admitted.priority = observed.priority;
                    if (observed.observedBacklogPromotion) admitted.triageEffect = observed.observedBacklogPromotion;
                    const prerequisites = recovery ? state.listener.reviews.slice().reverse().find(review => review.key === key)?.prerequisites : verified.prerequisites;
                    if (prerequisites?.length) admitted.prerequisites = structuredClone(prerequisites);
                }
                return true;
            });
        } catch (error) {
            const detail = `${key} linked PR #${pr} waits for assignment: ${String(error)}`;
            if (!store.state.events.some(event => event.kind === 'pickup-assignment-held' && event.message === detail))
                store.emit('pickup-assignment-held', detail, 'pm', key);
            return false;
        }
    };
}
