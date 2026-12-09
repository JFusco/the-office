import { PMQueue } from '../../../../src/work/PMQueue';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, expect, test, vi } from 'vitest';
import * as humanMoves from '../../../../server/delivery/stopped-card/observe-human-move';
import { QuotaHeld } from '../../../../server/github/quota-hold';
import { TicketDetail } from '../../../../src/work/TicketDetail';
import { TicketTimeline } from '../../../../src/work/timeline/TicketTimeline';
import { cleanupFakes } from '../support/fake-github';
import { failedCheckFixture, head, workflow } from '../readiness/failed-check-fixture';

afterEach(cleanupFakes);
afterEach(() => vi.restoreAllMocks());

/** The ticket drawer as a person sees it: the timeline states the cause, the delivery section adds the rest. */
function render(f: ReturnType<typeof failedCheckFixture>) {
    const snapshot = { ...f.store.state, project: f.store.project }, ticket = f.store.state.tickets[0];
    return renderToStaticMarkup(createElement(TicketTimeline, { ticket, job: f.job, snapshot, reduced: true })) +
        renderToStaticMarkup(createElement(TicketDetail, { ticket, job: f.job, snapshot, act: vi.fn(), onOpen: vi.fn() }));
}

test('the ordinary poll blocks GH-91, renders the exact job and separate PR links, and reuses the parsed evidence', async () => {
    const f = failedCheckFixture(), run = vi.spyOn(f.engine.agents, 'run');
    await f.delivery.observe();
    expect(f.job).toMatchObject({ stage: 'merge', status: 'blocked' });
    expect(render(f)).toContain(`href="${f.quality.check.details_url}"`);
    expect(render(f)).toContain(`href="${f.pr.html_url}"`);
    expect(render(f)).toContain('ui-design-brain@1.18.10');
    expect(f.job.failedCheckDiagnosis?.packageAge?.eligibleAt).toBe('2026-12-04T20:45:31.000Z');
    expect(f.calls.filter(path => f.supplemental.includes(path))).toEqual(f.supplemental);
    await f.delivery.observe();
    expect(f.calls.filter(path => f.supplemental.includes(path))).toEqual([...f.supplemental, ...f.supplemental.slice(0, 2)]);
    expect(f.job.failedCheckDiagnosis?.packageAge?.eligibleAt).toBe('2026-12-04T20:45:31.000Z');
    expect(f.job.ciRepairs).toBeUndefined();
    expect(run).not.toHaveBeenCalled();
    expect(f.state.mutations).toEqual([]);
});

test('the queue and ticket show the publication and deadline from a historical diagnosis', async () => {
    const f = failedCheckFixture();
    await f.delivery.observe();
    const prefix = 'Current-head checks failed: ' + 'long check name, '.repeat(20);
    f.job.detail = prefix + ' Quality dependency installation failed because pnpm’s minimum release age rule rejected ui-design-brain@1.18.10, published at 2026-12-03T20:45:31.000Z. The package first meets the observed age rule at 2026-12-04T20:45:31.000Z.';
    const project = f.store.project;
    const snapshot = { ...f.store.state, project, teamQueue: [{ project: project.id, projectName: project.name, repository: project.repository, job: f.job }] };
    const queue = () => renderToStaticMarkup(createElement(PMQueue, { snapshot, onOpen: vi.fn() }));
    for (const markup of [queue(), render(f)]) {
        expect(markup).toContain('Dec 4, 2026 at 3:45:31 PM EST');
        expect(markup).toContain('Dec 3, 2026 at 3:45:31 PM EST');
    }
    f.job.failedCheckDiagnosis!.visible = false;
    expect(queue()).not.toContain('ui-design-brain@1.18.10');
});

test('an adopted Dependabot PR without a bot field blocks on its failed current-head checks', async () => {
    const f = failedCheckFixture(undefined, 'dependabot'), run = vi.spyOn(f.engine.agents, 'run');
    expect(f.adoption).not.toHaveProperty('bot');
    await f.delivery.observe();
    expect(f.job).toMatchObject({ stage: 'merge', status: 'blocked', detail: expect.stringMatching(/^Current-head checks failed: /) });
    expect(f.calls.filter(path => f.supplemental.includes(path))).toEqual(f.supplemental);
    expect(f.job.ciRepairs).toBeUndefined();
    expect(run).not.toHaveBeenCalled();
    expect(f.state.mutations).toEqual([]);
});

