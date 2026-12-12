import { expect, test, vi } from 'vitest';
import { byteDigest } from '../../../../../server/delivery/pipeline/technical-review/artifacts';
import type { ReviewArtifact, ReviewInput, TechnicalReviewAssignment } from '../../../../../server/delivery/pipeline/technical-review/assignment';
import { compareHandoffs, type FixtureRunner } from '../../../../../server/delivery/pipeline/technical-review/compare-handoffs';
import { frozenHandoff, type FrozenFacts } from '../../../../../server/delivery/pipeline/technical-review/frozen-handoff';
import type { StageResult } from '../../../../../src/shared';

const head = 'a'.repeat(40);
const evidence = 'writer-evidence-1';
function fixture(
    signal: 'failed' | 'passed' | 'waiting' = 'passed',
    change?: (inputs: ReviewInput[], proposal: StageResult, save: (path: string, value: unknown) => ReviewArtifact) => void,
) {
    const files = new Map<string, Buffer>();
    const save = (path: string, value: unknown): ReviewArtifact => {
        const bytes = Buffer.from(JSON.stringify(value));
        files.set(path, bytes);
        return { path, bytes: bytes.length, sha256: byteDigest(bytes) };
    };
    const candidate = { head, branch: 'candidate', worktree: '/isolated', checkoutSha256: byteDigest('checkout') };
    const proposal: StageResult = {
        outcome: 'passed', summary: 'Proposed repair', commit: head, branch: candidate.branch, worktree: candidate.worktree,
        prerequisites: null, approach: null, prId: 0, paidRuns: null, previewUrl: '', qaRunDir: '', blocker: '', findings: [], receipts: [],
        evidence: [{ id: 'checks', kind: 'checks', summary: 'check', path: 'original', commit: head, environment: '', url: '', observedAt: '' }],
    };
    const checks = save('checks', { signal });
    const inputs: ReviewInput[] = [{ id: evidence, required: true, artifact: checks, producer: 'writer', suppliedBy: 'writer', gap: null,
        locator: 'original', expectedSha256: checks.sha256 }];
    change?.(inputs, proposal, save);
    const result = save('result', proposal);
    const source = { title: 'Repair the defect' }, human: string[] = [];
    const githubSha256 = byteDigest(JSON.stringify(source)), humanSha256 = byteDigest(JSON.stringify(human));
    const manifest: TechnicalReviewAssignment = {
        version: 1, stage: 'github-review', project: 'fixture', repository: 'example/synthetic', ticket: 'ticket', job: 'job',
        claim: 'claim', attempt: 'reviewer', issuedAt: '2026-01-01T00:00:00Z', githubObservedAt: '2026-01-01T00:00:00Z',
        humanSha256, githubSha256, instructions: save('instructions', { source, human, githubSha256, humanSha256 }),
        prompt: save('prompt', { original: true, read: evidence }), schema: save('schema', { type: 'object' }), lessons: null,
        writer: {
            claim: 'writer-claim', step: 0, savedResult: result, resultSha256: result.sha256, attempt: 'writer', candidate: { ...candidate },
            inputs,
        },
    };
    const facts: FrozenFacts = {
        attempt: { id: 'reviewer', claim: 'claim', project: 'fixture', job: 'job', manifest: save('manifest', manifest) },
        candidate, repository: 'example/synthetic', humanSha256, githubSha256, reviewer: { id: 'reviewer', claim: 'claim', readOnly: true },
        writer: { id: 'writer', claim: 'writer-claim' }, providerReads: [], lookups: [], read: ref => files.get(ref.path),
    };
    return { facts, files };
}

function runner(expected: FixtureRunner['expected']): FixtureRunner {
    return { model: 'synthetic', effort: 'fixed', expected,
        run({ model, effort, prompt, read }) {
            const envelope = JSON.parse(prompt);
            const id = envelope.original ? envelope.read : envelope.inputs[0].id;
            const input = read(id);
            const { signal } = JSON.parse(input.toString('utf8'));
            input.fill(0); // A fixture receives a disposable copy, even in the first arm.
            return { model, effort, verdict: signal === 'failed' ? 'blocked' : signal === 'waiting' ? 'wait' : 'passed',
                citations: [id], tokens: null, elapsedMs: null };
        } };
}

