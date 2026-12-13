import { expect, test } from 'vitest';
import { reactivateLesson, retireLesson } from '../../../../server/knowledge/lesson-commands';
import { committedProofs, independentPair } from '../../../../server/knowledge/sharing/committed-proof';
import { corroborationSource } from '../../../../server/knowledge/outcomes/observed';
import { wikiRepair } from '../../../../server/knowledge/sharing/methods';
import { repair } from './fixture';

test('a pending transaction, stale revision and mutable uncommitted correction cannot authorize promotion', async () => {
    const f = repair(21);
    await f.observe();
    const read = () => committedProofs(f.store, wikiRepair);
    expect(read()).toHaveLength(1);
    f.store.transaction(() => expect(read()).toHaveLength(0));
    f.local.lessons[0].revision++;
    expect(read()).toHaveLength(0);
    f.local.lessons[0].revision--;
    f.local.observedActions![0].action = 'updated';
    expect(read()).toHaveLength(0);
});

test('reject aliases, repeated jobs, cloned inputs and copied reports even when a project name differs', async () => {
    const a = repair(22), alias = repair(23, { repository: 22 }), copy = repair(24, { change: 22 });
    const replay = repair(25, { workflow: 1022 }), real = repair(26);
    for (const fixture of [a, alias, copy, replay, real]) await fixture.observe();
    const proofs = (fixture: typeof a) => committedProofs(fixture.store, wikiRepair);
    for (const fixture of [a, alias, copy, replay])
        expect(independentPair([...proofs(a), ...proofs(fixture)])).toEqual([]);
    expect(independentPair([...proofs(a), ...proofs(real)])).toHaveLength(2);

    alias.local.observedActions![0].corroboration!.repository = 23;
    alias.store.save();
    copy.local.observedActions![0].corroboration!.change = 'a'.repeat(64);
    copy.store.save();
    for (const fixture of [alias, copy]) {
        expect(proofs(fixture)).toEqual([]);
        expect(independentPair([...proofs(a), ...proofs(fixture)])).toEqual([]);
    }
    real.local.observedActions = structuredClone(a.local.observedActions);
    real.store.save();
    expect(proofs(real)).toEqual([]);
});

test('a replay cannot count against a different workflow identity', async () => {
    const f = repair(27);
    await f.observe();
    f.local.observedActions![0].corroboration!.workflow++;
    f.store.save();
    expect(committedProofs(f.store, wikiRepair)).toEqual([]);
});

test('the checked guidance, its retained revision and a failed check must belong to the proving repository', async () => {
    const f = repair(30), broken = repair(32, { fault: 'shared' });
    await f.observe();
    await broken.observe();
    const read = () => committedProofs(f.store, wikiRepair);
    const [lesson] = f.local.lessons, [prior] = f.local.lessonHistory!;
    const canonical = 'github:' + f.store.project.repository;
    expect(lesson.checkedProject).toBe(canonical);
    expect(prior.checkedProject).toBe(canonical);
    f.store.project.repository = '  ' + f.store.project.repository.toUpperCase() + '.git  ';
    expect(read()).toHaveLength(1);
    prior.checkedProject = 'github:example/other';
    expect(read()).toEqual([]);
    prior.checkedProject = canonical;
    delete lesson.checkedProject;
    f.store.save();
    lesson.checkedProject = canonical;
    expect(read()).toEqual([]);
    expect(committedProofs(broken.store, wikiRepair)).toMatchObject([{ sharedFailure: true }]);
    broken.local.lessons[0].checkedProject = canonical;
    expect(committedProofs(broken.store, wikiRepair)).toEqual([]);
});

test('persisted proof cannot be moved to a different accepted result or a reactivated revision', async () => {
    const f = repair(75);
    await f.observe();
    const [row] = f.local.observedActions!, [lesson] = f.local.lessons;
    const read = () => committedProofs(f.store, wikiRepair);
    const original = structuredClone(row);
    expect(row.lesson.revision).toBe(1);
    expect(lesson.revision).toBe(2);
    expect(read()).toHaveLength(1);
    row.resultSha256 = '0'.repeat(64);
    f.store.save();
    expect(read()).toEqual([]);
    row.resultSha256 = original.resultSha256;
    f.store.save();
    expect(read()).toHaveLength(1);
    retireLesson(f.store, lesson.id);
    reactivateLesson(f.store, lesson.id);
    expect(read()).toEqual([]);
    row.lesson.revision = lesson.revision;
    f.store.save();
    expect(read()).toEqual([]);
});

test('another head does not revoke a success, and a later workflow failure cannot erase a shared contradiction', async () => {
    const a = repair(76), broken = repair(77, { fault: 'shared' });
    await a.observe();
    await broken.observe();
    a.store.state.github!.runs = [{ ...a.run, head: 'a'.repeat(40), id: a.run.id + 500, conclusion: 'failure' }];
    broken.store.state.github!.runs = [{ ...broken.run, attempt: 2, conclusion: 'failure' }];
    retireLesson(broken.store, broken.local.lessons[0].id);
    expect(committedProofs(a.store, wikiRepair)).toMatchObject([{ sharedFailure: false }]);
    expect(committedProofs(broken.store, wikiRepair)).toMatchObject([{ sharedFailure: true }]);
});

test('a historical incomplete workflow identity cannot contribute positive credit or erase a shared failure', async () => {
    const f = repair(88), broken = repair(89, { fault: 'shared' });
    await f.observe();
    await broken.observe();
    expect(committedProofs(f.store, wikiRepair)).toHaveLength(1);
    f.store.state.github!.runs = [{ ...f.run, id: f.run.id + 1, conclusion: 'failure' }];
    expect(committedProofs(f.store, wikiRepair)).toEqual([]);
    for (const entry of [f, broken]) {
        const [row] = entry.local.observedActions!;
        const proof = row.corroboration!;
        delete proof.workflowId;
        row.source = corroborationSource(row.inputSha256, proof, row.resultSha256, row.lesson);
        entry.store.save();
    }
    expect(committedProofs(f.store, wikiRepair)).toEqual([]);
    expect(committedProofs(broken.store, wikiRepair)).toMatchObject([{ sharedFailure: true }]);
});