test.each(['job fetch', 'contents fetch', 'bad JSON', 'bad YAML', 'skipped Corepack', 'changed checkout', 'unknown setup step',
    'workspace cache restore', 'install shell', 'workflow default shell', 'job default shell', 'stale attempt', 'foreign URL', 'incomplete selection'])(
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
        if (kind === 'skipped Corepack') f.routes.set(f.contents(f.quality.run.path), workflow.replace('        run: corepack', '        if: false\n        run: corepack'));
        if (kind === 'changed checkout') f.routes.set(f.contents(f.quality.run.path), workflow.replace('      - name: Enable pnpm via Corepack', '      - run: git switch main\n      - name: Enable pnpm via Corepack'));
        if (kind === 'unknown setup step') f.quality.native.steps[0].name = 'Unlisted setup';
        if (kind === 'workspace cache restore') f.routes.set(f.contents(f.quality.run.path),
            workflow.replace('${{ steps.pnpm-cache.outputs.STORE_PATH }}', 'pnpm-workspace.yaml'));
        const customShell = 'env npm_config_minimum_release_age=1440.001 bash {0}';
        if (kind === 'install shell') f.routes.set(f.contents(f.quality.run.path),
            workflow.replace('        run: pnpm install', `        shell: ${customShell}\n        run: pnpm install`));
        if (kind === 'workflow default shell') f.routes.set(f.contents(f.quality.run.path),
            workflow.replace('jobs:', `defaults:\n  run:\n    shell: ${customShell}\n\njobs:`));
        if (kind === 'job default shell') f.routes.set(f.contents(f.quality.run.path),
            workflow.replace('    runs-on:', `    defaults:\n      run:\n        shell: ${customShell}\n    runs-on:`));
        if (kind === 'stale attempt') f.quality.run.run_attempt = 2;
        if (kind === 'foreign URL') f.quality.check.details_url = f.quality.check.details_url.replace('github.com', 'foreign.invalid');
        if (kind === 'incomplete selection') (f.routes.get(`commits/${head}/check-runs?per_page=100`) as { total_count: number }).total_count++;
        f.calls.length = 0;
        await f.delivery.observe();
        expect(f.job.status).toBe('blocked');
        expect(f.job.detail).toContain(kind === 'incomplete selection' ? 'Complete bounded check-run coverage required' : 'quality, commitlint');
        expect(f.job.detail).not.toContain('private provider transport');
        expect(f.second.detail).toContain('Joe must approve merging PR #92');
        expect(post).toHaveBeenCalledTimes(kind === 'job fetch' ? 2 : 1);
        expect(prior.stoppedCard?.humanMoved).toBe(true);
        const markup = render(f);
        if (['contents fetch', 'bad JSON', 'bad YAML', 'skipped Corepack', 'changed checkout', 'unknown setup step',
            'workspace cache restore', 'install shell', 'workflow default shell', 'job default shell'].includes(kind)) {
            expect(f.job.detail).toContain('ui-design-brain@1.18.10');
            expect(f.job.detail).toContain('Dec 3, 2026 at 3:45:31 PM EST');
            expect(f.job.detail).toContain('Dec 2, 2026 at 3:49:55.922 PM EST');
            expect(f.job.detail).not.toContain('Dec 4, 2026 at 3:45:31 PM EST');
            expect(f.job.failedCheckDiagnosis?.packageAge).toEqual({ packageVersion: 'ui-design-brain@1.18.10',
                publishedAt: '2026-12-03T20:45:31.000Z', cutoffAt: '2026-12-02T20:49:55.922Z' });
            expect(markup).toContain('Failed Quality job');
            expect(markup).toContain(`href="${f.quality.check.details_url}"`);
        } else {
            expect(f.job.detail).not.toContain('ui-design-brain');
            expect(markup).not.toContain('Failed Quality job');
        }
        if (['foreign URL', 'incomplete selection'].includes(kind)) expect(f.calls.filter(path => f.supplemental.includes(path))).toEqual([]);
        expect(f.state.mutations).toEqual([]);
    },
);

