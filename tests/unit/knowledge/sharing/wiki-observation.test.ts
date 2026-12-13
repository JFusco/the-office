import { expect, test } from 'vitest';
import { digest } from '../../../../server/store/readback-evidence';
import { observeWikiRepair, rememberWikiRepair } from '../../../../server/knowledge/sharing/wiki-observation';
import { repair } from './fixture';
import { knowledgeSnapshot } from '../../../../server/knowledge/knowledge-snapshot';
import { reactivateLesson, retireLesson } from '../../../../server/knowledge/lesson-commands';
import { recordAcceptedKnowledge } from '../../../../server/knowledge/outcomes/accepted';
import { committedProofs } from '../../../../server/knowledge/sharing/committed-proof';
import { wikiRepair } from '../../../../server/knowledge/sharing/methods';

test('a missing job list preserves pending checks without credit until the job returns', async () => {
    const f = repair(18);
    const coordination = f.store.state.coordination!;
    const jobs = coordination.jobs!;
    const prior = structuredClone(f.local.wikiCandidates);
    delete coordination.jobs;
    rememberWikiRepair(f.store, jobs[0].id, 'later', jobs[0].steps.at(-1)!.result);
    await f.observe();
    expect(f.local.wikiCandidates).toEqual(prior);
    expect(f.local.observedActions).toBeUndefined();
    coordination.jobs = jobs;
    await f.observe();
    expect(f.local.observedActions).toHaveLength(1);
});

test('a poll can never credit a historical job without a fresh acceptance marker', async () => {
    const f = repair(17);
    expect(f.local.wikiCandidates).toHaveLength(1);
    expect(knowledgeSnapshot(f.store.project.id, f.local)?.wikiCandidates).toBeUndefined();
    delete f.local.wikiCandidates;
    await f.observe();
    expect(f.local.observedActions).toBeUndefined();
});

test('an uncited approved repair is observed only once with a sealed worker and a successful matching run', async () => {
    const f = repair(10);
    f.run.conclusion = 'failure';
    await f.observe();
    expect(f.local.observedActions).toBeUndefined();
    f.run.conclusion = 'success';
    await f.observe();
    await f.observe();
    expect(f.local.observedActions).toMatchObject([{ result: 'confirmed', cited: false, offered: false,
        corroboration: { repository: 10, workflow: 1010 } }]);
    expect(f.local.lessons[0]).toMatchObject({ checkedStage: 'github-update-base', tier: 'guidance' });
});

test('partial, mismatched, stale and superseded evidence stays unknown', async () => {
    const f = repair(11);
    f.store.state.github!.runs.push({ ...f.run, attempt: 2, status: 'queued', conclusion: '' });
    await f.observe();
    f.store.state.github!.runs.pop();
    await observeWikiRepair(f.store, async (...args) => {
        const value = await f.execute(...args);
        f.run.status = 'in_progress';
        return value;
    });
    f.run.status = 'completed';
    f.save('result.json', {});
    await f.observe();
    expect(f.local.observedActions).toBeUndefined();
});

test.each([undefined, 0, -1, 1.5, Number.MAX_SAFE_INTEGER + 1])(
    'an incomplete workflow identity cannot establish proof (%s)', async workflowId => {
        const f = repair(13), validId = f.run.workflowId;
        f.run.workflowId = workflowId;
        const successor = { ...f.run, workflowId: validId, id: f.run.id + 1, conclusion: 'failure' };
        f.store.state.github!.runs.push(successor);
        await f.observe();
        expect(f.local.observedActions).toBeUndefined();
        f.run.workflowId = validId;
        await f.observe();
        expect(f.local.observedActions).toBeUndefined();
        successor.head = 'a'.repeat(40);
        await f.observe();
        expect(committedProofs(f.store, wikiRepair)).toHaveLength(1);
    });

test('the assignment must still belong to this project', async () => {
    const f = repair(12);
    f.save('assignment.json', { work: { projectId: 'foreign' } });
    await f.observe();
    expect(f.local.observedActions).toBeUndefined();
});

