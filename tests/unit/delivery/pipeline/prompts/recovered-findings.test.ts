import { expect, test } from 'vitest';
import { recoveredFindingsGuidance } from '../../../../../server/delivery/pipeline/prompts/recovered-findings';

test('recovered findings guidance names every retained ID and asks for evidence on the candidate commit', () => {
    const text = recoveredFindingsGuidance(['full-suite-hosted', 'retired-learning-batch']);
    expect(text).toMatch(/^RECOVERED FINDINGS: /);
    expect(text).toContain('["full-suite-hosted","retired-learning-batch"]');
    expect(text).toContain('Base each disposition on evidence from the exact candidate commit');
    expect(text).toContain('Review must return status=fixed or status=verified for each ID');
    expect(text).toContain('QA must independently return status=verified for each ID on the exact candidate commit');
    expect(text).not.toContain('\n');
});

test('an unresolved retained ID is reported explicitly as open, never omitted', () => {
    const text = recoveredFindingsGuidance(['full-suite-hosted']);
    expect(text).toContain('Return any ID you cannot resolve on that commit as status=open with the missing evidence, and block');
    expect(text).toContain('an omitted ID is never a resolution');
    expect(text).toContain('Never drop an original finding.');
});
