import { closedVerdict } from './fixture';
import { decideClosedJob } from '../../../../../server/delivery/recovery/owner-completion/decision';

export function mergedIssue(resolution: string) {
    const { f, job } = closedVerdict();
    const closedAt = '2026-12-05T21:12:50Z';
    Object.assign(f.state.issue, { node_id: 'issue-node', closed_at: closedAt });
    const view = { fresh: true, complete: true, project: f.store.project.id, key: job.key, ownership: { status: 'clear', matches: [] } };
    f.delivery.sessionBridge = { refresh: async () => {}, forProject: () => view } as unknown as typeof f.delivery.sessionBridge;
    const repository = { nameWithOwner: f.store.project.repository };
    const pull = { __typename: 'PullRequest', id: 'pull-node', number: 7, repository, merged: true,
        mergedAt: closedAt, baseRefName: 'main', headRefName: 'delivered/5-fix', headRefOid: '7'.repeat(40), mergeCommit: { oid: '8'.repeat(40) } };
    const event = { __typename: 'ClosedEvent', id: 'closed', createdAt: closedAt, closer: pull };
    const issue = { id: 'issue-node', number: 5, state: 'CLOSED', stateReason: 'COMPLETED', closedAt, timelineItems: { nodes: [event] } };
    const raw = f.delivery.execute;
    f.delivery.execute = async (program, args, opts) => {
        if (program === 'gh' && args[1] === 'graphql' && opts?.input?.includes('OfficeClosingMerge') && opts.readOnly)
            return JSON.stringify({ data: { repository: { ...repository, issue } } });
        return raw(program, args, opts);
    };
    const stores = () => new Map([[f.store.project.id, f.store]]);
    const decide = (proof: unknown, mode?: string) => decideClosedJob(f.delivery, job.key,
        proof === undefined ? 'inspect-closed-job' : 'retire-closed-job', proof, stores, () => false, mode);
    const inspect = () => decide(undefined, resolution);
    const apply = (proof: unknown) => decide(proof, resolution);
    return { f, job, view, pull, event, issue, decide, inspect, apply };
}
