import { expect, test } from 'vitest';
import { uncertainEvidenceNotice } from '../../../server/leadership/uncertain-evidence-notice';

test('certain or absent receipts add nothing', () => {
    expect(uncertainEvidenceNotice([])).toBe('');
    expect(uncertainEvidenceNotice([{ verified: true, uncertain: false }])).toBe('');
});

test('uncertain and unverified receipts are counted in one sentence', () => {
    expect(uncertainEvidenceNotice([{ verified: true, uncertain: true }, { verified: false, uncertain: false }, { verified: false, uncertain: true }, { verified: true, uncertain: false }]))
        .toBe('Morgan marked 3 of the 4 observations behind this report as uncertain or unverified. ');
});
