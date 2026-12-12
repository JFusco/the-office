import { Engine } from '../../../server/scheduling/engine';
import { Coordinator } from '../../../server/scheduling/coordination';
import { Conversations } from '../../../server/conversations/conversations';
import { expect, test } from 'vitest';
import { projectStore } from '../incidents/incident-fixture';
import { apiRoute } from '../../../server/office/http/api-routes';
import { officeDiagnostics } from '../../../server/scheduling/office-diagnostics';
import { enqueueRequest } from '../../../server/scheduling/requests';
import { Offices } from '../../../server/scheduling/offices';
import { SessionBridge } from '../../../server/workers/session-bridge';
import { initializeLanes } from '../../fixtures/scheduler';

test('on demand a stop is both waiting and in the outbox, an unmatched write stays visible, and a legacy read proves nothing', async () => {
    const store = projectStore(), project = store.project.id;
    try {
        const offices = Object.create(Offices.prototype) as Offices;
        initializeLanes(offices);
        const engine = new Engine(store, undefined, undefined, undefined, undefined, async () => { throw new Error('Unexpected command'); });
        offices.entries = new Map([[project, { store, engine, coordinator: new Coordinator(store, engine, engine.execute),
            conversations: new Conversations(store, engine, store.dataRoot) }]]);
        offices.sessions = new SessionBridge(() => [store]);
        const request = enqueueRequest(store, 'refresh');
        request.status = 'completed';
        store.state.coordination!.jobs = [{ id: 'job', key: 'GH-173', status: 'blocked', stage: 'lead-pr', requestedAt: '2026-11-19T19:00:00Z',
            detail: 'Error: Worktree is missing', head: 'abc1234', stop: { kind: 'unclassified', at: '2026-11-19T19:46:40.000Z' },
            steps: [], pr: 176, prUrl: 'https://example.test/pr/176', retry: { attempts: 3, nextAt: '', history: [], exhausted: true } }] as any;
        const review = { id: 'queued-review', key: 'GH-174', status: 'queued' as const, summary: '', url: '',
            queuedAt: store.clock.now().toISOString(), startedAt: '', endedAt: '', detail: '', owner: '' };
        store.state.coordination!.listener.reviews.push(review,
            { ...review, id: 'stopped-review', key: 'GH-175', status: 'blocked', detail: 'Review stopped' });
        const insert = store.db.prepare('INSERT INTO effects VALUES(?,?,?,?)');
        for (const id of ['job', 'orphan']) insert.run(id, project + ':delivery:' + id, 'uncertain', '{"payload":"private"}');
        const before = JSON.stringify(store.state);
        const url = new URL('http://localhost/api/office?diagnostics=1');
        const context = { offices, project, store } as Parameters<typeof apiRoute>[2];
        const response = await apiRoute(new Request(url), url, context);
        const { diagnostics } = await response!.json() as { diagnostics: ReturnType<typeof officeDiagnostics> };
        expect(diagnostics.waits).toContainEqual({ kind: 'delivery', id: 'job', projectId: project });
        expect(diagnostics.outbox.some(item => item.id === 'ticket-job:job')).toBe(true);
        expect(diagnostics.reads[0]).toMatchObject({ request: request.id, status: 'completed', outcome: 'unknown' });
        expect(diagnostics.unresolvedWrites.map(item => [item.id, item.matchesActiveWorkKey])).toEqual([['job', true], ['orphan', false]]);
        expect(diagnostics.work.find(item => item.work.id === 'queued-review')).toMatchObject({ state: 'runnable', cause: null });
        expect(diagnostics.work.find(item => item.work.id === 'stopped-review')).toMatchObject({ state: 'blocked', cause: 'review' });
        expect(JSON.stringify(diagnostics)).not.toContain('private');
        expect(JSON.stringify(store.state)).toBe(before);
        expect((await apiRoute(new Request(url, { method: 'POST' }), url, context))?.status).toBe(405);
        store.state.paused = true;
        const paused = JSON.stringify(store.state);
        expect(officeDiagnostics(offices, project).work.find(item => item.work.id === 'queued-review'))
            .toMatchObject({ state: 'blocked', cause: 'paused', evidence: 'Project is paused' });
        expect(JSON.stringify(store.state)).toBe(paused);
    } finally { store.close(); }
});
