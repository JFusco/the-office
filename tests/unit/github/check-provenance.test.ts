import { expect, test, vi } from 'vitest';
import type { GitHubState } from '../../../src/shared';
import { checkProvenance } from '../../../server/github/check-provenance';
import { terminalPRs } from '../../../server/github/pr-transitions';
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
