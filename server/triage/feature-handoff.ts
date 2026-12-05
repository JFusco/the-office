import { deliveryIntakeBlocker } from '../delivery/harness/delivery-eligibility';
import type { FeatureBinding } from '../../src/contracts/features';
import { jiraBinding } from '../office/project-bindings';
import type { Coordinator } from '../scheduling/coordination';
import { GitHubDelivery } from '../delivery/pipeline/github-delivery';
import { closingCandidates, closingIssues } from '../delivery/intake/closing-issues';
import { openPulls } from '../delivery/intake/shared-pr-inventory';
import { intakeControls } from '../delivery/intake/admission-blocker';
import { anotherTrackerOwnsPR } from '../delivery/intake/dependency-bots/dependabot-tracker-progress';
import { pendingIssueAssignment } from '../github/pending-issue-assignment';
import { jiraTriageSource } from './settings';
import { readTriageReady } from './ready-readback';
import { readJiraTriageMatch } from './jira-to-do';
import { hasTriagePromotion } from '../delivery/intake/backlog-promotion-ledger';

export async function prepareTriageHandoff(coordinator: Coordinator, key: string) {
    const { store, engine, execute } = coordinator, settings = store.state.coordination?.triage;
    if (!settings?.enabled) return;
    const current = () => store.state.coordination?.triage === settings && !store.state.paused && !store.state.draining;
    if (store.project.provider === 'github') {
        const issue = coordinator.state.listener.assigned.find(row => row.key === key);
        if (!issue) return;
        const delivery = new GitHubDelivery(store, engine, execute, coordinator.sessionBridge);
        const pulls = await openPulls(delivery);
        const links = await Promise.all(pulls.map(pull => closingIssues(store, execute, pull.number)));
        const matches = closingCandidates(pulls, links, issue);
        if (matches.length > 1 || matches[0] && !matches[0].native) return;
        const pr = matches[0]?.number ?? 0;
        if (pr) {
            const pull = await delivery.api(`pulls/${pr}`);
            if (pull.number !== pr || pull.state !== 'open' || pull.merged_at || !pull.head?.sha ||
                pull.base?.repo?.full_name !== store.project.repository ||
                pull.html_url !== `https://github.com/${store.project.repository}/pull/${pr}` ||
                !(await closingIssues(store, execute, pr)).has(issue.url)) return;
        }
        const owners = await readTriageReady(delivery, issue);
        if (!owners || !current()) return;
        return (binding: FeatureBinding) => {
            if (!current() || !hasTriagePromotion(store, issue)) throw new Error('The GitHub triage proof changed before feature admission');
            const prerequisites = coordinator.state.listener.reviews.slice().reverse().find(review => review.key === key)?.prerequisites ?? [];
            const blocker = intakeControls(coordinator, { key, issue, featureBinding: binding, workRequested: 'automatic', prerequisites }, store.clock.now(), pr);
            if (blocker || pendingIssueAssignment(store, Number(key.slice(3))) || pr && anotherTrackerOwnsPR(coordinator.state, key, pr))
                throw new Error(blocker?.detail || 'Another assignment or PR owner is awaiting reconciliation');
            const reference = pr ? `https://github.com/${store.project.repository}/pull/${pr}` : issue.observedBacklogPromotion!;
            delivery.enqueue(key, pr, 'Ready', { kind: pr ? 'linked-pr' : 'pickup', reference }, owners);
            const job = delivery.jobs.find(row => row.key === key && row.status !== 'cancelled');
            if (!job || job.featureBinding || job.admission?.reference !== reference)
                throw new Error('Another job owns the feature ticket');
            job.featureBinding = { ...binding };
            job.triageEffect = issue.observedBacklogPromotion;
            if (prerequisites.length) job.prerequisites = structuredClone(prerequisites);
            if (issue.priority) job.priority = issue.priority;
            return { kind: 'job' as const, id: job.id };
        };
    }
    const jira = jiraBinding(store.project);
    const { status } = jiraTriageSource(jira);
    if (!status || deliveryIntakeBlocker(store, key)) return;
    const live = await readJiraTriageMatch(execute, jira, { assignee: settings.assignee, status, key });
    if (!live?.issueId || !current() || deliveryIntakeBlocker(store, key)) return;
    return (binding: FeatureBinding) => {
        if (!current() || coordinator.state.jiraTriageEpisodes?.[key] || deliveryIntakeBlocker(store, key))
            throw new Error('The Jira triage selection or ownership changed before feature admission');
        const request = engine.requestDelivery(key, 'start-pilot', status.name, { binding, automatic: true,
            triage: { assignee: settings.assignee, generation: settings.generation, statusId: status.id } });
        (coordinator.state.jiraTriageEpisodes ??= {})[key] = {
            issueId: live.issueId!, assignee: settings.assignee, statusId: status.id, requestId: request.id,
        };
        return { kind: 'request' as const, id: request.id };
    };
}
