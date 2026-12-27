import { expect, test } from 'vitest';
import { runInventoryAgreement } from '../../../../server/delivery/readiness/run-inventory-agreement';

const active = { id: 11, run_attempt: 2, run_number: 5, check_suite_id: 42, created_at: '2026-10-31T00:54:51Z', status: 'in_progress', conclusion: null };
const done = { ...active, status: 'completed', conclusion: 'success' };

test('stable results agree and forward progress allows a fresh read within provider clock skew', () => {
    expect(runInventoryAgreement(active, active)).toBe('same');
    expect(runInventoryAgreement(done, done)).toBe('same');
    expect(runInventoryAgreement({ ...active, status: 'queued' }, active)).toBe('moving');
    expect(runInventoryAgreement(active, { ...done, created_at: '2026-10-31T00:54:52Z' })).toBe('moving');
    expect(runInventoryAgreement(active, { ...done, conclusion: 'failure' })).toBe('moving');
});

test.each([{ id: 12 }, { run_attempt: 3 }, { run_number: 6 }, { check_suite_id: 43 }, { created_at: '2026-10-31T00:54:54Z' }])(
    'completion cannot excuse changed evidence %o', change => {
        expect(runInventoryAgreement(active, { ...done, ...change })).toBe('conflict');
    });

test.each([
    { ...active, status: undefined },
    { ...active, status: 'unknown' },
    { ...active, conclusion: undefined },
    { ...active, conclusion: 'success' },
    { ...done, conclusion: undefined },
    { ...done, conclusion: null },
    { ...done, conclusion: 'unknown' },
])('matching malformed states stop verification (%#)', run => {
    expect(runInventoryAgreement(run, { ...run })).toBe('conflict');
});

test.each([
    [done, active], [active, { ...active, status: 'queued' }], [done, { ...done, conclusion: 'failure' }],
    [{ ...active, status: undefined }, done], [{ ...active, status: 'unknown' }, done],
    [{ ...active, conclusion: 'success' }, done], [{ ...active, conclusion: undefined }, done],
    [active, { ...done, status: undefined }], [active, { ...done, status: 'unknown' }],
    [active, { ...done, conclusion: null }], [active, { ...done, conclusion: 'unknown' }],
    [{ ...active, status: 'queued' }, { ...active, conclusion: 'failure' }],
])('backward, contradictory or malformed reads stop verification (%#)', (before, after) => {
    expect(runInventoryAgreement(before, after)).toBe('conflict');
});
