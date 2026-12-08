import { expect, test } from 'vitest';
import { classifyCommitProbe } from '../../../../../server/delivery/closeout/covered-alert/commit-probe';

const sha = 'a'.repeat(40);

test('a commit object for the probed SHA is present', () => {
    expect(classifyCommitProbe(sha + ' commit', sha)).toBe('present');
});

test('a missing object for the probed SHA is missing', () => {
    expect(classifyCommitProbe(sha + ' missing', sha)).toBe('missing');
});

test('one trailing newline is accepted', () => {
    expect(classifyCommitProbe(sha + ' commit\n', sha)).toBe('present');
    expect(classifyCommitProbe(sha + ' missing\n', sha)).toBe('missing');
    expect(classifyCommitProbe(sha + ' commit\n\n', sha)).toBe('unavailable');
});

test('any other answer is unavailable', () => {
    for (const output of [
        'b'.repeat(40) + ' commit', sha + ' tree', sha + ' commit\nextra', sha + ' commit extra',
        sha, '', ' ' + sha + ' commit', sha + '  commit',
    ]) expect(classifyCommitProbe(output, sha)).toBe('unavailable');
});
