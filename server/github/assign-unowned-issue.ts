import { dashboardBlock, dashboardDisposition } from '../delivery/intake/dependency-bots/dashboard-identity';
import type { Store } from '../store/store';
import type { Execute } from '../delivery/board/project-graphql';
import { activeEffectId } from '../delivery/harness/effect';
import { executeGitHubWrite, reconcileGitHubWrite } from './identity/write-boundary';
import { humanDefaultAssignee } from './identity/human-default-assignee';
import { pendingIssueAssignment, previouslyAssigned } from './pending-issue-assignment';
import { issueAssignees } from './identity/issue-assignees';

const retainsOwners = (live: string[], before: string[]) =>
    before.every(login => live.some(owner => owner.toLowerCase() === login.toLowerCase()));

interface Assignment { assignees: string[] }
export const assignmentIntent = (store: Store, number: number) => activeEffectId(store, `assign-unowned:${store.project.repository}:${number}`);

/** One additive assignment for the canonical open issue. An uncertain write is reconciled against its original human. */
export async function assignUnownedIssue(store: Store, execute: Execute, number: number, guard: () => void, beforeWrite?: () => Promise<void>,
    authorizedHuman?: string, onClaim?: (id: string) => void, finalPreflight?: () => Promise<void>, placement?: string): Promise<string[]> {
    const repository = store.project.repository, path = `repos/${repository}/issues/${number}`, url = `https://github.com/${repository}/issues/${number}`;
    const id = placement ? activeEffectId(store, `assign-unowned:${repository}:${number}:${placement}`) : assignmentIntent(store, number), prior = store.getEffect<Assignment>(id);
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
            return { verified: hasHuman(owners), receipt: { assignees: owners } };
        })) throw new Error('Earlier issue assignment is awaiting read-back');
        const { owners } = await read();
        guard();
        if (placement ? !hasHuman(owners) : !owners.length) throw new Error('The previously verified human assignment was withdrawn');
        return owners;
    }
    if (placement ? hasHuman(current.owners) : current.owners.length) {
        if (store.getEffect(id)?.status === 'prepared') {
            store.updateEffect(id, 'prepared', intent => {
                intent.status = 'rejected';
                intent.error = 'A human assigned this issue before the Office dispatched its assignment';
            });
        }
        if (pendingIssueAssignment(store, number)) throw new Error('An issue assignment awaits read-back');
        return current.owners;
    }
    if (!placement && previouslyAssigned(store, number)) throw new Error('The previously assigned issue has no human owner');
    if (!placement && !current.empty) throw new Error('Issue has an existing non-human assignee');
    await executeGitHubWrite(store, {
        id, work: { projectId: store.project.id, kind: 'issue', id: String(number) }, attemptId: id, operation: 'github-issue-assign', target: url, authorization: 'office-harness',
        payload: { assignees: [human] }, expectedState: { assignees: current.owners },
        preflight: async () => {
            await beforeWrite?.();
            const live = await read();
            if ((placement ? hasHuman(live.owners) || !retainsOwners(live.owners, current.owners) : !live.empty) ||
                (authorizedHuman ?? humanDefaultAssignee(store)) !== human) throw new Error('Issue assignment changed before dispatch');
            await finalPreflight?.();
            assertCurrent();
        },
        claim: () => {
            try { assertCurrent(); }
            catch (error) { return String(error); }
            if ((authorizedHuman ?? humanDefaultAssignee(store)) !== human) return 'Default assignee changed before dispatch';
            if (!placement && previouslyAssigned(store, number)) return 'A previous assignment was withdrawn';
            onClaim?.(id);
        },
        dispatch: async payload => {
            await execute('gh', ['api', path + '/assignees', '--method', 'POST', '--input', '-'],
                { cwd: store.project.repo, input: JSON.stringify(payload), timeout: 60000 });
            return { assignees: [human] };
        },
        verify: async () => hasHuman((await read()).owners),
    }, { credentialCheck: finalPreflight });
    const { owners } = await read();
    guard();
    if (!hasHuman(owners) || placement && !retainsOwners(owners, current.owners)) throw new Error('Issue assignment changed before admission');
    return owners;
}
