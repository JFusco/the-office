import { afterEach, expect, test, vi } from 'vitest';
import { scheduledLessonCoverage, recheckLessonCoverage } from '../../../server/knowledge/scheduled-lesson-coverage';
import { approvedGap, coverageGuidance } from '../../../server/knowledge/filing-eligibility';
import { fileLessonIssue } from '../../../server/knowledge/file-lesson-issue';
import { knowledgeSnapshot } from '../../../server/knowledge/knowledge-snapshot';
import { verifyCitation } from '../../../server/knowledge/coverage-source';
import { checkedProjectKey } from '../../../server/knowledge/lesson-for-project';
import { wikiRepair } from '../../../server/knowledge/sharing/methods';
import type { KnowledgeRunner } from '../../../server/knowledge/run-retrospective';
import type { command } from '../../../server/workers/process';
import { knowledgeStore, learningLesson } from './knowledge-fixture';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(close => close()));
const quote = 'return checkFirstInstall();';
const result = { verdict: 'gap', observed: 'A generated file drifted on update.', existing: 'The guide covers new installs.',
    conclusion: 'Updates skip the version check.', evidenceRef: 'drift', path: 'scripts/check.mjs', line: 2, quote };

function fixture() {
    const { store, advance, close } = knowledgeStore();
    cleanup.push(close);
    const lesson = learningLesson('test', { repositoryInstruction: { status: 'proposed' },
        evidence: [{ kind: 'finding', ref: 'drift', url: '', detail: 'A version drifted.' }] });
    const state = store.state.knowledge!;
    state.enabled = true;
    state.lessons = [lesson, learningLesson('existing')];
    const answers = { ...result }, provider = { head: 'a'.repeat(40), issues: '[[]]' };
    const read = vi.fn(async (name: string, args: string[], options: { readOnly?: boolean }) => {
        expect(name).toBe('gh');
        expect(options.readOnly).toBe(true);
        if (args[1].includes('/commits/')) return provider.head;
        if (args[1].includes('/issues?')) return provider.issues;
        if (args[1].includes('/contents/')) return JSON.stringify({ path: result.path, type: 'file', encoding: 'base64', content: Buffer.from('\n' + quote).toString('base64') });
        throw Error('Unexpected provider call');
    });
    const execute = read as unknown as typeof command;
    const model = vi.fn(async (_prompt: string) => answers);
    const queue = () => scheduledLessonCoverage(store, model as unknown as KnowledgeRunner, execute);
    const review = () => lesson.repositoryInstruction!.coverage!;
    const promptData = () => JSON.parse(model.mock.lastCall![0].split('\n').at(-1)!);
    return { store, lesson, state, advance, model, read, queue, review, answers, provider, execute, promptData };
}

test('Harper reviews once, cites actual evidence and pinned source, and the check confers no filing authority', async () => {
    const f = fixture();
    const work = f.queue()[0];
    expect(work.claimEligible!()).toBe(true);
    await work.execute();
    expect(f.model).toHaveBeenCalledWith(expect.stringContaining('Guidance existing'), expect.anything(), expect.objectContaining({ readOnly: true }));
    expect(f.queue()).toHaveLength(0);
    expect(f.review()).toMatchObject({ verdict: 'gap', observed: result.observed, existing: result.existing, conclusion: result.conclusion, line: 2 });
    expect(f.review()).not.toHaveProperty('quote');
    expect(f.store.state.coordination!.requests ?? []).toHaveLength(0);
    expect(approvedGap(f.store, f.lesson, f.review().id)).toBe(f.review());
    expect(() => approvedGap(f.store, f.lesson, 'other')).toThrow();
    f.state.lessons[1].statement = 'Updates are checked during setup';
    expect(() => approvedGap(f.store, f.lesson, f.review().id)).toThrow();
    expect(knowledgeSnapshot('brain', f.state)!.lessons[0].repositoryInstruction!.coverage!.verdict).toBe('unknown');
    expect(f.review().verdict).toBe('gap');
});

