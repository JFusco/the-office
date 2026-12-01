import { expect, test } from 'vitest';
import { finding } from '../../fixtures/cms-vendor';
import { vendorIssueDraft, vendorIssueEvidence } from '../../../server/maintenance/vendor-finding';

test('issue wording can change between reviews while distinct passages and profiles remain separate', () => {
    const draft = vendorIssueDraft(finding);
    expect(vendorIssueDraft({ ...finding, title: 'New wording', change: 'Updated plan' }).marker).toBe(draft.marker);
    for (const change of [{ passage: 'Another change' }, { profile: 'other.json' }])
        expect(vendorIssueDraft({ ...finding, ...change }).marker).not.toBe(draft.marker);
    for (const text of [finding.passage, finding.locator, finding.profile, finding.sourceUrl, finding.change, finding.lockDecision, ...finding.checks])
        expect(draft.body).toContain(text);
});

test('unmarked issues need the complete passage, checks and source-lock decision', () => {
    const draft = vendorIssueDraft(finding);
    const body = draft.body.replace(draft.marker, '');
    const evidence = (text: string) => vendorIssueEvidence(text, finding, draft.marker);
    expect(evidence(body)).toEqual({ candidate: true, exact: true });
    expect(evidence(body.replace('> ' + finding.passage, '> ' + finding.passage + ' Also colors.'))).toEqual({ candidate: false, exact: false });
    for (const value of [...finding.checks, finding.lockDecision]) {
        expect(evidence(body.replace(value, value + ' with another requirement'))).toEqual({ candidate: true, exact: false });
    }
});
