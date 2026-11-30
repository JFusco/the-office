import { afterEach, expect, test } from 'vitest';
import { BrainFollowup } from '../../../../server/maintenance/brain/brain-followup';
import { assignmentIntent } from '../../../../server/github/assign-unowned-issue';
import { Engine } from '../../../../server/scheduling/engine';
import { cleanupFakes } from '../publication/support/fake-maintenance-github';
import { brainFixture } from './support/brain-followup-fixture';
import { savedLegacyFollowup } from './support/legacy-followup';

afterEach(cleanupFakes);

test.each(['still prepared', 'existing co-owner', 'uncertain worker receipt', 'outside pickup', 'replaced node', 'other assignment'] as const)(
    'legacy worker handoff retains its pinned authorization after reopening (%s)', async mode => {
        const a = brainFixture({ onDisk: true }), human = 'Original';
        const issue = a.addIssue({ title: 'Existing repair', body: 'Already verified', assignees: mode === 'existing co-owner' ? ['CoOwner'] : [] });
        a.state.cards.push({ id: 'repair-card', number: issue.number, status: mode === 'outside pickup' ? 'backlog' : 'ready' });
        savedLegacyFollowup(a.run, issue.number, issue.html_url, human);
        if (mode === 'uncertain worker receipt') a.run.steps.at(-1)!.result.receipts[0].uncertain = true;
        if (mode === 'replaced node') a.run.blockerFollowup!.verifiedIssueNode = 'DifferentNode';
        if (mode === 'other assignment') a.run.blockerFollowup!.assignment = { id: 'other-assignment', lane: 'Ready' };
        const id = assignmentIntent(a.store, issue.number);
        if (mode === 'still prepared') a.store.putEffect({ id, work: { projectId: 'brain', kind: 'issue', id: String(issue.number) }, attemptId: id,
            operation: 'github-issue-assign', target: issue.html_url, authorization: 'office-harness',
            payload: { assignees: [human] }, expectedState: { assignees: [] }, receipt: null, status: 'prepared',
            createdAt: '', dispatchedAt: '', verifiedAt: '', error: '', elapsedMs: null });
        const store = a.reopen(), engine = new Engine(store), run = store.state.maintenance!.runs[0];
        engine.agents.run = async () => { throw new Error('Unexpected legacy writer replay'); };
        engine.github.board = async () => ({ ...await a.board(), items: (await a.board()).items.map(card => ({ ...card, url: issue.html_url })) }) as any;
        store.state.coordination!.humanDefaultAssignee = 'Replacement';
        await a.claimed(run, 'continuation', () => new BrainFollowup(store, engine, a.execute as any).pump(run));
        const permitted = mode === 'still prepared' || mode === 'existing co-owner';
        expect(run.blockerFollowup?.status, run.blockerFollowup?.detail).toBe(permitted ? 'completed' : 'blocked');
        expect(run.blockerFollowup?.human).toBe(human);
        expect(a.state.writes).toEqual(mode === 'still prepared' ? ['issue-assign'] : []);
        expect(issue.assignees.map((owner: { login: string }) => owner.login)).toEqual(mode === 'still prepared' ? [human] :
            mode === 'existing co-owner' ? ['CoOwner'] : []);
    });