test.each([{ verdict: 'covered' }, { verdict: 'unknown' }, { evidenceRef: 'other' }, { quote: 'return checkUpdates();' }, { conclusion: ' ' }, { path: '../path' }])('no filing for %j', async update => {
    const f = fixture();
    Object.assign(f.answers, update);
    await f.queue()[0].execute();
    expect(f.review().verdict).not.toBe('gap');
    await expect(fileLessonIssue(f.store, f.execute, f.lesson.id, 1)).rejects.toThrow(/evidence/);
    expect(f.queue()).toHaveLength(0);
    expect(f.lesson.status).toBe('active');
    recheckLessonCoverage(f.store, f.lesson.id, 1, f.review().id);
    expect(f.queue()).toHaveLength(1);
});
test('declined or changed suggestions cannot accept late model results, and the daily cap and pause apply', async () => {
    const f = fixture();
    f.state.enabled = false;
    expect(f.queue()).toHaveLength(0);
    f.state.enabled = true;
    f.state.learningAttempts = { '2026-11-06': 8 };
    expect(f.queue()).toHaveLength(0);
    f.state.learningAttempts = {};
    f.model.mockImplementationOnce(async () => { f.lesson.repositoryInstruction!.status = 'declined'; return result; });
    await f.queue()[0].execute();
    expect(f.review().verdict).not.toBe('gap');
    expect(f.queue()).toHaveLength(0);
});
test('duplicate work, partial inventory and stale evidence cannot lead to creation', async () => {
    for (const issues of ['[]', JSON.stringify([[{ number: 3, state: 'closed', html_url: 'https://github.com/JFusco/brain/issues/3', title: 'Guidance test', body: 'Guidance test' }]])]) {
        const f = fixture();
        f.provider.issues = issues;
        await f.queue()[0].execute();
        expect(f.review().verdict).toBe('unknown');
    }
    const f = fixture();
    await expect(fileLessonIssue(f.store, f.execute, f.lesson.id, 1)).rejects.toThrow(/evidence/);
    expect(f.read).not.toHaveBeenCalled();
    expect(await verifyCitation(f.store, f.execute, f.provider.head, '../private', 1, quote)).toBe(false);
    await f.queue()[0].execute();
    f.provider.head = 'b'.repeat(40);
    await expect(fileLessonIssue(f.store, f.execute, f.lesson.id, 1)).rejects.toThrow(/Repository changed/);
    f.advance(86400000);
    expect(() => approvedGap(f.store, f.lesson, f.review().id)).toThrow();
    expect(f.store.getEffect('lesson-issue:test')).toBeFalsy();
});
test('Harper ignores a foreign method and pauses before model admission after the first read', async () => {
    const f = fixture();
    f.state.lessons[1].checkedProject = 'github:other/repo';
    f.state.lessons[1].checkedStage = 'implement';
    f.read.mockImplementationOnce(async () => { f.store.state.paused = true; return f.provider.head; });
    await f.queue()[0].execute();
    expect(f.model).not.toHaveBeenCalled();
    expect(f.review().verdict).toBe('unknown');
    f.store.state.paused = false;
    recheckLessonCoverage(f.store, f.lesson.id, 1, f.review().id);
    await f.queue()[0].execute();
    expect(f.model).toHaveBeenCalledWith(expect.not.stringContaining('Guidance existing'), expect.anything(), expect.anything());
    expect(f.review().verdict).toBe('gap');
    f.state.stageExceptions = [{ id: f.lesson.id, revision: 1, project: 'github:jfusco/brain', stage: 'review' }];
    expect(() => approvedGap(f.store, f.lesson, f.review().id)).toThrow();
});