test('the structured input preserves the sealed proposal, instructions and identifiers without caller mutation', () => {
    const { facts } = fixture();
    const id = 'lookup:reviewer:1';
    facts.lookups = [{ id, text: 'retained text', sha256: byteDigest('retained text') }];
    const frozen = frozenHandoff(facts);
    expect(frozen.gaps).toEqual([]);
    expect(JSON.parse(frozen.structured)).toMatchObject({
        candidate: facts.candidate, readOnly: true, instructions: { source: { title: 'Repair the defect' } },
        writer: { id: 'writer', claim: 'writer-claim', proposal: { summary: 'Proposed repair' } },
        inputs: [{ id: evidence, required: true }], reads: expect.arrayContaining([id, evidence]),
    });
    expect(frozen.files.get(id)?.toString()).toBe('retained text');
    expect(frozen.files.get(evidence)?.toString()).toContain('passed');
});

test.each([['failed', 'blocked'], ['passed', 'passed'], ['waiting', 'wait']] as const)(
    'controlled %s case uses the same evidence in both arms', (signal, expected) => {
        const { facts, files } = fixture(signal);
        const run = runner(expected);
        const result = compareHandoffs(facts, { fixture: run });
        expect(result).toMatchObject({ compared: true, old: { verdict: expected }, proposed: { verdict: expected },
            changed: false, falseBlock: false, missedBlock: false, falseClearance: false, lost: [], gaps: [] });
        expect(files.get('checks')!.toString()).toContain(signal);
        expect(JSON.stringify(result)).not.toContain('Proposed repair');
    });

test('missing proof, permissions, drift, incomplete inventories and foreign evidence prevent both calls', () => {
    const { facts, files } = fixture();
    const blocked = vi.fn(runner('passed').run);
    for (const invalid of [
        { ...facts, candidate: { ...facts.candidate!, head: 'c'.repeat(40) } },
        { ...facts, reviewer: { ...facts.reviewer, readOnly: false } },
        { ...facts, writer: { ...facts.writer, claim: 'other' } },
        { ...facts, githubSha256: 'c'.repeat(64) },
        { ...facts, providerReads: null }, { ...facts, lookups: null },
        { ...facts, lookups: [{ id: 'lookup:another:1', text: 'text', sha256: byteDigest('text') }] },
        fixture('passed', inputs => { inputs[0].suppliedBy = 'other'; }).facts,
        fixture('passed', inputs => { inputs[0].expectedSha256 = 'c'.repeat(64); }).facts,
        fixture('passed', inputs => { inputs.push(inputs[0]); }).facts,
    ]) {
        const result = compareHandoffs(invalid, { fixture: { ...runner('passed'), run: blocked } });
        expect(result).toMatchObject({ compared: false, missedBlock: null });
        expect(result.gaps.length).toBeGreaterThan(0);
    }
    const empty = fixture('passed', inputs => { inputs.length = 0; });
    expect(compareHandoffs(empty.facts, { fixture: { ...runner('passed'), run: blocked } })).toMatchObject({
        compared: false, required: 1, lost: [evidence], gaps: expect.arrayContaining(['missing-writer-input']),
    });
    files.set('checks', Buffer.from('changed'));
    expect(frozenHandoff(facts).gaps).toContain('altered:' + evidence);
    files.delete('checks');
    expect(compareHandoffs(facts, { fixture: { ...runner('passed'), run: blocked } })).toMatchObject({ lost: [evidence] });
    expect(blocked).not.toHaveBeenCalled();
});

test('a required check beyond the retained writer inputs is reported as lost before either arm runs', () => {
    const { facts } = fixture('passed', (inputs, proposal, save) => {
        for (let position = 2; position <= 16; position++) {
            const path = `optional-${position}`;
            const artifact = save(path, { signal: 'passed' });
            proposal.evidence.push({ ...proposal.evidence[0], id: path, kind: 'review', path });
            inputs.push({ ...inputs[0], id: `writer-evidence-${position}`, required: false,
                locator: path, artifact, expectedSha256: artifact.sha256 });
        }
        proposal.evidence.push({ ...proposal.evidence[0], id: 'extra-check', path: 'extra-check' });
    });
    const control = runner('passed');
    const run = vi.fn(control.run);
    const report = compareHandoffs(facts, { fixture: { ...control, run } });
    expect(report).toMatchObject({ compared: false, required: 2, lost: ['writer-evidence-17'], gaps: ['missing-writer-input'] });
    expect(run).not.toHaveBeenCalled();
});

