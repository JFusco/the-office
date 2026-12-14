import { expect, it } from 'vitest';
import type { GitHubState } from '../../../../src/shared';
import { workResults } from '../../../../server/office/http/work-results';
import { feed } from '../../../../server/office/work-results/contract';
import { at as now, example, requestFor } from './work-results-fixture';

const iso = (time: number) => new Date(time).toISOString();
const proof = { repository: 'example/app', sha: '2'.repeat(40), observedAt: iso(now - 900000) };

async function project(checkProvenance: GitHubState['checkProvenance']) {
    const store = example();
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
it.each(unproven)('keeps history and reports a gap for unproven checks (%j)', async provenance => {
    const data = await project(provenance);
    expect(data.coverage).toEqual({ github: 'partial', excluded: 0, incomplete: false, limited: false, reasons: [] });
    expect(data.incidents).toMatchObject([{ members: [{ status: 'blocked' }], checks: [] }]);
});
