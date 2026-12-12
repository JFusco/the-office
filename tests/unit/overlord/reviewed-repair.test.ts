import { expect, test } from 'vitest';
import { digest } from '../../../server/overlord/repair-case';
import { reviewedRepair } from '../../../server/overlord/reviewed-repair';
import { proof } from './repair-fixture';

test('an independent approval binds the original test to a single candidate', () => {
    const { candidate: c, review, claim, base, branch } = proof();
    const read = () => reviewedRepair(c, review, claim, base, branch);
    expect(read()).toMatchObject({ head: c.head, tree: c.tree });
    c.head = 'd'.repeat(40);
    expect(read()).toBeNull();
});

test.each(['hidden', 'self', 'test changed', 'wrong base', 'changed file mode', 'failed test', 'traversal'])('even approved evidence cannot silently admit %s', reason => {
    const { candidate: c, review, claim, base, branch } = proof();
    if (reason === 'hidden') c.files.unshift({ ...c.files[0], path: 'server/release/deploy.ts' });
    if (reason === 'self') review.reviewer = c.writer;
    if (reason === 'test changed') c.green.testDigest = digest('replacement');
    if (reason === 'wrong base') c.red.commit = c.head;
    if (reason === 'changed file mode') Object.assign(c.files[0], { mode: '120000' });
    if (reason === 'failed test') Object.assign(c.green, { passed: false });
    if (reason === 'traversal') c.files[0].path = 'src/health/../office/work.ts';
    review.fingerprint = digest(c);
    expect(reviewedRepair(c, review, claim, base, branch)).toBeNull();
});