test.each(['head', 'branch'] as const)('a saved assignment must match the accepted candidate %s', async field => {
    const f = repair(19), candidate = { head: f.merge.first, branch: f.record.branch };
    f.assign({ ...candidate, [field]: 'a'.repeat(40) });
    await f.observe();
    expect(f.local.observedActions).toBeUndefined();
    f.assign(candidate);
    await f.observe();
    expect(f.local.observedActions).toHaveLength(1);
});

test('a conflicting assignment introduced during Git reads prevents credit', async () => {
    const f = repair(20);
    f.assign({ head: f.merge.first, branch: f.record.branch });
    await observeWikiRepair(f.store, async (...args) => {
        const output = await f.execute(...args);
        f.assign({ head: f.merge.first, branch: 'another-branch' });
        return output;
    });
    expect(f.local.observedActions).toBeUndefined();
    expect(f.local.wikiCandidates).toHaveLength(1);
});

test('another acceptance or workflow attempt cannot replay support for the same assignment', async () => {
    const f = repair(28);
    const marker = structuredClone(f.local.wikiCandidates![0]);
    const accept = (eventId: string) => f.store.transaction(() => recordAcceptedKnowledge(f.store,
        { kind: 'job', id: f.record.id }, 'update-base', eventId, f.record.steps.at(-1)!.result));
    await f.observe();
    const original = structuredClone(f.local.observedActions);
    expect(committedProofs(f.store, wikiRepair)).toHaveLength(1);
    accept('another-event');
    expect(f.local.wikiCandidates).toEqual([]);
    // A marker retained by an interrupted poll must also be safe to consume.
    f.local.wikiCandidates = [{ ...marker, eventId: 'another-event' }];
    f.run.attempt++;
    await f.observe();
    expect(f.local.observedActions).toEqual(original);
    expect(f.local.wikiCandidates).toEqual([]);

    const lessonId = f.local.lessons[0].id;
    retireLesson(f.store, lessonId);
    reactivateLesson(f.store, lessonId);
    accept('after-reactivation');
    f.run.attempt++;
    await f.observe();
    expect(f.local.observedActions).toEqual(original);
    expect(f.local.wikiCandidates).toEqual([]);
    expect(committedProofs(f.store, wikiRepair)).toEqual([]);
});

test.each([false, true])('a second sealed writer cannot reuse the same proof (replacement job %s)', async replace => {
    const f = repair(80);
    const marker = structuredClone(f.local.wikiCandidates![0]);
    await f.observe();
    const history = structuredClone(f.local.observedActions);
    expect(history).toHaveLength(1);
    const job = replace ? { ...structuredClone(f.record), id: crypto.randomUUID() } : f.record;
    f.store.state.coordination!.jobs = [job];
    const accept = (eventId: string) => {
        const step = job.steps.at(-1)!;
        step.workerId = f.issueWriter(job).work.id;
        expect(step.workerId).not.toBe(f.work.id);
        f.store.transaction(() => recordAcceptedKnowledge(f.store,
            { kind: 'job', id: job.id }, 'update-base', eventId, step.result));
    };
    accept('second-writer');
    expect(f.local.wikiCandidates).toEqual([]);
    await f.observe();
    expect(f.local.observedActions).toEqual(history);
    retireLesson(f.store, f.local.lessons[0].id);
    reactivateLesson(f.store, f.local.lessons[0].id);
    accept('after-reactivation');
    expect(f.local.wikiCandidates).toEqual([]);
    f.local.wikiCandidates = [{ ...marker, jobId: job.id, eventId: 'after-reactivation' }];
    await f.observe();
    expect(f.local.wikiCandidates).toEqual([]);
    expect(f.local.observedActions).toEqual(history);
    expect(committedProofs(f.store, wikiRepair)).toEqual([]);

    const fresh = repair(81);
    job.head = f.run.head = fresh.merge.head;
    job.candidateBase = fresh.merge.ancestor;
    job.steps[0].result.commit = fresh.merge.first;
    job.steps[1].result.commit = job.head;
    f.run.comparison!.base = fresh.merge.base;
    accept('copied-run');
    await observeWikiRepair(f.store, fresh.execute);
    expect(f.local.observedActions).toEqual(history);
    expect(f.local.wikiCandidates).toEqual([]);
    f.run.id = fresh.run.id;
    f.run.url = 'https://github.com/' + f.store.project.repository + '/actions/runs/' + f.run.id;
    accept('fresh-merge');
    await observeWikiRepair(f.store, fresh.execute);
    expect(f.local.observedActions).toHaveLength(2);
    expect(committedProofs(f.store, wikiRepair)).toMatchObject([{ workflow: f.run.id }]);
});