test('an invalid status row leaves failure unclassified and the ordinary poll continues', async () => {
    const f = failedCheckFixture(), post = vi.spyOn(humanMoves, 'observeHumanMoves');
    f.routes.set(`commits/${head}/status`, { sha: head, state: 'failure', total_count: 1, statuses: [null] });
    await f.delivery.observe();
    expect(f.job).toMatchObject({ stage: 'merge', status: 'blocked',
        detail: 'PR observation unavailable: Error: Complete current-head commit statuses required' });
    expect(f.job.failedCheckDiagnosis).toBeUndefined();
    expect(f.calls.filter(path => f.supplemental.includes(path))).toEqual([]);
    expect(f.second.detail).toContain('Joe must approve merging PR #92');
    expect(post).toHaveBeenCalledOnce();
});

test.each(['changed Corepack conclusion', 'missing historical proof'])('%s removes cached eligibility with only metadata reads', async change => {
    const f = failedCheckFixture();
    await f.delivery.observe();
    expect(f.job.failedCheckDiagnosis?.packageAge?.eligibleAt).toBe('2026-12-04T20:45:31.000Z');
    f.calls.length = 0;
    if (change === 'changed Corepack conclusion')
        f.quality.native.steps.find(step => step.name === 'Enable pnpm via Corepack')!.conclusion = 'skipped';
    else delete f.job.failedCheckDiagnosis!.pnpmPreInstallSha256;
    await f.delivery.observe();
    expect(f.calls.filter(path => f.supplemental.includes(path))).toEqual(f.supplemental.slice(0, 2));
    expect(f.job.failedCheckDiagnosis?.packageAge).toEqual({ packageVersion: 'ui-design-brain@1.18.10',
        publishedAt: '2026-12-03T20:45:31.000Z', cutoffAt: '2026-12-02T20:49:55.922Z' });
    const markup = render(f);
    expect(markup).toContain(`href="${f.quality.check.details_url}"`);
    expect(markup).toContain('ui-design-brain@1.18.10');
    expect(markup).toContain('Dec 3, 2026 at 3:45:31 PM EST');
    expect(markup).toContain('Dec 2, 2026 at 3:49:55.922 PM EST');
    expect(markup).not.toContain('Dec 4, 2026 at 3:45:31 PM EST');
});

test('a contents quota hold leaves the diagnosis unwritten and the ordinary poll continues', async () => {
    const f = failedCheckFixture(), post = vi.spyOn(humanMoves, 'observeHumanMoves');
    const held = new QuotaHeld({ until: '2026-12-03T21:00:00Z' });
    f.routes.set(f.contents('package.json'), () => { throw held; });
    await f.delivery.observe();
    expect(f.job).toMatchObject({ status: 'blocked', detail: 'Current-head checks failed: quality, commitlint.' });
    expect(f.job.failedCheckDiagnosis).toBeUndefined();
    expect(f.calls.filter(path => f.supplemental.includes(path))).toEqual(f.supplemental.slice(0, 4));
    expect(f.second.detail).toContain('Joe must approve merging PR #92');
    expect(post).toHaveBeenCalledOnce();
});

test.each(['head', 'adoption', 'adoption alone'])('a change to the %s during ordinary selection discards the stale result', async change => {
    const f = failedCheckFixture(), post = vi.spyOn(humanMoves, 'observeHumanMoves');
    const inventoryPath = [...f.routes.keys()].find(path => path.startsWith('actions/workflows/'))!;
    const inventory = f.routes.get(inventoryPath), originalDetail = f.job.detail;
    f.routes.set(inventoryPath, () => {
        if (change === 'head') f.job.head = 'f'.repeat(40);
        else f.store.state.coordination!.adoptions = [{ ...f.adoption, id: 'replacement-adoption' }];
        if (change !== 'adoption alone') f.job.detail = 'Newer observation';
        return inventory;
    });
    await f.delivery.observe();
    expect(f.job).toMatchObject({ status: 'watching', detail: change === 'adoption alone' ? originalDetail : 'Newer observation',
        head: change === 'head' ? 'f'.repeat(40) : head });
    expect(f.job.failedCheckDiagnosis).toBeUndefined();
    expect(f.calls.filter(path => f.supplemental.includes(path))).toEqual([]);
    expect(f.second.detail).toContain('Joe must approve merging PR #92');
    expect(post).toHaveBeenCalledOnce();
});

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

