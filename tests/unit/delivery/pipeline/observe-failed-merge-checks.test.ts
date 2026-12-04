import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, expect, test, vi } from 'vitest';
import * as humanMoves from '../../../../server/delivery/stopped-card/observe-human-move';
import { TicketDetail } from '../../../../src/work/TicketDetail';
import { cleanupFakes } from '../support/fake-github';
import { failedCheckFixture, head } from '../readiness/failed-check-fixture';

afterEach(cleanupFakes);
afterEach(() => vi.restoreAllMocks());

function render(f: ReturnType<typeof failedCheckFixture>) {
    return renderToStaticMarkup(createElement(TicketDetail, { ticket: f.store.state.tickets[0],
        job: f.job, snapshot: { ...f.store.state, project: f.store.project }, act: vi.fn(), onOpen: vi.fn() }));
}

test('the ordinary poll blocks GH-91, renders the exact job and separate PR links, and reuses the parsed evidence', async () => {
    const f = failedCheckFixture(), run = vi.spyOn(f.engine.agents, 'run');
    await f.delivery.observe();
    expect(f.job).toMatchObject({ stage: 'merge', status: 'blocked' });
    expect(render(f)).toContain(`href="${f.quality.check.details_url}"`);
    expect(render(f)).toContain(`href="${f.pr.html_url}"`);
    expect(render(f)).toContain('ui-design-brain@1.18.10');
    expect(f.calls.filter(path => f.supplemental.includes(path))).toEqual(f.supplemental);
    await f.delivery.observe();
    expect(f.calls.filter(path => f.supplemental.includes(path))).toEqual([...f.supplemental, ...f.supplemental.slice(0, 2)]);
    expect(f.job.ciRepairs).toBeUndefined();
    expect(run).not.toHaveBeenCalled();
    expect(f.state.mutations).toEqual([]);
});

test.each(['job fetch', 'contents fetch', 'bad JSON', 'bad YAML', 'stale attempt', 'foreign URL', 'incomplete selection'])(
    '%s retains the block and still observes the following job and post-loop work', async kind => {
        const f = failedCheckFixture(), post = vi.spyOn(humanMoves, 'observeHumanMoves');
        const prior: typeof f.job = { ...f.job, id: 'stopped-card-job', key: 'GH-98', status: 'blocked', stage: 'implement',
            pr: 0, prUrl: '', existingPR: false, worktree: '', steps: [], stoppedCard: {
                id: 'card-move', stop: 'fixture-stop', stage: 'implement', reason: 'Saved fixture block',
                repository: f.store.project.repository, phase: 'commented',
                route: { project: 'project', item: 'issue-card', field: 'status', source: 'progress', block: 'block' },
            } };
        f.delivery.jobs.push(prior);
        const fail = () => { throw Error('private provider transport detail'); };
        if (kind === 'job fetch') {
            await f.delivery.observe();
            expect(render(f)).toContain('Failed Quality job');
            f.second.detail = 'Waiting for the next observation';
            f.routes.set(f.supplemental[0], fail);
        }
        if (kind === 'contents fetch') f.routes.set(f.contents('package.json'), fail);
        if (kind === 'bad JSON') f.routes.set(f.contents('package.json'), '{');
        if (kind === 'bad YAML') f.routes.set(f.contents('pnpm-workspace.yaml'), 'broken: [');
        if (kind === 'stale attempt') f.quality.run.run_attempt = 2;
        if (kind === 'foreign URL') f.quality.check.details_url = f.quality.check.details_url.replace('github.com', 'foreign.invalid');
        if (kind === 'incomplete selection') (f.routes.get(`commits/${head}/check-runs?per_page=100`) as { total_count: number }).total_count++;
        f.calls.length = 0;
        await f.delivery.observe();
        expect(f.job.status).toBe('blocked');
        expect(f.job.detail).toContain(kind === 'incomplete selection' ? 'Complete bounded check-run coverage required' : 'quality, commitlint');
        expect(f.job.detail).not.toContain('ui-design-brain');
        expect(f.job.detail).not.toContain('private provider transport');
        expect(f.second.detail).toContain('Joe must approve merging PR #92');
        expect(post).toHaveBeenCalledTimes(kind === 'job fetch' ? 2 : 1);
        expect(prior.stoppedCard?.humanMoved).toBe(true);
        if (['contents fetch', 'bad JSON', 'bad YAML'].includes(kind)) expect(render(f)).toContain('Failed Quality job');
        else expect(render(f)).not.toContain('Failed Quality job');
        if (['foreign URL', 'incomplete selection'].includes(kind)) expect(f.calls.filter(path => f.supplemental.includes(path))).toEqual([]);
        expect(f.state.mutations).toEqual([]);
    },
);

test('an asynchronous diagnostic does not overwrite a changed job disposition or adoption', async () => {
    const f = failedCheckFixture();
    f.routes.set(f.supplemental[0], () => {
        f.job.status = 'cancelled';
        f.job.detail = 'Cancelled during the read';
        f.adoption.detail = 'Adoption was changed';
        return f.quality.native;
    });
    await f.delivery.observe();
    expect(f.job).toMatchObject({ status: 'cancelled', detail: 'Cancelled during the read' });
    expect(f.job.failedCheckDiagnosis).toBeUndefined();
});
