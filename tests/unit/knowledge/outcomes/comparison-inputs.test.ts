import { randomUUID } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { storeReviewBytes } from '../../../../server/delivery/pipeline/technical-review/artifacts';
import { dispatchExposure, prepareExposure } from '../../../../server/knowledge/lesson-exposure';
import { selectLessons } from '../../../../server/knowledge/lesson-selection';
import { recordAcceptedKnowledge } from '../../../../server/knowledge/outcomes/accepted';
import { lessonCitation } from '../../../../server/knowledge/outcomes/citation';
import { digest, sha } from '../../../../server/store/readback-evidence';
import { job, knowledgeStore, result } from '../knowledge-fixture';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(close => close()));
function fixture() {
    const f = knowledgeStore(), { store } = f;
    cleanup.push(f.close);
    const k = store.state.knowledge!;
    k.enabled = true;
    k.lessons = [];
    const work = job(), subject = { kind: 'job', id: work.id } as const;
    store.state.coordination!.jobs!.push(work);
    const start = 'a'.repeat(40), head = work.head;
    const locator = 'https://github.com/sample/project/compare/' + start + '...' + head;
    const bytes = JSON.stringify({ base_commit: { sha: start }, merge_base_commit: { sha: start }, status: 'ahead',
        ahead_by: 1, behind_by: 0, total_commits: 1, commits: [{ sha: head, parents: [{ sha: start }] }] });
    function accept({ cite = false, missing = false, unrelated = false,
        gaps = [missing ? 'missing' : null], invalidWindows = [] }: { cite?: boolean; missing?: boolean; unrelated?: boolean;
        gaps?: (null | 'missing' | 'altered' | 'unowned')[]; invalidWindows?: number[] } = {}) {
        const attempt = randomUUID(), root = resolve(store.dataRoot, 'sessions', attempt);
        mkdirSync(root, { recursive: true });
        const save = (name: string, value: string) => storeReviewBytes(store.dataRoot, resolve(root, name), value);
        const selected = selectLessons(store, { stage: 'github-implement' });
        prepareExposure(store, root, attempt, 'github-implement', selected, subject);
        dispatchExposure(store, attempt);
        const contents = gaps.map((_, i) => invalidWindows.includes(i) ? bytes.replace('"behind_by":0', '"behind_by":1') : bytes);
        const inputs = gaps.map((_, i) => ({ id: `upstream-${i}`, producer: attempt, path: resolve(store.dataRoot, `output-${i}`),
            locator: locator.replace('/project/', `/project-${i}/`), expectedSha256: sha(contents[i]), coverage: 'complete' as const }));
        const output = result('implement', { commit: work.head, expectedReviewInputs: inputs });
        const savedResult = save('accepted.json', JSON.stringify(output));
        const resultSha256 = digest(output);
        work.steps.push({ workerId: attempt, stage: 'implement', result: output });
        work.technicalReviewWriter = { candidate: { head, branch: 'working', worktree: '/tmp/sample', checkoutSha256: sha(bytes) },
            attempt, claim: 'claim', step: work.steps.length - 1, savedResult, resultSha256,
            inputs: inputs.map((input, i) => ({ id: `comparison-${i + 1}:${input.id}`, locator: input.locator, suppliedBy: attempt,
                producer: attempt, required: true, expectedSha256: input.expectedSha256, gap: gaps[i],
                artifact: gaps[i] === null || gaps[i] === 'unowned' ? save(`input-${i}`, contents[i]) : null })) };
        if (unrelated) work.technicalReviewWriter.inputs.push({ id: 'writer-evidence-1', locator: 'unrelated', suppliedBy: attempt,
            producer: null, required: true, expectedSha256: null, artifact: null, gap: 'unowned' });
        const native = cite ? { assignmentId: attempt, subject, stage: 'implement', resultSha256,
            citations: selected.selected.map(ref => ({ reference: lessonCitation(ref), reason: 'Compared the assigned inputs.' })) } : undefined;
        const record = () => recordAcceptedKnowledge(store, subject, 'implement', 'event-' + attempt, output, native);
        return { record, output, savedResult };
    }
    return { k, work, accept };
}

test('an unrelated review refusal does not decide whether a comparison matched, with and without citation', () => {
    const { k, accept } = fixture();
    const first = accept({ unrelated: true });
    first.record();
    first.record();
    expect(k.observedActions?.map(row => [row.result, row.offered, row.cited])).toEqual([
        ['confirmed', false, false], ['confirmed', false, false],
    ]);
    expect(k.outcomes ?? []).toEqual([]);
    accept({ cite: true }).record();
    expect(k.outcomes).toHaveLength(1);
    expect(k.observedActions?.slice(2).map(row => [row.result, row.offered, row.cited])).toEqual([
        ['confirmed', true, true], ['confirmed', true, true],
    ]);
    accept({ missing: true }).record();
    expect(k.observedActions?.at(-1)).toMatchObject({ result: 'unknown', offered: true, cited: false });
    expect(k.lessons.every(item => item.tier === 'guidance')).toBe(true);
});

test.each([false, true])('mixed handoff evidence checks owned siblings independently (reversed=%s)', reversed => {
    const { k, accept } = fixture();
    const { record } = accept({ gaps: reversed ? ['altered', 'missing', null, 'unowned'] : ['missing', 'altered', 'unowned', null] });
    record();
    record();
    expect(k.observedActions?.map(row => row.result)).toEqual(['contradicted', 'confirmed']);
    expect(k.observedActions?.[0].reason).toContain('differed from the declared digest');
    expect(k.observedActions?.[1].check).toContain('every parent');
    expect(k.observedActions?.[1].eventId).toBe(k.observedActions?.[0].eventId);
});

test.each([0, 1])('comparison windows share the pre-curation revision with the contradiction at index %s', invalidWindow => {
    const { k, accept } = fixture();
    const { record } = accept({ gaps: [null, null], invalidWindows: [invalidWindow] });
    record();
    const before = structuredClone({ lessons: k.lessons, history: k.lessonHistory, observations: k.observedActions });
    record();
    expect({ lessons: k.lessons, history: k.lessonHistory, observations: k.observedActions }).toEqual(before);
    const [, first, second] = k.observedActions!;
    expect(k.observedActions).toHaveLength(3);
    expect([first.result, second.result]).toEqual(invalidWindow === 0 ? ['contradicted', 'confirmed'] : ['confirmed', 'contradicted']);
    expect(first.inputSha256).not.toBe(second.inputSha256);
    expect(first.lesson).toEqual(second.lesson);
    expect(first.lesson.revision).toBe(1);
    expect(k.lessons.find(lesson => lesson.id === first.lesson.id)).toMatchObject({ tier: 'hypothesis', revision: 1 });
    expect(k.lessonHistory?.map(lesson => lesson.id)).toEqual([k.observedActions![0].lesson.id]);
});

test('a different accepted input, substituted saved result or missing claim cannot invent support', () => {
    const { k, accept, work } = fixture();
    const first = accept();
    first.output.summary = 'different';
    first.record();
    const other = accept();
    writeFileSync(other.savedResult.path + '.other', 'unrelated');
    work.technicalReviewWriter!.savedResult.path += '.other';
    other.record();
    delete work.technicalReviewWriter;
    other.record();
    expect(k.observedActions ?? []).toEqual([]);
});
