import { expect, test } from 'vitest';
import { finding } from '../../fixtures/cms-vendor';
import { vendorIssueDraft } from '../../../server/maintenance/vendor-finding';

test('issue wording can change between reviews while distinct passages and profiles remain separate', () => {
    const draft = vendorIssueDraft(finding);
    expect(vendorIssueDraft({ ...finding, title: 'New wording', change: 'Updated plan' }).marker).toBe(draft.marker);
    for (const change of [{ passage: 'Another change' }, { profile: 'other.json' }])
        expect(vendorIssueDraft({ ...finding, ...change }).marker).not.toBe(draft.marker);
    for (const text of [finding.passage, finding.locator, finding.profile, finding.sourceUrl, finding.change, finding.lockDecision, ...finding.checks])
        expect(draft.body).toContain(text);
});
