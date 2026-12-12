import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { digest } from '../../../../server/knowledge/digest';
import { knowledgeSnapshot } from '../../../../server/knowledge/knowledge-snapshot';
import { dispatchExposure, prepareExposure } from '../../../../server/knowledge/lesson-exposure';
import { selectLessons } from '../../../../server/knowledge/lesson-selection';
import { lookupJournal } from '../../../../server/knowledge/lookup/receipts';
import { recordAcceptedKnowledge } from '../../../../server/knowledge/outcomes/accepted';
import { lessonCitation } from '../../../../server/knowledge/outcomes/citation';
import { recordObservedAction, type CheckedMethod } from '../../../../server/knowledge/outcomes/observed';
import { clearUnblockBrief, saveUnblockBrief, unblockBrief } from '../../../../server/knowledge/unblock-brief';
import { assertBriefingScope } from '../../../../server/knowledge/task-briefing';
import type { KnowledgeContext } from '../../../../server/knowledge/context';
import { reactivateLesson, retireLesson } from '../../../../server/knowledge/lesson-commands';
import { knowledgeStore, learningLesson } from '../knowledge-fixture';
import { officeSearch } from '../../../../server/knowledge/retrieval';
import { catalogLine } from '../../../../server/knowledge/lookup/catalog-line';

const method: CheckedMethod = { stage: 'github-implement', purpose: 'implement', when: 'Validating an input.',
    statement: 'Rehash the saved input.', check: 'Compare hashes before requesting a review.' };
const subject = { kind: 'job', id: 'sample' } as const;
const fact = { subject, eventId: 'event', assignmentId: 'first', inputSha256: 'a'.repeat(64), resultSha256: 'b'.repeat(64),
    reason: 'File keys match.', result: 'confirmed' as const, source: 'private-proof' };

test('only an independently checked exact method becomes eligible and replay does not count again', () => {
    const f = knowledgeStore();
    try {
        const knowledge = f.store.state.knowledge!;
        knowledge.enabled = true;
        knowledge.lessons = [learningLesson('similar', { tier: 'hypothesis', statement: method.statement, detail: 'unverified' })];
        const read = () => selectLessons(f.store, { stage: method.stage });
        recordObservedAction(f.store, method, fact);
        recordObservedAction(f.store, method, { ...fact, eventId: 'reopened' });
        expect(knowledge.observedActions).toMatchObject([{ project: 'github:' + f.store.project.repository.toLowerCase(), subject, action: method.statement,
            source: fact.source, offered: false, cited: false, lesson: { revision: 1 } }]);
        expect(knowledge.lessons[0].tier).toBe('hypothesis');
        expect(knowledge.lessonHistory?.[0].tier).toBe('hypothesis');
        expect(read().text).toContain(method.check);
        expect(read().selected[0].revision).toBe(2);
        expect(selectLessons(f.store, { stage: 'github-publish' }).selected).toEqual([]);
        expect(JSON.stringify(knowledgeSnapshot(f.store.project.id, knowledge))).not.toContain(fact.source);
        const issued = read();
        const context = { stores: new Map([[f.store.project.id, f.store]]) } as KnowledgeContext;
        recordObservedAction(f.store, method, { ...fact, assignmentId: 'later', result: 'unknown', reason: 'Missing file.' });
        expect(read().selected).toEqual(issued.selected);
        saveUnblockBrief(knowledge, subject, { known: 'Input missing', decision: 'Await owner', next: 'Verify', at: '', retrospectiveId: 'retro' });
        expect(unblockBrief(knowledge, subject)).toContain('Missing file.');
        recordObservedAction(f.store, method, { ...fact, eventId: 'different', assignmentId: 'different', result: 'contradicted', reason: 'Wrong hash.' });
        expect(read().selected).toEqual([]);
        expect(knowledge.lessonHistory?.at(-1)?.tier).toBe('guidance');
        expect(() => assertBriefingScope(context, f.store.project.id, issued)).not.toThrow();
        const snapshot = JSON.stringify(knowledgeSnapshot(f.store.project.id, knowledge));
        expect(knowledge.observedActions?.map(row => row.reason)).toEqual([fact.reason, 'Missing file.', 'Wrong hash.']);
        for (const row of knowledge.observedActions ?? []) {
            expect(snapshot).not.toContain(row.id);
            expect(snapshot).not.toContain(row.reason);
        }
        expect(snapshot).not.toContain('lessonHistory');
        recordObservedAction(f.store, method, { ...fact, assignmentId: 'retry' });
        expect(read().selected).toEqual([]);
        recordObservedAction(f.store, { ...method, when: 'A separate condition.' }, fact);
        expect(read().selected).toHaveLength(1);
    } finally { f.close(); }
});