test.each(['cancelled', 'cancelled with replacement detail', 'advanced head'])('the ticket hides a prior diagnosis when %s during revalidation', async change => {
    const f = failedCheckFixture();
    await f.delivery.observe();
    expect(render(f)).toContain('ui-design-brain@1.18.10');
    expect(render(f)).toContain('Failed Quality job');
    f.routes.set(f.supplemental[1], () => {
        if (change === 'advanced head') f.job.head = 'f'.repeat(40);
        else f.job.status = 'cancelled';
        if (change === 'cancelled with replacement detail') f.job.detail = 'Cancelled during the read';
        return f.quality.run;
    });
    await f.delivery.observe();
    const markup = render(f);
    expect(markup).toContain(change === 'cancelled with replacement detail' ? 'Cancelled during the read' : 'Current-head checks failed: quality, commitlint.');
    expect(markup).not.toMatch(/ui-design-brain@1\.18\.10|2026-12-0[234]T20:|Failed Quality job/);
});

test.each(['prior diagnosis', 'newer detail', 'newer diagnosis'])('adoption withdrawal during a metadata failure handles %s', async change => {
    const f = failedCheckFixture(), post = vi.spyOn(humanMoves, 'observeHumanMoves');
    await f.delivery.observe();
    const prior = f.job.failedCheckDiagnosis!;
    expect(render(f)).toContain('Failed Quality job');
    expect(render(f)).toContain('ui-design-brain@1.18.10');
    f.second.detail = 'Waiting for the next observation';
    const newer = { ...prior, checkId: prior.checkId + 1, attempt: 2, packageAge: undefined };
    f.routes.set(f.supplemental[0], () => {
        f.store.state.coordination!.adoptions![0].status = 'withdrawn';
        if (change !== 'prior diagnosis') f.job.detail = 'Newer delivery detail';
        if (change === 'newer diagnosis') f.job.failedCheckDiagnosis = newer;
        throw new Error('unavailable job metadata');
    });
    await f.delivery.observe();
    const markup = render(f);
    expect(f.job).toMatchObject({ status: 'blocked', head });
    expect(markup).toContain(change === 'prior diagnosis' ? 'Current-head checks failed: quality, commitlint.' : 'Newer delivery detail');
    expect(markup).not.toContain(prior.packageAge!.packageVersion);
    expect(markup).not.toContain(f.quality.check.details_url);
    if (change === 'newer diagnosis') expect(f.job.failedCheckDiagnosis).toBe(newer);
    else expect(f.job.failedCheckDiagnosis).toEqual({ ...prior, visible: false });
    expect(f.second.detail).toContain('Joe must approve merging PR #92');
    expect(post).toHaveBeenCalledTimes(2);
});

test.each(['before poll', 'during selection', 'during selection with newer detail', 'during selection with newer diagnosis'])(
    'withdrawal %s removes only the stale diagnosis and its detail', async timing => {
        const f = failedCheckFixture();
        await f.delivery.observe();
        const prior = f.job.failedCheckDiagnosis!;
        expect(render(f)).toContain(`href="${f.quality.check.details_url}"`);
        expect(f.job.detail).toContain(prior.packageAge!.packageVersion);
        const newer = { ...prior, checkId: prior.checkId + 1, attempt: 2, packageAge: undefined };
        if (timing === 'before poll') f.store.state.coordination!.adoptions![0].status = 'withdrawn';
        else {
            const path = [...f.routes.keys()].find(path => path.startsWith('actions/workflows/'))!;
            const inventory = f.routes.get(path);
            f.routes.set(path, () => {
                f.store.state.coordination!.adoptions![0].status = 'withdrawn';
                if (timing.includes('newer')) f.job.detail = 'Newer delivery detail';
                if (timing.endsWith('newer diagnosis')) f.job.failedCheckDiagnosis = newer;
                return inventory;
            });
        }
        f.calls.length = 0;
        await f.delivery.observe();
        expect(f.job.status).toBe('blocked');
        expect(f.job.detail).toBe(timing.includes('newer') ? 'Newer delivery detail' : 'Current-head checks failed: quality, commitlint.');
        const markup = render(f);
        expect(markup).not.toContain(prior.packageAge!.packageVersion);
        expect(markup).not.toContain(f.quality.check.details_url);
        if (timing.endsWith('newer diagnosis')) {
            expect(f.job.failedCheckDiagnosis).toBe(newer);
            expect(markup).toContain(`/job/${newer.checkId}"`);
        } else {
            expect(f.job.failedCheckDiagnosis).toEqual({ ...prior, visible: false });
            expect(markup).not.toContain('Failed Quality job');
        }
        expect(f.calls.filter(path => f.supplemental.includes(path))).toEqual([]);
    },
);
