import { expect, test, vi } from 'vitest';
import type { GitHubState } from '../../../src/shared';
import { checkProvenance } from '../../../server/github/check-provenance';
import { terminalPRs } from '../../../server/github/pr-transitions';
import { observations } from '../../../server/office/work-results/checks';
import { windowFor } from '../../../server/office/work-results/window';
import { FROZEN_GOLDEN } from './support/frozen-prs';
import { H22, pr22, REPOSITORY } from './support/pull-fixtures';

const repository = REPOSITORY.toLowerCase(), observedAt = '2026-06-01T00:00:00.000Z';
const prior: GitHubState = { status: 'idle', observedAt, error: '', prs: [FROZEN_GOLDEN[0]], runs: [], issues: [] };
const proof = { repository, sha: H22, observedAt };

const unproven: GitHubState['checkProvenance'][] = [
    undefined, { 23: proof }, { 22: { ...proof, repository: 'other/project' } },
    { 22: { ...proof, sha: 'b'.repeat(40) } }, { 22: { ...proof, observedAt: '2026-06-01T00:00:00.001Z' } },
];
test.each(unproven)('retaining a row cannot establish missing or inconsistent check provenance (%j)', async checkProvenanceByPR => {
    const checks = checkProvenance(repository, { ...prior, checkProvenance: checkProvenanceByPR });
    const rows = await terminalPRs(prior.prs, new Set(), async () => pr22.rest.detail, undefined, checks);
    expect(rows).toStrictEqual(prior.prs);
    expect(checks.byPR).toEqual({});
});

const readAt = '2026-04-30T23:59:59.000Z', pollAt = '2026-05-01T00:00:00.000Z';

test('a detail-only poll cannot clear prior ambiguity without reading checks again', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    try {
        const now = Date.parse(pollAt);
        vi.setSystemTime(now);
        const open = prior.prs[0], original = { ...proof, observedAt: readAt };
        const closed = { ...open, state: 'closed', checks: [{ ...open.checks[0], conclusion: 'failure' }] };
        for (const prs of [[open, closed], [closed, open], [open]]) {
            const checks = checkProvenance(repository, { ...prior, prs, observedAt: readAt, checkProvenance: { 22: original } });
            const calls: string[] = [];
            const rows = await terminalPRs(prs, new Set(), async path => {
                calls.push(path);
                return pr22.rest.detail;
            }, undefined, checks);
            expect(calls).toEqual(['pulls/22']);
            expect(rows).toEqual([open]);
            const unique = prs.length === 1;
            expect(checks.byPR).toEqual(unique ? { 22: original } : {});
            const w = windowFor('demo', repository, now);
            const state = { ...prior, observedAt: pollAt, checkProvenance: checks.byPR };
            const retained = observations(state, rows, w)(22, H22);
            expect(retained.map(row => row.observedAt)).toEqual(unique ? open.checks.map(() => readAt) : []);
            expect(w.coverage.github).toBe(unique ? 'fresh' : 'partial');

            const fresh = await terminalPRs(prs, new Set(), async path => {
                if (path === 'pulls/22') return { ...pr22.rest.detail, state: 'closed' };
                if (path.includes('/check-runs')) return pr22.rest.checks;
                return [];
            }, undefined, checks);
            expect(checks.byPR).toEqual({ 22: { ...original, observedAt: pollAt } });
            expect(observations(state, fresh, w)(22, H22)).toMatchObject([{ sha: H22, observedAt: pollAt }]);
            expect(w.coverage.github).toBe('fresh');
        }
    } finally { vi.useRealTimers(); }
});

test.each([
    [readAt, readAt, true], [readAt, '2026-05-01T00:00:00Z', true],
    [readAt, '2026-04-31T00:00:00Z', false], [readAt, '2026-05-01', false],
    ['2026-04-31T00:00:00Z', pollAt, false], ['2026-04-30', pollAt, false],
    [readAt, '2026-05-01T00:00:00.001Z', false], [readAt, '2026-04-30T23:59:58.999Z', false],
] as const)('carries only ordered, strict UTC proof %s from inventory %s', (observedAt, inventoryAt, valid) => {
    vi.useFakeTimers({ toFake: ['Date'] });
    try {
        vi.setSystemTime(Date.parse(pollAt));
        const original = { ...proof, observedAt };
        const checks = checkProvenance(repository, { ...prior, observedAt: inventoryAt, checkProvenance: { 22: original } });
        checks.carry(22, H22);
        expect(checks.byPR).toStrictEqual(valid ? { 22: original } : {});
        vi.setSystemTime(Date.parse(pollAt) + 1000);
        const later = checkProvenance(repository, { ...prior, observedAt: pollAt, checkProvenance: checks.byPR });
        later.carry(22, H22);
        expect(later.byPR).toStrictEqual(valid ? { 22: original } : {});
        later.record(22, H22, pollAt);
        expect(later.byPR[22].observedAt).toBe(pollAt);
    } finally { vi.useRealTimers(); }
});

test('terminal checks use the returned head and the start of the follow-up reads', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    try {
        const now = Date.parse(observedAt), sha = '1'.repeat(40);
        vi.setSystemTime(now);
        const checks = checkProvenance(repository, { ...prior, checkProvenance: { 22: proof } });
        const rows = await terminalPRs(prior.prs, new Set(), async path => {
            if (path === 'pulls/22') {
                vi.setSystemTime(now + 1000);
                return { ...pr22.rest.detail, state: 'closed', head: { ...pr22.rest.detail.head, sha } };
            }
            vi.setSystemTime(now + 901001);
            return [];
        }, undefined, checks);
        expect(rows[0].state).toBe('closed');
        expect(checks.byPR).toStrictEqual({ 22: { repository, sha, observedAt: new Date(now + 1000).toISOString() } });
    } finally { vi.useRealTimers(); }
});
