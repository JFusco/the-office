import { expect, it } from 'vitest';
import type { GitHubState } from '../../../../src/shared';
import { workResults } from '../../../../server/office/http/work-results';
import { feed } from '../../../../server/office/work-results/contract';
import { at as now, example, requestFor } from './work-results-fixture';

const iso = (time: number) => new Date(time).toISOString();
const proof = { repository: 'example/app', sha: '2'.repeat(40), observedAt: iso(now - 900000) };

async function project(checkProvenance: GitHubState['checkProvenance'], head?: string) {
    const store = example();
    if (head !== undefined) store.state.github!.prs[0].head = head;
    store.state.github!.checkProvenance = checkProvenance;
    const response = workResults(requestFor(), 'demo', store, now);
    expect(response.status).toBe(200);
    return feed.parse(await response.json());
}

it('uses the proven check time at the inclusive 15-minute boundary even with a newer inventory', async () => {
    const data = await project({ 2: proof });
    expect(data.coverage.github).toBe('fresh');
    expect(data.incidents[0].checks).toEqual([
        { label: 'test', sha: proof.sha, observedAt: proof.observedAt, status: 'completed', conclusion: 'success' },
    ]);
});

const unproven: GitHubState['checkProvenance'][] = [
    undefined, {}, { 3: proof }, { 2: { ...proof, repository: 'example/fork' } }, { 2: { ...proof, sha: '3'.repeat(40) } },
    ...['', 'invalid', '2026-02-30T00:00:00Z', iso(now + 1), iso(now - 1), iso(now - 900001)].map(observedAt => ({ 2: { ...proof, observedAt } })),
];

it('withholds only hosted checks when a recorded PR commit contradicts the proof', async () => {
    const original = await project({ 2: proof });
    for (const head of [proof.sha, '', 'legacy branch']) {
        expect(await project({ 2: proof }, head)).toEqual(original);
    }
    const conflict = await project({ 2: proof }, 'b'.repeat(40));
    expect(conflict.incidents).toEqual([{ ...original.incidents[0], checks: [] }]);
    expect(conflict.coverage).toEqual({ ...original.coverage, github: 'partial' });
});

it.each(unproven)('keeps history and reports a gap for unproven checks (%j)', async provenance => {
    const data = await project(provenance);
    expect(data.coverage).toEqual({ github: 'partial', excluded: 0, incomplete: false, limited: false, reasons: [] });
    expect(data.incidents).toMatchObject([{ members: [{ status: 'blocked' }], checks: [] }]);
});

const completed = { name: 'test', sha: proof.sha, status: 'completed', conclusion: 'success' };
async function inventory(checks: unknown) {
    const store = example();
    const github = store.state.github!;
    github.prs[0].checks = checks as typeof github.prs[0]['checks'];
    const response = workResults(requestFor(), 'demo', store, now);
    expect(response.status).toBe(200);
    const data = feed.parse(await response.json());
    expect(data.incidents).toMatchObject([{ members: [{ source: 'review', status: 'blocked' }] }]);
    return data;
}

it.each([undefined, null, { 0: completed, length: 1 }])('rejects a non-array inventory %j', async checks => {
    const invalid = await inventory(checks);
    const empty = await inventory([]);
    expect(invalid.incidents).toEqual(empty.incidents);
    expect(empty.incidents[0].checks).toEqual([]);
    expect(empty.coverage.github).toBe('fresh');
    expect(invalid.coverage.github).toBe('partial');
});

it.each([
    null, { ...completed, status: 'queued' }, { ...completed, status: 'pending', conclusion: 'failure' },
    { ...completed, status: 'in_progress' }, { ...completed, status: 'pending', conclusion: 'pending' },
    ...['pending', 'unknown', '', 'unsupported', null, undefined].map(conclusion => ({ ...completed, conclusion })),
])('checks compatibility before and after the eight-check cap (%j)', async invalid => {
    const eight = Array(8).fill(completed);
    for (const rows of [[invalid, ...eight], [...eight, invalid]]) {
        const data = await inventory(rows);
        expect(data.incidents[0].checks.map(row => row.conclusion)).toEqual(Array(8).fill('success'));
        expect(data.coverage).toMatchObject({ github: 'partial', limited: false });
    }
});

it('retains terminal conclusions and represents genuinely unfinished checks as pending', async () => {
    const terminal = ['success', 'failure', 'cancelled', 'neutral', 'skipped', 'timed_out', 'error'];
    const finished = await inventory(terminal.map(conclusion => ({ ...completed, conclusion })));
    expect(finished.incidents[0].checks.map(row => row.conclusion)).toEqual(terminal);
    expect(finished.coverage.github).toBe('fresh');
    const pending = ['queued', 'pending', 'in_progress'].map(status => ({ ...completed, status, conclusion: '' }));
    const unfinished = await inventory(pending);
    expect(unfinished.incidents[0].checks).toMatchObject(pending.map(({ status }) => ({ status, conclusion: 'pending' })));
    expect(unfinished.coverage.github).toBe('fresh');
});
