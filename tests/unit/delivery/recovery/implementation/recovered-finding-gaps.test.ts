import { expect, test } from 'vitest';
import type { StageResult, TicketJob } from '../../../../../src/shared';
import { recoveredFindingGaps, recoveredFindingsError } from '../../../../../server/delivery/recovery/implementation/recovered-finding-gaps';

const finding = (id: string, status: StageResult['findings'][number]['status']) =>
    ({ id, summary: id, expected: 'resolved on the candidate head', actual: 'evidence', status, attempts: 0, advisory: false });
const result = (findings: StageResult['findings']) => ({ outcome: 'passed', commit: 'a'.repeat(40), findings } as unknown as StageResult);
const recovered = (findingIds: string[]) => ({ implementationRecovery: { kind: 'candidate', workId: 'original', at: '' },
    candidateRecovery: { head: 'a'.repeat(40), findingIds, summary: '' } } as unknown as TicketJob);

test('every retained ID must appear in the result; a dropped ID is reported as missing', () => {
    const job = recovered(['full-suite-hosted', 'retired-learning-batch']);
    expect(recoveredFindingGaps(job, 'review', result([finding('retired-learning-batch', 'fixed')])))
        .toEqual({ missing: ['full-suite-hosted'], unresolved: [] });
});

test('review leaves no retained ID open; an open ID is reported as unresolved', () => {
    const job = recovered(['full-suite-hosted']);
    expect(recoveredFindingGaps(job, 'review', result([finding('full-suite-hosted', 'open')]))).toEqual({ missing: [], unresolved: ['full-suite-hosted'] });
    expect(recoveredFindingGaps(job, 'review', result([finding('full-suite-hosted', 'fixed')]))).toEqual({ missing: [], unresolved: [] });
});

test('validation marks each retained ID verified against the candidate head', () => {
    const job = recovered(['full-suite-hosted']);
    expect(recoveredFindingGaps(job, 'validate', result([finding('full-suite-hosted', 'fixed')]))).toEqual({ missing: [], unresolved: ['full-suite-hosted'] });
    expect(recoveredFindingGaps(job, 'validate', result([finding('full-suite-hosted', 'verified')]))).toEqual({ missing: [], unresolved: [] });
});

test('only a recovered candidate in review or validation carries retained IDs', () => {
    const job = recovered(['full-suite-hosted']);
    expect(recoveredFindingGaps(job, 'implement', result([]))).toEqual({ missing: [], unresolved: [] });
    expect(recoveredFindingGaps({ ...job, implementationRecovery: undefined } as TicketJob, 'review', result([]))).toEqual({ missing: [], unresolved: [] });
});

test('the acceptance stop names each missing and unresolved ID', () => {
    expect(recoveredFindingsError({ missing: ['a'], unresolved: ['b', 'c'] }))
        .toBe('Recovered implementation findings require explicit independent disposition (missing a; unresolved b, c)');
    expect(recoveredFindingsError({ missing: [], unresolved: [] })).toBe('Recovered implementation findings require explicit independent disposition');
});

test.each([['review', 'open'], ['validate', 'fixed']] as const)('%s reports both a missing ID and a %s disposition', (stage, status) => {
    const job = recovered(['a', 'b']);
    const fallback = 'Original refusal';
    expect(recoveredFindingsError(recoveredFindingGaps(job, stage, result([finding('b', status)])), fallback))
        .toBe('Recovered implementation findings require explicit independent disposition (missing a; unresolved b)');
    expect(recoveredFindingsError(recoveredFindingGaps(job, stage, result([finding('a', 'verified'), finding('b', 'verified')])), fallback))
        .toBe(fallback);
});
