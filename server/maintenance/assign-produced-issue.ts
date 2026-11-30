import type { Receipt } from '../../src/shared';
import type { Store } from '../store/store';
import type { Execute } from '../delivery/board/project-graphql';
import { assignUnownedIssue } from '../github/assign-unowned-issue';
import { OPERATOR_LOGIN } from '../github/identity/office-authors';
import { holdsFor } from '../office/project-holds';
import { candidateOwner } from './candidate-ownership';

interface ProducedIssue {
    number: number;
    human: string;
    marker: string;
    sourceIssue?: number;
    receipts: Receipt[];
    current: () => boolean;
    verifyLane?: () => Promise<void>;
    bind?: () => void;
    onClaim?: (id: string) => void;
}

/** A worker can identify an issue. Only the harness can add an assignee to the verified handoff. */
export async function assignProducedIssue(store: Store, execute: Execute, input: ProducedIssue) {
    const { number, marker, sourceIssue, receipts } = input;
    const url = `https://github.com/${store.project.repository}/issues/${number}`;
    if (!Number.isSafeInteger(number) || number < 1 || sourceIssue && sourceIssue !== number ||
        receipts.some(row => !row.verified || row.uncertain)) throw new Error('Maintenance issue handoff evidence changed');
    const actions = receipts.filter(row => ['create-issue', 'adopt-issue'].includes(row.action));
    if (actions.some(row => row.target !== url) || actions.length > 1 || !sourceIssue && actions.length !== 1) throw new Error('A canonical maintenance issue receipt is required');
    const guard = () => {
        if (store.state.paused || store.state.draining || !input.current() || candidateOwner(store.state, holdsFor(store.project), number))
            throw new Error('Maintenance no longer owns this issue handoff');
    };
    const verify = async () => {
        const issue = JSON.parse(await execute('gh', ['api', `repos/${store.project.repository}/issues/${number}`],
            { cwd: store.project.repo, readOnly: true }));
        if (issue.number !== number || issue.html_url !== url || issue.pull_request || issue.state !== 'open')
            throw new Error('Maintenance handoff is not the canonical open issue');
        if (actions.some(row => row.action === 'create-issue') && (issue.user?.login !== OPERATOR_LOGIN ||
            typeof issue.body !== 'string' || !issue.body.split(/\r?\n/).some((line: string) => line === marker)))
            throw new Error('Maintenance issue creation marker or author changed');
        await input.verifyLane?.();
        guard();
        input.bind?.();
    };
    await verify();
    return assignUnownedIssue(store, execute, number, guard, verify, input.human, input.onClaim);
}
