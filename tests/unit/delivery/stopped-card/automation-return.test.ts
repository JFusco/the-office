import { afterEach, expect, test } from 'vitest';
import { fakeGitHub, cleanupFakes } from '../support/fake-github';
import { observeHumanMoves } from '../../../../server/delivery/stopped-card/observe-human-move';
import { assertDraftLane } from '../../../../server/delivery/stopped-card/lane-receipt';

afterEach(cleanupFakes);
test.each(['saved', 'new', 'slow', 'late', 'person', 'other bot', 'intervening', 'revision', 'project', 'missing', 'unsettled'])(
    'attribute the original lane return without writing the board (%s)', async scenario => {
        const { store, candidate, delivery, issueUrl } = fakeGitHub();
        const job = candidate({ status: 'blocked', key: 'GH-5' });
        const route = { project: 'P', field: 'F', item: 'I', source: 'ready', block: 'hold' };
        job.stoppedCard = { id: 'card', phase: 'commented', stage: job.stage, stop: 'stop', reason: 'test', route,
            repository: store.project.repository, ...(scenario === 'new' ? {} : { humanMoved: true }) };
        const stamp = (n: number) => new Date(1700000000000 + n * 1000).toISOString();
        const key = 'stopped-card:card:block';
        store.putEffect({ id: 'harness:' + job.id + ':' + key, work: { projectId: store.project.id, kind: 'delivery', id: job.id },
            attemptId: job.id, operation: 'github-project-status', target: 'P:I', authorization: 'office-harness',
            payload: { project: 'P', field: 'F', item: 'I', option: 'hold' }, expectedState: { key },
            status: scenario === 'unsettled' ? 'uncertain' : 'verified', dispatchedAt: stamp(0), createdAt: stamp(0), verifiedAt: stamp(1),
            receipt: { item: 'I', option: 'hold', revision: JSON.stringify(['value', stamp(0)]) }, error: '', elapsedMs: 10 });
        const actor = { __typename: scenario === 'person' ? 'User' : 'Bot', databaseId: scenario === 'other bot' ? 1 : 113052574,
            login: 'github-project-automation' };
        const project = { id: 'P', number: store.project.githubProject!.number, owner: { login: store.project.githubProject!.owner } };
        const events = [{ id: 'a', createdAt: stamp(scenario === 'slow' ? 3 : scenario === 'late' ? 4 : 2), previousStatus: 'Ready', status: 'Block', project },
            { id: 'b', createdAt: stamp(11), previousStatus: 'Block', status: 'Ready', actor, project }];
        if (scenario === 'intervening') events.unshift({ ...events[0], id: 'other' });
        if (scenario === 'missing') events.shift();
        if (scenario === 'project') project.id = 'elsewhere';
        const value = { id: 'value', updatedAt: stamp(scenario === 'revision' ? 15 : 10), optionId: 'ready', field: { id: 'F' } };
        delivery.execute = async (_, args, options) => {
            expect(args[1]).toBe('graphql');
            expect(options?.readOnly).toBe(true);
            return JSON.stringify({ data: { node: { id: 'I', project, content: { url: issueUrl, timelineItems: { nodes: events } },
                fieldValues: { nodes: [value], pageInfo: { hasNextPage: false } } } } });
        };
        await observeHumanMoves(delivery);
        if (['saved', 'new', 'slow'].includes(scenario)) {
            expect(job.stoppedCard).toMatchObject({ phase: 'released', automationReturn: { event: 'b' } });
            expect(job.stoppedCard.humanMoved).toBeUndefined();
            await assertDraftLane(store, job, delivery.execute, true);
            value.updatedAt = stamp(12);
            await expect(assertDraftLane(store, job, delivery.execute, true)).rejects.toThrow('person');
        } else expect(job.stoppedCard).toMatchObject({ phase: 'commented', humanMoved: true });
    });
