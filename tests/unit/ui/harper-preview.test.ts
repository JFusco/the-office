import { expect, test } from 'vitest';
import { classify, examples } from '../../browser/fixtures/harper/suggestions';

test('only independent evidence for this completion and behavior can verify a result', () => {
    const checked = examples.find(example => example.proof)!;
    const proof = checked.proof!;
    expect(classify(checked)).toBe('Verified outcome');
    expect(classify({ ...checked, proof: undefined })).toBe('Proposed practice');
    for (const patch of [
        { project: 'Brain' }, { review: 'Partner review' }, { revision: 'older' },
        { claim: 'other check' }, { independent: false }, { observed: 'different result' },
    ] as const) expect(classify({ ...checked, proof: { ...proof, ...patch } })).toBe('excluded');
});

test('private or curated work stays out and an incomplete lookup cannot establish a gap', () => {
    const example = examples[0];
    for (const source of ['private', 'curation'] as const) expect(classify({ ...example, source })).toBe('excluded');
    for (const coverage of ['partial', 'unavailable'] as const) expect(classify({ ...example, coverage })).toBe('held');
    expect(classify({ ...example, coverage: 'covered' })).toBe('covered');
});
