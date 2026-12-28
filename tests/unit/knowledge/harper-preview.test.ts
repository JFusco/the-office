import { Store } from '../../../server/store/store';
import { afterEach, expect, test, vi } from 'vitest';
import { z } from 'zod';
import { assertWorkerSchema } from '../../../server/workers/structured-output';
import * as processRunner from '../../../server/workers/process';
import { knowledgeRoute } from '../../../server/knowledge/routes';
import { commandRoute } from '../../../server/office/http/commands';
import { examples, type Example } from '../../browser/fixtures/harper/suggestions';
import { previewStore, suggestionPage } from '../../../server/knowledge/preview-store';
import { sampleReview } from '../../browser/fixtures/harper/retrospectives';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(close => close()));
function setup(sample: Example = examples[0]) {
    const review = sampleReview(sample);
    cleanup.push(review.close);
    return review;
}

test('the gated Office path binds accepted checks to the merged code and rechecks them before saving', async () => {
    vi.stubEnv('OFFICE_HARPER_PREVIEW', '1');
    const git = vi.spyOn(processRunner, 'command');
    try {
        for (const scenario of ['code', 'mixed', 'stale', 'unbound', 'disabled']) {
            const { context, done, run, proposal, records, rows, store } = setup();
            delete context.preview;
            const parent = 'a'.repeat(40);
            const addition = (path: string) => `:000000 100644 ${'0'.repeat(40)} ${parent} A\0${path}\0`;
            git.mockImplementation(async (_, args) => args[0] === 'rev-list'
                ? [done.mergeCommit, parent, scenario === 'unbound' ? parent : done.head].join(' ')
                : addition('src/dialog.ts') + (scenario === 'mixed' ? addition('knowledge/page.md') : ''));
            if (scenario === 'disabled') records.apply({ action: 'configure-brain-suggestions', enabled: false });
            await run(async (prompt, schema) => {
                assertWorkerSchema('codex', z.toJSONSchema(schema, { target: 'draft-7' }));
                const eligible = scenario === 'code' || scenario === 'stale';
                expect(prompt.includes('brainSuggestion')).toBe(eligible);
                if (scenario === 'stale') done.steps.at(-1)!.result.summary = 'Different closeout';
                return schema.parse({ summary: 'Accepted', lessons: [], ...(eligible && { brainSuggestion: proposal }) });
            });
            expect(store.state.knowledge!.retrospectives).toHaveLength(1);
            expect(rows().map(row => row.label)).toEqual(scenario === 'code' ? ['Proposed practice'] : []);
        }
    } finally { git.mockRestore(); vi.unstubAllEnvs(); }
});

test('preview routes stay closed by default and reject ambiguous or fenced writes', async () => {
    const { store, context } = setup();
    const url = new URL('http://localhost/api/knowledge/brain-suggestions');
    const read = () => knowledgeRoute(new Request(url), url, context.stores, store.project.id, context.brain);
    const write = (query: string, fenced = false) => {
        const target = new URL('/api/commands?' + query, url);
        const body = JSON.stringify({ action: 'configure-brain-suggestions', enabled: false });
        return commandRoute(new Request(target, { method: 'POST', body }), target,
            { store, offices: { fenced: () => fenced } } as Parameters<typeof commandRoute>[2]);
    };
    const project = 'project=' + store.project.id;
    try {
        vi.stubEnv('OFFICE_HARPER_PREVIEW', undefined);
        expect((await read())?.status).toBe(404);
        expect((await write(project))?.status).toBe(404);
        vi.stubEnv('OFFICE_HARPER_PREVIEW', '1');
        expect((await write(project + '&' + project))?.status).toBe(409);
        expect((await write(project, true))?.status).toBe(409);
        const response = await read();
        expect(response?.headers.get('cache-control')).toContain('no-store');
        expect(await response?.json()).toMatchObject({ projects: [{ enabled: true }] });
    } finally { vi.unstubAllEnvs(); }
});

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
        expect(review.rows()).toMatchObject([{ label: 'excluded' }]);
        expect(review.store.state.knowledge!.retrospectives).toHaveLength(1);
    }
});

