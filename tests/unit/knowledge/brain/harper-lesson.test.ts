import { expect, test } from 'vitest';
import { harperProfile } from '../../../../server/knowledge/brain/harper-lesson';

const filtered = {
    practice: 'compare selected tests with expected tests', why: 'avoid missing regression cases',
    when: 'A filter narrows the list of tests.', check: 'Compare selected tests with the complete list.',
};
test('the tooling contract is canonical and omits all evidence and local wording', () => {
    const profile = harperProfile('Filter excluded tests under the sample package.');
    const value = profile?.lesson({ ...filtered, when: 'Filter excludes the private sample.', check: 'Inspect tests in a local workspace.' });
    expect(JSON.stringify(value)).toBe('{"version":1,"producer":"harper","domain":"tooling","evidence":"delivery-check","when":"filtered-tests","practice":"compare selected tests with expected tests","why":"avoid missing regression cases","check":"compare-inventory","limits":"proposed-only"}');
    expect(profile?.instruction).not.toContain('sample package');
    for (const patch of [
        { practice: filtered.practice + ' for a customer' },
        { why: 'avoid duplicate writes' },
        { check: 'Check paginated records.' },
        { when: 'A dialog closes.' },
    ]) expect(profile?.lesson({ ...filtered, ...patch })).toBeUndefined();
});

test('mixed evidence or a lone keyword cannot select a profile', () => {
    for (const text of ['Checked tests.', 'Focused on a small change.', 'Validated pagination.',
        'Filtered tests covered a dialog losing focus.']) expect(harperProfile(text)).toBeUndefined();
});

test.each([
    ['Pagination returns records across pages.', 'compare collected records with expected records',
        'avoid missing records', 'pagination', 'page-boundaries', 'tooling'],
    ['Interrupted writes require readback.', 'reconcile interrupted writes against stored receipts',
        'avoid duplicate writes', 'uncertain-write', 'reconcile-state', 'tooling'],
    ['Check focus when the dialog closes.', 'return focus to a logical fallback',
        'preserve keyboard navigation', 'dialog-close', 'keyboard-navigation', 'accessibility'],
])('the exact proposed practice stays with its evidence class for %s', (text, practice, why, when, check, domain) => {
    expect(harperProfile(text)?.lesson({ practice, why, when: text, check: text })).toEqual({
        version: 1, producer: 'harper', domain, evidence: 'delivery-check', when, practice, why, check, limits: 'proposed-only',
    });
});
