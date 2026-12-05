import type { FeatureBinding } from '../../src/contracts/features';
import { jiraBinding } from '../office/project-bindings';
import type { Coordinator } from '../scheduling/coordination';
import { GitHubDelivery } from '../delivery/pipeline/github-delivery';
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
        const owners = await readTriageReady(delivery, issue);
        if (!owners || !current()) return;
        return (binding: FeatureBinding) => {
            if (!current() || !hasTriagePromotion(store, issue)) throw new Error('The GitHub triage proof changed before feature admission');
            delivery.enqueue(key, 0, 'Ready', { kind: 'pickup', reference: issue.observedBacklogPromotion! }, owners);
            const job = delivery.jobs.find(row => row.key === key && row.status !== 'cancelled');
            if (!job || job.featureBinding || job.admission?.reference !== issue.observedBacklogPromotion)
                throw new Error('Another job owns the feature ticket');
            job.featureBinding = { ...binding };
            job.triageEffect = issue.observedBacklogPromotion;
            if (issue.priority) job.priority = issue.priority;
            return { kind: 'job' as const, id: job.id };
        };
    }
    const jira = jiraBinding(store.project);
    const status = jira.statuses.intake.find(row => row.name === 'To Do');
    if (!status || !await readJiraTriageMatch(execute, jira, { assignee: settings.assignee, status, key }) || !current()) return;
    return (binding: FeatureBinding) => {
        if (!current()) throw new Error('The Jira triage selection changed before feature admission');
        const request = engine.requestDelivery(key, 'start-pilot', status.name, { binding, automatic: true,
            triage: { assignee: settings.assignee, generation: settings.generation, statusId: status.id } });
        return { kind: 'request' as const, id: request.id };
    };
}
