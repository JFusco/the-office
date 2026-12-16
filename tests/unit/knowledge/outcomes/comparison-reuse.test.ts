import { randomUUID } from 'node:crypto';
import { mkdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { harnessValidate } from '../../../../server/delivery/harness/validate-stage';
import * as artifacts from '../../../../server/delivery/pipeline/technical-review/artifacts';
import type { WriterHandoff } from '../../../../server/delivery/pipeline/technical-review/assignment';
import { captureLearning } from '../../../../server/knowledge/learning-events';
import * as upstream from '../../../../server/knowledge/outcomes/upstream-window';
import { sha } from '../../../../server/store/readback-evidence';
import { CommandFailure } from '../../../../server/workers/process';
import { BASE, HEAD, cleanupFakes, fakeGitHub } from '../../delivery/support/fake-github';
import { result } from '../knowledge-fixture';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

function fixture() {
    const f = fakeGitHub(), { store } = f;
    const work = f.candidate({ stage: 'implement', status: 'working' });
    work.approach!.validation = 'independent-checks';
    const knowledge = store.state.knowledge!;
    knowledge.enabled = true;
    const evaluate = vi.spyOn(upstream, 'checkUpstreamWindow');
    const verify = vi.spyOn(artifacts, 'verifyReviewBytes');
    const start = 'c'.repeat(40), end = 'd'.repeat(40);
    const locator = `https://github.com/example/upstream/compare/${start}...${end}`;
    function accept(copies = 1, defect?: 'wrong-parent' | 'partial') {
        const attempt = randomUUID(), root = resolve(store.dataRoot, 'sessions', attempt);
        mkdirSync(root, { recursive: true });
        const save = (name: string, text: string) => artifacts.storeReviewBytes(store.dataRoot, resolve(root, name), text);
        const bytes = JSON.stringify({ base_commit: { sha: start }, merge_base_commit: { sha: start }, status: 'ahead',
            ahead_by: 1, behind_by: 0, total_commits: 1, commits: defect === 'partial' ? [] :
                [{ sha: end, parents: [{ sha: defect === 'wrong-parent' ? BASE : start }] }] });
        const path = resolve(f.artifactRoot(work), 'comparison.json');
        writeFileSync(path, bytes);
        const declarations = Array.from({ length: copies }, (_, i) => ({ id: 'comparison-' + i,
            producer: attempt, path, locator, expectedSha256: sha(bytes), coverage: 'complete' as const }));
        const accepted = result('implement', { commit: work.head, branch: work.branch, worktree: work.worktree,
            approach: structuredClone(work.approach!), expectedReviewInputs: declarations });
        const savedResult = save('accepted.json', JSON.stringify(accepted));
        const writer: WriterHandoff = {
            step: work.steps.length, claim: randomUUID(), attempt, resultSha256: savedResult.sha256, savedResult,
            candidate: { head: work.head, branch: work.branch, worktree: work.worktree, checkoutSha256: sha(work.worktree) },
            inputs: declarations.map((item, i) => ({ id: `comparison-${i + 1}:${item.id}`, suppliedBy: attempt,
                producer: attempt, required: true, locator, expectedSha256: item.expectedSha256, gap: null,
                artifact: save('input-' + i, bytes) })),
        };
        work.steps.push({ stage: 'implement', workerId: attempt, result: accepted });
        work.technicalReviewWriter = writer;
        const record = (identity = String(writer.step + 1)) => captureLearning(store, { kind: 'job', id: work.id },
            work.key, 'implement', identity, accepted, accepted.summary);
        return { record, writer, bytes };
    }
    return { ...f, work, knowledge, evaluate, verify, accept };
}

test('two declarations and a replay reuse only a confirmed chain, rechecking every owned copy', () => {
    const { accept, verify, evaluate, knowledge } = fixture();
    const { record, writer } = accept(2);
    record();
    expect(evaluate).toHaveBeenCalledTimes(1);
    expect(knowledge.observedActions?.map(row => row.result)).toEqual(['confirmed', 'confirmed']);
    const before = structuredClone(knowledge.observedActions);
    record();
    expect(evaluate).toHaveBeenCalledTimes(1);
    expect(knowledge.observedActions).toEqual(before);
    const paths = [writer.savedResult.path, ...writer.inputs.map(item => item.artifact!.path)];
    expect(verify.mock.calls.map(([, file]) => file.path)).toEqual([...paths, ...paths]);
});

test('a changed candidate containing a broken parent chain produces fresh negative evidence', () => {
    const { work, accept, evaluate, knowledge } = fixture();
    const clean = accept();
    clean.record();
    clean.record();
    expect(evaluate).toHaveBeenCalledTimes(1);
    work.head = 'e'.repeat(40);
    const changed = accept(1, 'wrong-parent');
    expect(changed.bytes.length).toBe(clean.bytes.length);
    changed.record();
    expect(evaluate).toHaveBeenCalledTimes(2);
    expect(knowledge.observedActions?.at(-1)).toMatchObject({ result: 'contradicted', delivery: { head: work.head } });
    expect(knowledge.observedActions?.[1]).toMatchObject({ result: 'confirmed', delivery: { head: HEAD } });
});

test.each(['wrong-parent', 'partial'] as const)('never reuses a %s comparison', defect => {
    const { accept, evaluate, knowledge } = fixture();
    const { record } = accept(2, defect);
    record();
    record();
    expect(evaluate).toHaveBeenCalledTimes(4);
    expect(knowledge.observedActions?.at(-1)?.result).toBe(defect === 'partial' ? 'unknown' : 'contradicted');
});

test.each(['repository', 'base', 'checkout', 'environment', 'command', 'criteria', 'event', 'claim'] as const)(
    'a change to the %s invalidates the same writer’s previous decision', change => {
        const { accept, work, store, evaluate } = fixture();
        const { record, writer } = accept();
        record();
        record();
        expect(evaluate).toHaveBeenCalledTimes(1);
        if (change === 'repository') store.project.repository = 'example/other';
        if (change === 'base') work.candidateBase = 'f'.repeat(40);
        if (change === 'checkout') writer.candidate.checkoutSha256 = sha('replacement');
        if (change === 'environment') store.project.repo = resolve(store.dataRoot, 'replacement');
        if (change === 'command') store.project.checks = [{ name: 'changed', command: ['node', 'different.mjs'] }];
        if (change === 'criteria') work.approach!.checks.push('Cover the full upstream range');
        if (change === 'claim') writer.claim = randomUUID();
        record(change === 'event' ? 'replacement' : undefined);
        expect(evaluate).toHaveBeenCalledTimes(2);
    });

test('replacing the comparison checker invalidates a pass even with unchanged arguments', () => {
    const { accept, evaluate } = fixture();
    const { record } = accept();
    record();
    expect(evaluate).toHaveBeenCalledTimes(1);
    evaluate.mockRestore();
    const replacement = vi.spyOn(upstream, 'checkUpstreamWindow');
    record();
    expect(replacement).toHaveBeenCalledTimes(1);
});

test('older handoffs without a candidate base are evaluated normally every time', () => {
    const { work, accept, evaluate, knowledge } = fixture();
    delete work.candidateBase;
    const { record } = accept();
    record();
    record();
    expect(evaluate).toHaveBeenCalledTimes(2);
    expect(knowledge.observedActions?.map(row => row.result)).toEqual(['confirmed', 'confirmed']);
});

test('replacing a retained file with different bytes of the same size cannot reuse the old success', () => {
    const { accept, store, verify, evaluate, knowledge } = fixture();
    const { record, writer, bytes } = accept();
    record();
    const file = writer.inputs[0].artifact!.path;
    unlinkSync(file);
    writeFileSync(file, bytes.replace('"behind_by":0', '"behind_by":1'));
    // A new observation pass must establish support without relying on the previous ledger entries.
    knowledge.observedActions = [];
    record();
    expect(verify.mock.results.at(-1)?.type).toBe('throw');
    expect(evaluate).toHaveBeenCalledTimes(1);
    expect(knowledge.observedActions.map(row => row.result)).toEqual(['unknown']);
    expect(artifacts.reviewEvidenceProblem(store.dataRoot, writer.inputs, [])).toBe('required-input-altered:' + writer.inputs[0].id);
});

test('a cached comparison never discharges required validation, including a second failing run', async () => {
    const { accept, work, store, evaluate, delivery, execute, artifactRoot } = fixture();
    store.project.checks = [{ name: 'required', command: ['node', 'check.mjs'] }];
    const { record } = accept(2);
    record();
    expect(evaluate).toHaveBeenCalledTimes(1);
    work.stage = 'validate';
    mkdirSync(resolve(work.worktree, 'node_modules'), { recursive: true });
    let runs = 0;
    delivery.execute = async (program, args, options) => {
        if (program !== 'node') return execute(program, args, options);
        expect(args).toEqual(['check.mjs']);
        if (++runs === 2) throw new CommandFailure('node exited 1: seeded regression', 'other', true);
        return 'passed';
    };
    const validate = () => harnessValidate(delivery, work, artifactRoot(work));
    expect(await validate()).toMatchObject({ outcome: 'passed' });
    expect(await validate()).toMatchObject({ outcome: 'failed', findings: [{ id: 'harness-check:required' }] });
    expect(runs).toBe(2);
});