test('a local contradiction invalidates coverage and excludes only the affected Office advice stage', async () => {
    const f = fixture(), project = checkedProjectKey(f.store.project)!;
    const { when, statement, check, stage, purpose, registered } = wikiRepair;
    const approval = learningLesson('office-approved', { scope: 'office', when, statement, check, stages: [purpose] });
    f.state.officeLessons = [approval];
    await f.queue()[0].execute();
    const review = f.review();
    expect(approvedGap(f.store, f.lesson, review.id)).toBe(review);
    expect(f.promptData().guidance.guidance).toContainEqual(expect.objectContaining({ statement, stages: [purpose], excluded: [] }));

    f.state.observedActions = [{
        id: 'observation', project, subject: { kind: 'job', id: 'fixture-job' }, stage,
        assignmentId: 'fixture-assignment', resultSha256: 'b'.repeat(64), eventId: 'fixture-event',
        at: f.store.clock.now().toISOString(), inputSha256: 'c'.repeat(64),
        lesson: { scope: approval.scope, id: approval.id, revision: approval.revision },
        method: registered.family, conditions: when, action: statement, check, offered: true, cited: false,
        result: 'contradicted', reason: 'Local failure', source: 'private synthetic observation',
        corroboration: { repository: 1, workflow: 2, attempt: 1, head: f.provider.head, change: '3', ...registered, failure: 'local' },
    }];
    expect(() => approvedGap(f.store, f.lesson, review.id)).toThrow(/fresh evidence/);
    expect(knowledgeSnapshot(f.store.project.id, f.state, project)!.lessons[0].repositoryInstruction!.coverage!.verdict).toBe('unknown');
    expect(coverageGuidance(f.state, f.lesson, 'github:other/repo').guidance)
        .toContainEqual(expect.objectContaining({ statement, stages: [purpose], excluded: [] }));

    recheckLessonCoverage(f.store, f.lesson.id, 1, review.id);
    await f.queue()[0].execute();
    expect(f.promptData().guidance.guidance).toEqual(expect.arrayContaining([
        expect.objectContaining({ statement, stages: [purpose], excluded: [stage] }),
        expect.objectContaining({ statement: 'Guidance existing', stages: ['review'], excluded: [] }),
    ]));
    expect(f.model.mock.lastCall![0]).not.toContain('private synthetic observation');
    expect(approvedGap(f.store, f.lesson, f.review().id)).toBe(f.review());
});

test('a related filing during the first target read prevents model admission', async () => {
    const f = fixture();
    const related = learningLesson('related', { statement: f.lesson.statement, repositoryInstruction: { status: 'proposed' } });
    f.state.lessons.push(related);
    f.read.mockImplementationOnce(async () => {
        related.repositoryInstruction = { status: 'filed', issueUrl: 'https://github.com/' + f.store.project.repository + '/issues/4' };
        return f.provider.head;
    });
    await f.queue()[0].execute();
    expect(f.model).not.toHaveBeenCalled();
    expect(f.read).toHaveBeenCalledTimes(1);
    expect(f.review()).toMatchObject({ verdict: 'unknown', conclusion: expect.stringContaining('Related lesson already filed') });
    expect(f.store.state.coordination!.requests ?? []).toHaveLength(0);
    expect(f.store.db.prepare('SELECT id FROM effects').all()).toHaveLength(0);

    related.repositoryInstruction = { status: 'proposed' };
    recheckLessonCoverage(f.store, f.lesson.id, 1, f.review().id);
    await f.queue()[0].execute();
    expect(f.model).toHaveBeenCalledTimes(1);
    expect(f.review().verdict).toBe('gap');
});

test.each([
    { stages: ['review'] as const, checkedStage: undefined },
    { stages: ['implement'] as const, checkedStage: undefined },
    { stages: ['implement'] as const, checkedStage: 'github-implement' },
])('Harper receives the proposal stage scope and exclusions (%j)', async ({ stages, checkedStage }) => {
    const f = fixture(), project = checkedProjectKey(f.store.project)!;
    f.lesson.stages = [...stages];
    if (checkedStage) {
        f.lesson.checkedStage = checkedStage;
        f.lesson.checkedProject = project;
    }
    f.state.stageExceptions = [{ id: f.lesson.id, revision: 1, project, stage: 'github-review' }];
    await f.queue()[0].execute();
    const { lesson, guidance } = f.promptData();
    expect(lesson.stages).toEqual(stages);
    expect(lesson.checkedStage).toBe(checkedStage);
    expect(guidance.excluded).toEqual(['github-review']);
    expect(guidance.guidance).toContainEqual(expect.objectContaining({ statement: 'Guidance existing', stages: ['review'], excluded: [] }));
});
