import { isDeepStrictEqual } from 'node:util';
import type { WorkRef } from '../../src/shared';
import { dashboardBlock, dashboardDisposition } from '../delivery/intake/dependency-bots/dashboard-identity';
import type { Store } from '../store/store';
import type { Execute } from '../delivery/board/project-graphql';
import { activeEffectId } from '../delivery/harness/effect';
import { executeGitHubWrite, reconcileGitHubWrite } from './identity/write-boundary';
import { humanDefaultAssignee } from './identity/human-default-assignee';
import { pendingIssueAssignment, previouslyAssigned } from './pending-issue-assignment';
import { issueAssignees } from './identity/issue-assignees';

export interface MaintenanceAssignmentBinding {
    id: string;
    work: WorkRef;
    nodeId: string;
    subject: string;
    createAuthor?: string;
}
interface Assignment { assignees: string[] }
export const assignmentIntent = (store: Store, number: number) => activeEffectId(store, `assign-unowned:${store.project.repository}:${number}`);

/** One additive assignment for the canonical open issue. An uncertain write is reconciled against its original human. */
export async function assignUnownedIssue(store: Store, execute: Execute, number: number, guard: () => void, beforeWrite?: () => Promise<void>, authorizedHuman?: string, onClaim?: (id: string) => void, binding?: MaintenanceAssignmentBinding): Promise<string[]> {
    const repository = store.project.repository, path = `repos/${repository}/issues/${number}`, url = `https://github.com/${repository}/issues/${number}`;
    const id = binding?.id ?? assignmentIntent(store, number), prior = store.getEffect<Assignment>(id);
    const expectedState = { assignees: [], ...(binding && { nodeId: binding.nodeId, subject: binding.subject, ...(binding.createAuthor && { createAuthor: binding.createAuthor }) }) };
    if (binding && prior && (prior.operation !== 'github-issue-assign' || prior.authorization !== 'office-harness' || prior.target !== url ||
        prior.attemptId !== binding.work.id || !isDeepStrictEqual(prior.work, binding.work) ||
        !isDeepStrictEqual(prior.payload, { assignees: [authorizedHuman] }) || !isDeepStrictEqual(prior.expectedState, expectedState)))
        throw new Error('The saved maintenance assignment does not match its original issue and human');
    const assertCurrent = () => {
        guard();
        if (pendingIssueAssignment(store, number, id)) throw new Error('Another issue assignment awaits reconciliation');
    };
    const human = prior?.payload.assignees[0] ?? authorizedHuman ?? humanDefaultAssignee(store);
    const read = async () => {
        const issue = JSON.parse(await execute('gh', ['api', path], { cwd: store.project.repo, readOnly: true, timeout: 60000 }));
        const owners = issueAssignees(issue?.assignees);
        if (!owners || issue.number !== number || issue.html_url !== url || issue.pull_request || issue.state !== 'open')
            throw new Error('Open issue assignment could not be verified');
        if (binding && (issue.node_id !== binding.nodeId || binding.createAuthor && issue.user?.login !== binding.createAuthor))
            throw new Error('Recorded maintenance issue identity or create writer changed');
        const excluded = dashboardBlock(repository, 'GH-' + number, dashboardDisposition(repository, issue));
        if (excluded && !prior?.dispatchedAt) throw new Error(excluded);
        return { owners, empty: issue.assignees.length === 0 };
    };
    const hasHuman = (owners: string[]) => owners.some(login => login.toLowerCase() === human.toLowerCase());
    assertCurrent();
    const current = await read();
    assertCurrent();
    if (prior?.dispatchedAt) {
        if (prior.status !== 'verified' && !await reconcileGitHubWrite(store, id, async () => {
            const { owners } = await read();
            assertCurrent();
            return { verified: hasHuman(owners), receipt: { assignees: owners } };
        })) throw new Error('Earlier issue assignment is awaiting read-back');
        const { owners } = await read();
        guard();
        if (binding && !hasHuman(owners)) throw new Error('The original maintenance assignment did not read back');
        if (!owners.length) throw new Error('The previously assigned issue has no human owner');
        return owners;
    }
    if (current.owners.length) {
        if (store.getEffect(id)?.status === 'prepared') {
            store.updateEffect(id, 'prepared', intent => {
                intent.status = 'rejected';
                intent.error = 'A human assigned this issue before the Office dispatched its assignment';
            });
        }
        if (pendingIssueAssignment(store, number)) throw new Error('An issue assignment awaits read-back');
        return current.owners;
    }
    if (previouslyAssigned(store, number)) throw new Error('The previously assigned issue has no human owner');
    if (!current.empty) throw new Error('Issue has an existing non-human assignee');
    await executeGitHubWrite(store, {
        id, work: binding?.work ?? { projectId: store.project.id, kind: 'issue', id: String(number) }, attemptId: binding?.work.id ?? id, operation: 'github-issue-assign', target: url, authorization: 'office-harness',
        payload: { assignees: [human] }, expectedState,
        preflight: async () => {
            await beforeWrite?.();
            if (!(await read()).empty || (authorizedHuman ?? humanDefaultAssignee(store)) !== human) throw new Error('Issue assignment changed before dispatch');
            assertCurrent();
        },
        claim: () => {
            try { assertCurrent(); }
            catch (error) { return String(error); }
            if ((authorizedHuman ?? humanDefaultAssignee(store)) !== human) return 'Default assignee changed before dispatch';
            if (previouslyAssigned(store, number)) return 'A previous assignment was withdrawn';
            onClaim?.(id);
        },
        dispatch: async payload => {
            await execute('gh', ['api', path + '/assignees', '--method', 'POST', '--input', '-'],
                { cwd: store.project.repo, input: JSON.stringify(payload), timeout: 60000 });
            return { assignees: [human] };
        },
        verify: async () => {
            const { owners } = await read();
            if (binding) assertCurrent();
            return hasHuman(owners);
        },
    });
    const { owners } = await read();
    guard();
    if (!hasHuman(owners)) throw new Error('Issue assignment changed before admission');
    return owners;
}
