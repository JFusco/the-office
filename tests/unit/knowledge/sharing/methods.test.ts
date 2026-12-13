import { expect, test } from 'vitest';
import { currentMethod, wikiRepair } from '../../../../server/knowledge/sharing/methods';
import { methodKey, recordObservedActions } from '../../../../server/knowledge/outcomes/observed';
import { committedProofs } from '../../../../server/knowledge/sharing/committed-proof';
import { reactivateLesson, retireLesson } from '../../../../server/knowledge/lesson-commands';
import { selectLessons } from '../../../../server/knowledge/lesson-selection';
import { digest } from '../../../../server/store/readback-evidence';
import { repair } from './fixture';

test('eligibility requires the registered action, conditions, stage, check and current version', async () => {
    const f = repair(31);
    await f.observe();
    const [lesson] = f.local.lessons;
    expect(currentMethod(lesson, wikiRepair)).toBe(true);
    for (const change of [{ when: 'general' }, { check: 'skip validation' }, { checkedStage: 'review' },
        { detail: 'release marker' }, { paths: ['private'] }, { checkedMethod: undefined }, { checkedProject: undefined }])
        expect(currentMethod({ ...lesson, ...change }, wikiRepair)).toBe(false);
    expect(methodKey({ ...wikiRepair, registered: { ...wikiRepair.registered, version: '2' } })).not.toBe(methodKey(wikiRepair));
});

test('the recorder rejects a reused input, merge head or provider run under a replacement assignment', async () => {
    const f = repair(34);
    await f.observe();
    const original = structuredClone(f.local.observedActions!);
    const [initial] = original, proof = initial.corroboration!;
    const input = { inputSha256: digest('other merge'), result: 'confirmed' as const, reason: 'Synthetic check.' };
    const other = { ...proof, workflow: proof.workflow + 1, head: input.inputSha256.slice(0, 40) };
    f.store.transaction(() => recordObservedActions(f.store, wikiRepair, {
        assignmentId: 'another-worker', subject: { kind: 'job', id: 'another-job' },
        eventId: 'another-event', resultSha256: digest('another result'),
    }, [
        { ...input, inputSha256: initial.inputSha256, corroboration: other },
        { ...input, corroboration: { ...other, head: proof.head } },
        { ...input, corroboration: { ...other, workflow: proof.workflow, attempt: 2 } },
    ]));
    expect(f.local.observedActions).toEqual(original);
});

test('mixed checks retain the assigned revision and a reviewed suspension still needs fresh confirmation', async () => {
    const f = repair(33);
    await f.observe();
    const [initial] = f.local.observedActions!, [lesson] = f.local.lessons;
    const selected = () => selectLessons(f.store, { stage: wikiRepair.stage }).selected;
    const check = (workflow: number, failure?: 'local') => {
        const inputSha256 = digest([workflow]);
        const corroboration = { ...initial.corroboration!, workflow, head: inputSha256.slice(0, 40), failure };
        return { inputSha256, corroboration,
            result: failure ? 'contradicted' as const : 'confirmed' as const, reason: 'Synthetic workflow check.' };
    };
    const observe = (assignmentId: string, inputs: ReturnType<typeof check>[]) => f.store.transaction(() =>
        recordObservedActions(f.store, wikiRepair, { assignmentId, subject: initial.subject,
            eventId: 'event-' + assignmentId, resultSha256: initial.resultSha256 }, inputs));
    const mixed = [check(2041, 'local'), check(2042)];
    observe('mixed', mixed);
    expect(f.local.observedActions?.slice(1)).toMatchObject([
        { lesson: { revision: 2 }, result: 'contradicted', corroboration: { workflow: 2041 } },
        { lesson: { revision: 2 }, result: 'confirmed', corroboration: { workflow: 2042 } },
    ]);
    expect(lesson).toMatchObject({ tier: 'hypothesis', revision: 3 });
    expect(committedProofs(f.store, wikiRepair)).toEqual([]);
    retireLesson(f.store, lesson.id);
    reactivateLesson(f.store, lesson.id);
    observe('mixed', mixed);
    expect(f.local.observedActions).toHaveLength(3);
    expect(selected()).toEqual([]);
    observe('rechecked', [check(2043)]);
    expect(selected()).toEqual([{ id: lesson.id, scope: 'project', revision: 6 }]);
    expect(committedProofs(f.store, wikiRepair)).toMatchObject([{ workflow: 2043 }]);
});
