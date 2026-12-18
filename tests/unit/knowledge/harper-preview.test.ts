import { afterEach, expect, test } from 'vitest';
import { examples, type Example } from '../../browser/fixtures/harper/suggestions';
import { sampleReview } from '../../browser/fixtures/harper/retrospectives';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(close => close()));
function setup(sample: Example = examples[0]) {
    const review = sampleReview(sample);
    cleanup.push(review.close);
    return review;
}

test('only matching independent evidence verifies the accepted claim, once and outside ordinary knowledge', async () => {
    const { store, run, rows } = setup();
    await run();
    await run();
    expect(rows()).toMatchObject([{ label: 'Verified outcome', observed: examples[0].proof!.observed }]);
    expect(store.state.knowledge!.retrospectives).toHaveLength(1);
    expect(JSON.stringify(store.state)).not.toContain(examples[0].practice);
    for (const patch of [{ project: 'Brain' }, { revision: 'old' }, { claim: 'another' }, { review: 'unrelated' }, { independent: false }, { observed: 'different' }] as const) {
        const review = setup({ ...examples[0], proof: { ...examples[0].proof!, ...patch } });
        await review.run();
        expect(review.rows()).toEqual([]);
        expect(review.store.state.knowledge!.retrospectives).toHaveLength(1);
    }
});

test('invalid or unrelated suggestions do not block acceptance or enter the list', async () => {
    for (const change of [{ check: '' }, { practice: 'unrelated guidance' }, { why: 'private detail' }, { evidenceId: 'another-job' }, { verified: true }]) {
        const review = setup();
        await review.run(async (_, schema) => schema.parse({ summary: 'Accepted', lessons: [], brainSuggestion: { ...review.proposal, ...change } }));
        expect(review.rows()).toEqual([]);
        expect(review.store.state.knowledge!.retrospectives[0].summary).toBe('Accepted');
    }
});

test('private and curation sources do not request a suggestion, and incomplete lookups never mean a gap', async () => {
    for (const source of ['private', 'curation'] as const) {
        const review = setup({ ...examples[0], source });
        await review.run(async (prompt, schema) => {
            expect(prompt).not.toContain('brainSuggestion');
            return schema.parse({ summary: 'Ordinary review', lessons: [] });
        });
        expect(review.store.state.knowledge!.retrospectives).toHaveLength(1);
        expect(review.rows()).toEqual([]);
    }
    for (const coverage of ['gap', 'partial', 'unavailable', 'covered'] as const) {
        const review = setup({ ...examples[1], coverage });
        await review.run();
        const [row] = review.rows();
        expect(row.label).toBe(coverage === 'gap' ? 'Proposed practice' : coverage === 'covered' ? 'covered' : 'held');
        if (coverage !== 'gap') expect(row).not.toHaveProperty('practice');
    }
});

test('ordinary runs never request preview data and a changed delivery cannot retain its suggestion', async () => {
    const ordinary = setup();
    delete ordinary.context.preview;
    await ordinary.run(async (prompt, schema) => {
        expect(prompt).not.toContain('brainSuggestion');
        return schema.parse({ summary: 'Ordinary review', lessons: [] });
    });
    expect(ordinary.store.state.knowledge!.retrospectives).toHaveLength(1);
    expect(ordinary.rows()).toEqual([]);

    const stale = setup();
    await stale.run(async (_, schema) => {
        stale.store.state.coordination!.jobs![0].mergeCommit = 'b'.repeat(40);
        return schema.parse({ summary: 'Reviewed', lessons: [], brainSuggestion: stale.proposal });
    });
    expect(stale.rows()).toEqual([]);
    expect(stale.store.state.knowledge!.retrospectives).toHaveLength(1);
});
