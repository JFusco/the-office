import { expect, test } from 'vitest';
import { retainsMetadataAdvisories } from '../../../../server/delivery/publication/attested-metadata-advisories';
import type { Finding } from '../../../../src/shared';

const finding: Finding = { id: 'applicability', status: 'open', advisory: true, summary: 'Source inference', expected: '', actual: '', attempts: 0 };
test('a new Lead result retains each required advisory with its original open and advisory disposition', () => {
    expect(retainsMetadataAdvisories([finding], ['applicability'])).toBe(true);
    expect(retainsMetadataAdvisories([], ['applicability'])).toBe(false);
    expect(retainsMetadataAdvisories([{ ...finding, advisory: false }], ['applicability'])).toBe(false);
    expect(retainsMetadataAdvisories([{ ...finding, status: 'verified' }], ['applicability'])).toBe(false);
    expect(retainsMetadataAdvisories([finding, finding], ['applicability'])).toBe(false);
    expect(retainsMetadataAdvisories([finding, { ...finding, id: 'new-blocker', advisory: false }], ['applicability'])).toBe(false);
});