test('a later confirmation in the latest event cannot hide its failed check', () => {
    const { store, close } = knowledgeStore();
    try {
        const k = store.state.knowledge!;
        k.enabled = true;
        saveUnblockBrief(k, subject, { known: 'Input differs', decision: 'Await owner', next: 'Verify', at: '', retrospectiveId: 'retro' });
        recordObservedAction(store, method, { ...fact, inputSha256: 'd'.repeat(64), result: 'unknown', reason: 'File missing.' });
        expect(unblockBrief(k, subject)).toContain('File missing.');
        recordObservedAction(store, method, { ...fact, result: 'contradicted', reason: 'Wrong hash.' });
        recordObservedAction(store, method, { ...fact, inputSha256: 'c'.repeat(64) });
        expect(k.observedActions?.map(row => row.result)).toEqual(['unknown', 'contradicted', 'confirmed']);
        expect(unblockBrief(k, subject)).toContain('Independent check contradicted: Wrong hash.');
        expect(unblockBrief(k, subject)).toContain(method.check);
        expect(unblockBrief(k, { ...subject, id: 'other' })).toBe('');
        clearUnblockBrief(k, subject);
        expect(unblockBrief(k, subject)).toBe('');
    } finally { close(); }
});

test.each([true, false])('an ordinary approval survives outside the contradicted stage, separate checked record %s', checked => {
    const { store, close } = knowledgeStore();
    try {
        const k = store.state.knowledge!;
        k.enabled = true;
        if (checked) recordObservedAction(store, method, fact);
        const original = learningLesson('approved', { when: method.when, statement: method.statement, check: method.check, stages: ['implement'] });
        k.lessons.push(structuredClone(original));
        for (let i = 0; i < 2; i++) recordObservedAction(store, method, { ...fact, assignmentId: 'contrary', result: 'contradicted' });
        const failed = k.observedActions!.filter(row => row.result === 'contradicted');
        expect(failed).toHaveLength(1);
        expect(failed[0].lesson.id).toBe(k.lessons[0].id);
        expect(k.lessons.at(-1)).toEqual(original);
        expect(selectLessons(store, { stage: method.stage }).selected).toEqual([]);
        expect(selectLessons(store, { stage: 'github-publish' }).selected.map(item => item.id)).toEqual(['approved']);
        const context = { stores: new Map([[store.project.id, store]]) } as KnowledgeContext;
        expect(officeSearch(context, store.project.id, 'Rehash', 5, method.stage)).toEqual([]);
        expect(officeSearch(context, store.project.id, 'Rehash', 5, 'github-publish')).toHaveLength(1);
        expect(catalogLine(k, { selected: [] }, method.stage)).not.toContain(method.when);
        expect(catalogLine(k, { selected: [] }, 'github-publish')).toContain(method.when);
    } finally { close(); }
});

test('source review checks its own method and preserves identical approved follow-up guidance', () => {
    const { store, close } = knowledgeStore();
    try {
        const k = store.state.knowledge!;
        k.enabled = true;
        const checked = { ...method, stage: 'source-review', purpose: 'maintenance' } as const;
        const approved = learningLesson('approved', { when: method.when, statement: method.statement, check: method.check,
            detail: '', stages: ['maintenance'] });
        const original = structuredClone(approved);
        k.lessons = [approved];
        recordObservedAction(store, checked, fact);
        const [supplied] = selectLessons(store, { stage: checked.stage }).selected;
        expect(supplied.id).not.toBe(approved.id);
        recordObservedAction(store, checked, { ...fact, assignmentId: 'contrary', result: 'contradicted' });
        expect(selectLessons(store, { stage: checked.stage }).selected).toEqual([]);
        expect(selectLessons(store, { stage: 'follow-up' }).selected.map(ref => ref.id)).toEqual(['approved']);
        expect(approved).toEqual(original);
    } finally { close(); }
});

