import { randomUUID } from 'node:crypto';
import { join } from 'node:path';
import { unlinkSync, writeFileSync } from 'node:fs';
import { afterEach, expect, test, vi } from 'vitest';
import * as processRunner from '../../../../server/workers/process';
import { learningDigest } from '../../../../server/knowledge/digest';
import { harperOffer } from '../../../../server/knowledge/brain/harper-requests';
import { harperGrant } from '../../../../server/knowledge/brain/harper-grant';
import { harperProfile } from '../../../../server/knowledge/brain/harper-lesson';
import { sampleReview } from '../../../browser/fixtures/harper/retrospectives';
import { examples } from '../../../browser/fixtures/harper/suggestions';

const cleanup: (() => void)[] = [];
afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    cleanup.splice(0).forEach(close => close());
});

function setup(coverage: typeof examples[number]['coverage'] = 'gap') {
    const sample = { ...examples[0], proof: undefined, coverage, practice: 'return focus to a logical fallback',
        why: 'preserve keyboard navigation', when: 'A dialog loses its opener.', check: 'Check keyboard focus after removal.' };
    const review = sampleReview(sample);
    const { context, done, store } = review;
    cleanup.push(review.close);
    delete context.preview;
    vi.stubEnv('OFFICE_HARPER_AUTHORITY_ROOT', undefined);
    vi.stubEnv('OFFICE_HARPER_PREVIEW', '1');
    vi.stubEnv('OFFICE_HARPER_INBOX', '1');
    const { id: project, repository, repo: checkout } = store.project;
    const grantId = randomUUID();
    const file = join(store.dataRoot, 'harper-inbox.json');
    const enable = () => writeFileSync(file, JSON.stringify({ version: 1, producer: 'harper', project, repository, checkout,
        destination: 'brain-private-inbox', destinationSha256: 'c'.repeat(64), mode: 'shadow', grantId }), { mode: 0o600 });
    const parent = 'a'.repeat(40);
    const git = vi.spyOn(processRunner, 'command').mockImplementation(async (_, args) => args[0] === 'rev-list'
        ? [done.mergeCommit, parent, done.head].join(' ')
        : `:000000 100644 ${'0'.repeat(40)} ${parent} A\0src/dialog.ts\0`);
    const staged = () => store.db.prepare("SELECT 1 FROM sqlite_schema WHERE name='harper_inbox_requests'").get()
        ? store.db.prepare('SELECT * FROM harper_inbox_requests').all() : [];
    return { ...review, git, grantId, enable, revoke: () => unlinkSync(file), staged };
}

test('only a new accepted delivery queues a bounded reference under the same grant, with no send or public projection', async () => {
    const { store, run, proposal, rows, staged, enable, grantId, git } = setup();
    enable();
    await run(async (prompt, schema) => {
        expect(prompt).toContain(proposal.practice);
        expect(prompt).not.toContain(grantId);
        return schema.parse({ summary: 'Accepted', lessons: [], brainSuggestion: proposal });
    });
    await run();
    const expected = harperProfile(proposal.when + ' ' + proposal.check)!.lesson(proposal);
    expect(staged()).toEqual([{
        project: store.project.id, source: rows()[0].key, request: expect.stringMatching(/^[0-9a-f-]{36}$/),
        binding: harperGrant(store)!.binding, lesson: learningDigest(expected), created: store.clock.now().getTime(),
    }]);
    expect(git.mock.calls.every(([program]) => program === 'git')).toBe(true);
    expect(JSON.stringify(store.state)).not.toContain(staged()[0].request);
    expect(JSON.stringify(rows())).not.toContain(grantId);
});

test.each(['no-grant', 'disabled', 'revoked', 'replaced', 'different wording', 'covered', 'partial', 'unavailable', 'existing', 'unsupported store'])(
    'no request or extra retrospective when %s', async scenario => {
        const { store, run, proposal, staged, enable, revoke, rows, records, done } =
            setup(scenario === 'covered' || scenario === 'partial' || scenario === 'unavailable' ? scenario : 'gap');
        if (scenario !== 'no-grant') enable();
        if (scenario === 'disabled') vi.stubEnv('OFFICE_HARPER_INBOX', undefined);
        if (scenario === 'unsupported store') store.db.exec('CREATE TABLE harper_inbox_requests (project TEXT)');
        if (scenario === 'existing') records.save({
            ...proposal, candidate: done.head!, revision: done.mergeCommit!, pr: done.pr!, label: 'Proposed practice',
            key: learningDigest('prior'), date: store.clock.now().toISOString(),
        });
        await run(async (prompt, schema) => {
            if (scenario === 'no-grant' || scenario === 'disabled') expect(prompt).not.toContain('one exact practice');
            if (scenario === 'revoked' || scenario === 'replaced') revoke();
            if (scenario === 'replaced' || scenario === 'no-grant') enable();
            return schema.parse({ summary: 'Accepted', lessons: [], brainSuggestion: scenario === 'different wording'
                ? { ...proposal, practice: 'Return focus to another logical control.' } : proposal });
        });
        expect(staged()).toEqual([]);
        expect(store.state.knowledge!.retrospectives).toHaveLength(1);
        expect(rows().length).toBeGreaterThan(0);
    });

test('stage writes cannot survive an aborted retrospective', () => {
    const { store, enable, proposal, staged } = setup();
    enable();
    const offer = harperOffer(store, proposal.when + ' ' + proposal.check)!;
    const record = () => offer.record({ ...proposal, key: learningDigest('sample') });
    record();
    expect(staged()).toEqual([]);
    expect(() => store.transaction(() => {
        record();
        expect(staged()).toHaveLength(1);
        throw Error('abort');
    })).toThrow('abort');
    expect(staged()).toEqual([]);
});

test('queue volume and duplicate wording are bounded, with old references replaced before new staging', () => {
    const { store, advance, enable, staged, records, done } = setup();
    enable();
    const when = 'A test filter selects cases from the package.';
    const check = 'Compare selected tests and expected tests.';
    const offer = harperOffer(store, when + ' ' + check)!;
    const propose = (n: number) => {
        const entry = { when: when + ' ' + n, check, practice: 'compare selected tests with expected tests',
            why: 'avoid missing regression cases', key: learningDigest(n) };
        store.transaction(() => {
            records.save({ ...entry, label: 'Proposed practice', candidate: done.head!, revision: done.mergeCommit!,
                date: store.clock.now().toISOString(), pr: n, evidenceId: 'synthetic' });
            offer.record(entry);
        });
    };
    propose(1);
    propose(2);
    expect(staged()).toHaveLength(1);
    // Other supported lessons can fill the queue. Model the stored digests without creating more reviews.
    for (let i = 2; i <= 12; i++) {
        propose(i);
        store.db.prepare('INSERT INTO harper_inbox_requests SELECT project,?, ?,binding,?,created FROM harper_inbox_requests LIMIT 1')
            .run(learningDigest(i), randomUUID(), learningDigest('different' + i));
    }
    store.db.prepare('UPDATE harper_inbox_requests SET lesson=? WHERE source=?').run(learningDigest('different'), learningDigest(1));
    propose(13);
    expect(staged()).toHaveLength(12);
    expect(staged().some(entry => entry.source === learningDigest(13))).toBe(false);
    advance(72 * 60 * 60 * 1000);
    propose(14);
    expect(staged().map(entry => entry.source)).toEqual([learningDigest(14)]);
});
