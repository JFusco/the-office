import { afterEach, expect, test } from 'vitest';
import { publishedStep } from '../../../../server/delivery/publication/published-step';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
import { unpublishedSourceRepairs } from '../support/unpublished-source-repairs';

afterEach(cleanupFakes);

test('the publication read-back is bound to the requested head and the owned PR', () => {
    const job = fakeGitHub().candidate({ pr: 471, prUrl: 'https://github.com/JFusco/cms-field-vocabulary/pull/471' });
    const draft = unpublishedSourceRepairs(job)[11];
    const published = job.head;
    job.head = 'f'.repeat(40);
    expect(publishedStep(job, draft, published)).toBe(true);
    expect(publishedStep(job, draft, job.head)).toBe(false);
    draft.result.receipts[0].uncertain = true;
    expect(publishedStep(job, draft, published)).toBe(false);
});