test.each([
    { supplied: false, served: 2, cited: 0, revision: 2, attributed: false, tier: 'guidance' },
    { supplied: false, served: 2, cited: 2, revision: 2, attributed: true, tier: 'guidance' },
    { supplied: true, served: 4, cited: 4, revision: 4, attributed: true, tier: 'hypothesis' },
    { supplied: true, served: 4, cited: 9, revision: 2, attributed: false, tier: 'guidance' },
])('observes the exact accepted revision with lookup revision $served and citation $cited', scenario => {
    const { store, close } = knowledgeStore();
    try {
        const k = store.state.knowledge!;
        k.enabled = true;
        k.lessons = [];
        recordObservedAction(store, method, fact);
        const [lesson] = k.lessons;
        const first = selectLessons(store, { stage: method.stage });
        const assignmentId = randomUUID(), dir = resolve(store.dataRoot, 'sessions', assignmentId);
        mkdirSync(dir, { recursive: true });
        prepareExposure(store, dir, assignmentId, method.stage,
            scenario.supplied ? first : { text: '', selected: [], eligible: [], omitted: [] }, subject);
        dispatchExposure(store, assignmentId);
        const serve = () => {
            const ref = { ...first.selected[0], revision: lesson.revision };
            const journal = lookupJournal(store, dir, assignmentId, method.stage, subject);
            journal.append('lookup', { assignment: assignmentId, index: 1, at: '', outcome: 'served',
                text: 'Lookup result', textSha256: digest('Lookup result'), snapshot: null, technicalStatus: 'unavailable',
                selected: [{ reference: { id: `lesson:project:${ref.id}`, kind: 'lesson', lesson: ref,
                    contentSha256: digest(method.statement) }, excerptSha256: digest(method.statement) }] });
            journal.finish();
        };
        if (scenario.served === 2) serve();
        retireLesson(store, lesson.id);
        reactivateLesson(store, lesson.id);
        if (scenario.served === 4) serve();
        const output = { outcome: 'passed' }, eventId = 'accepted', resultSha256 = digest(JSON.stringify(output));
        recordAcceptedKnowledge(store, subject, 'implement', eventId, output, { assignmentId, subject, stage: 'implement', resultSha256,
            citations: scenario.cited ? [{ reference: lessonCitation({ ...first.selected[0], revision: scenario.cited }), reason: 'Applied the method.' }] : [] });
        recordObservedAction(store, method, { ...fact, assignmentId, eventId, resultSha256, result: 'contradicted' });
        expect(k.observedActions?.at(-1)).toMatchObject({ lesson: { revision: scenario.revision }, cited: scenario.attributed,
            offered: scenario.supplied && scenario.revision === 2 });
        expect(k.exposures?.[0].selected).toEqual(scenario.supplied ? first.selected : []);
        expect(lesson).toMatchObject({ tier: scenario.tier, revision: scenario.tier === 'hypothesis' ? 5 : 4 });
        expect(k.outcomes?.[0]?.lessons[0]?.revision).toBe(scenario.attributed ? scenario.cited : undefined);
    } finally { close(); }
});

test('an independent success never revives manually retired wording', () => {
    const f = knowledgeStore();
    try {
        const k = f.store.state.knowledge!;
        k.enabled = true;
        k.lessons = [];
        recordObservedAction(f.store, method, fact);
        retireLesson(f.store, k.lessons[0].id);
        recordObservedAction(f.store, method, { ...fact, assignmentId: 'again' });
        expect(k.lessons.map(row => row.status)).toEqual(['retired']);
    } finally { f.close(); }
});