test('invalid or unrelated suggestions do not block acceptance or enter the list', async () => {
    for (const change of [{ check: '' }, { practice: 'unrelated guidance' }, { why: 'private detail' }, { evidenceId: 'another-job' }, { verified: true }]) {
        const review = setup();
        await review.run(async (_, schema) => schema.parse({ summary: 'Accepted', lessons: [], brainSuggestion: { ...review.proposal, ...change } }));
        expect(review.rows()).toMatchObject([{ label: 'excluded' }]);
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

test('a new recommendation can use candidate validation without claiming a result on the merge', async () => {
    const { run, proposal, records, store, done } = setup(examples[1]);
    const practice = 'Send the original idempotency key on a retry after a form submission times out.';
    await run(async (prompt, schema) => {
        expect(prompt).not.toContain(practice);
        expect(prompt).toContain(proposal.evidenceId);
        return schema.parse({ summary: 'Reviewed', lessons: [], brainSuggestion: { ...proposal, practice } });
    });
    const page = suggestionPage([records]);
    expect(page.rows).toMatchObject([{ practice, label: 'Proposed practice', candidate: done.head, revision: done.mergeCommit }]);
    expect(done.head).not.toBe(done.mergeCommit);
    expect(JSON.stringify(store.state)).not.toContain(practice);
    expect(page.rows[0]).not.toHaveProperty('evidenceId');
    const { key } = page.rows[0];
    const rate = { action: 'rate-brain-suggestion', key, rating: 'Useful' };
    expect(setup().records.apply(rate)).toBe(false);
    expect(records.apply(rate)).toBe(true);
    const reopened = previewStore(store);
    expect(reopened.apply({ action: 'configure-brain-suggestions', enabled: false })).toBe(true);
    expect(suggestionPage([reopened])).toMatchObject({ useful: 1, projects: [{ enabled: false }] });
    store.project.repository = 'elsewhere/' + store.project.id;
    expect(reopened.apply(rate)).toBe(false);
    expect(() => previewStore(store)).toThrow();
});

test('unsafe output is counted without retaining its text and disabling mid-review stops collection', async () => {
    for (const detail of ['File an Office outbox ticket for each retry.', 'Use https://example.invalid when retrying.', 'The form retry passed in production.']) {
        const review = setup(examples[1]);
        await review.run(async (_, schema) => schema.parse({ summary: 'Accepted', lessons: [], brainSuggestion: { ...review.proposal, why: detail } }));
        expect(review.rows()).toMatchObject([{ label: 'excluded' }]);
        expect(JSON.stringify(review.rows())).not.toContain(detail);
    }
    const review = setup(examples[1]);
    await review.run(async (_, schema) => {
        review.records.apply({ action: 'configure-brain-suggestions', enabled: false });
        return schema.parse({ summary: 'Accepted', lessons: [], brainSuggestion: review.proposal });
    });
    expect(review.rows()).toEqual([]);
    expect(review.store.state.knowledge!.retrospectives).toHaveLength(1);
});

test('a reopened project keeps private ratings, drops duplicate text and bounds its history', async () => {
    const sample = setup(examples[1]);
    await sample.run();
    const [row] = sample.rows();
    if (!('practice' in row)) throw Error('Expected a proposed practice');
    const { dataRoot, project } = sample.store;
    const open = () => new Store(dataRoot + '/preview.sqlite', project, dataRoot);
    const first = open();
    try {
        const records = previewStore(first);
        expect(records.enabled()).toBe(false);
        records.apply({ action: 'configure-brain-suggestions', enabled: true });
        records.save(row);
        records.apply({ action: 'rate-brain-suggestion', key: row.key, rating: 'Skip' });
    } finally { first.close(); }
    const second = open();
    try {
        const records = previewStore(second);
        records.save(row);
        records.save({ ...row, key: 'b'.repeat(64) });
        expect(suggestionPage([records])).toMatchObject({ eligible: 2, total: 1, duplicates: 1, skipped: 1 });
        for (let index = 0; index < 100; index++) records.save({ ...row, key: String(index), practice: 'Practice ' + index });
        const page = suggestionPage([records], project.id, 80);
        expect([page.eligible, page.rows.length, page.skipped]).toEqual([100, 20, 0]);
    } finally { second.close(); }
});