const declaredId = 'comparison-1:proof';
test.each([
    { name: 'an unknown producer', producer: null, supplied: true, gaps: ['foreign:' + declaredId], lost: [] },
    { name: 'a known producer', producer: 'fixture-producer', supplied: true, gaps: [], lost: [] },
    { name: 'an absent manifest input', producer: 'fixture-producer', supplied: false, gaps: ['missing-declaration'], lost: [declaredId] },
])('the comparison accounts for a declared input with $name', ({ producer, supplied, gaps, lost }) => {
    const { facts } = fixture('passed', (inputs, proposal, save) => {
        const artifact = save('proof', { signal: 'passed' });
        const locator = 'synthetic://proof';
        const expectedSha256 = artifact.sha256;
        proposal.resolution = null;
        proposal.knowledgeCitations = [];
        proposal.expectedReviewInputs = [{ id: 'proof', locator, path: artifact.path, expectedSha256, producer, coverage: 'complete' }];
        if (supplied) inputs.push({ id: declaredId, locator, expectedSha256, producer, suppliedBy: 'writer', required: true, artifact, gap: null });
    });
    const control = runner('passed');
    const run = vi.fn((input: Parameters<FixtureRunner['run']>[0]) => {
        const observation = control.run(input);
        input.read(declaredId);
        return { ...observation, citations: [...observation.citations, declaredId] };
    });
    const report = compareHandoffs(facts, { fixture: { ...control, run } });
    const compared = gaps.length === 0;
    expect(report).toMatchObject({ compared, required: 2, lost, gaps });
    expect(run).toHaveBeenCalledTimes(compared ? 2 : 0);
});

test('a write, invalid citation, missing read or changed setting cannot produce a comparable verdict', () => {
    const { facts } = fixture();
    const control = runner('passed');
    for (const scenario of ['write', 'citation', 'unknown', 'model', 'effort']) {
        let keys: string[] = [];
        const result = compareHandoffs(facts, { fixture: { ...control, run(input) {
            if (scenario === 'write') {
                keys = Object.keys(input).sort();
                throw new Error('All writes refused');
            }
            if (scenario === 'unknown') input.read('other');
            const r = control.run(input);
            if (scenario === 'citation') r.citations = ['other'];
            if (scenario === 'model') r.model = 'changed';
            if (scenario === 'effort') r.effort = 'changed';
            return r;
        } } });
        expect(result).toMatchObject({ compared: false, changed: null, falseClearance: null });
        if (scenario === 'write') {
            expect(keys).toEqual(['effort', 'model', 'prompt', 'read']);
            expect(result.gaps).toContain('fixture-unavailable');
        }
    }
});

test('the comparison reports errors in either direction and never equates elapsed time with tokens', () => {
    for (const expected of ['passed','blocked'] as const) {
        const { facts } = fixture(expected === 'passed' ? 'passed' : 'failed');
        const control = runner(expected);
        const report = compareHandoffs(facts, { fixture: { ...control, run(input) {
            const r = control.run(input);
            if (JSON.parse(input.prompt).original) return r;
            return { ...r, verdict: expected === 'passed' ? 'blocked' : 'passed', tokens: 21, elapsedMs: 7 };
        } } });
        expect(report).toMatchObject({ compared: true, proposed: { tokens: 21, elapsedMs: 7 }, changed: true,
            falseBlock: expected === 'passed', missedBlock: expected === 'blocked', falseClearance: expected === 'blocked' });
    }

    const { facts } = fixture('waiting');
    const control = runner('wait');
    const report = compareHandoffs(facts, { fixture: { ...control, run(input) {
        return { ...control.run(input), verdict: 'blocked' };
    } } });
    expect(report).toMatchObject({ compared: true, old: { verdict: 'blocked' }, proposed: { verdict: 'blocked' },
        changed: false, falseBlock: true, missedBlock: false, falseClearance: false });
});