test('a bound writer needs the same assignment, work log and sealed route before and after Git reads', async () => {
    const f = repair(82);
    const binding = { head: f.merge.first, branch: f.record.branch, route: { stage: 'update-base', job: f.record.id } };
    const route = digest(binding), changed = { ...binding, branch: 'other' };
    const pending = async () => {
        await f.observe();
        expect(f.local.observedActions).toBeUndefined();
        expect(f.local.wikiCandidates).toHaveLength(1);
    };
    f.work.quotaWriter = true;
    f.record.steps.at(-1)!.quotaWriter = true;
    for (const wrong of [
        { ...binding, route: { ...binding.route, stage: 'implement' } },
        { ...binding, head: f.merge.head },
        changed,
        { ...binding, route: { ...binding.route, acceptedHead: f.merge.head } },
    ]) {
        const wrongRoute = digest(wrong);
        f.assign(undefined, wrong);
        f.work.writerRouteSha256 = wrongRoute;
        f.seal(wrongRoute);
        await pending();
        expect(committedProofs(f.store, wikiRepair)).toEqual([]);
    }
    f.assign();
    f.work.writerRouteSha256 = route;
    f.seal(route);
    await pending();
    f.assign(undefined, changed);
    await pending();
    f.assign(undefined, binding);
    f.seal(digest(changed));
    await pending();
    f.seal(route);
    delete f.work.writerRouteSha256;
    await pending();
    f.work.writerRouteSha256 = route;
    await observeWikiRepair(f.store, async (...args) => {
        const output = await f.execute(...args);
        f.assign(undefined, changed);
        return output;
    });
    expect(f.local.observedActions).toBeUndefined();
    expect(f.local.wikiCandidates).toHaveLength(1);
    f.assign(undefined, binding);
    await f.observe();
    expect(f.local.observedActions).toMatchObject([{ result: 'confirmed', assignmentId: f.work.id }]);
});

test.each(['work log', 'accepted step'])('a quota writer identified by the %s needs route evidence', async marker => {
    const f = repair(83);
    if (marker === 'work log') f.work.quotaWriter = true;
    else f.record.steps.at(-1)!.quotaWriter = true;
    await f.observe();
    expect(f.local.observedActions).toBeUndefined();
    expect(committedProofs(f.store, wikiRepair)).toEqual([]);
});

test.each(['', '120000 blob ' + 'a'.repeat(40) + '\twiki/link.md\0'])(
    'an empty or unsupported tree consumes the candidate without observing an action (%j)', async records => {
        const f = repair(29);
        await observeWikiRepair(f.store, (...args) =>
            args[1][2] === 'ls-tree' && args[1].includes(f.merge.ancestor) ? Promise.resolve(records) : f.execute(...args));
        expect(f.local.wikiCandidates).toEqual([]);
        expect(f.local.observedActions).toBeUndefined();
    });

test('retry unavailable Git reads, consume unrelated updates and signal a committed result synchronously', async () => {
    const f = repair(14), unrelated = repair(15), signals: number[] = [];
    const afterCommit = () => {
        expect(f.store.db.isTransaction).toBe(false);
        signals.push(f.local.observedActions!.length);
    };
    await observeWikiRepair(f.store, async () => { throw Error('unavailable'); }, afterCommit);
    expect(f.local.wikiCandidates).toHaveLength(1);
    unrelated.trees.get(unrelated.merge.first)!.delete('wiki/left.md');
    await observeWikiRepair(unrelated.store, unrelated.execute, afterCommit);
    expect(unrelated.local.wikiCandidates).toEqual([]);
    expect(unrelated.local.observedActions).toBeUndefined();
    await observeWikiRepair(f.store, f.execute, afterCommit);
    await observeWikiRepair(f.store, f.execute, afterCommit);
    expect(signals).toEqual([1]);
});
