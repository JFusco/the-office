import { expect, test } from 'vitest';
import { instructionConflict, linkInstruction, checkInstructionInventory } from '../../../server/knowledge/instruction-coverage';
import { acceptRetrospective } from '../../../server/knowledge/accept-retrospective';
import { lessonIssueBody } from '../../../server/knowledge/file-lesson-issue';
import { declineLessonIssue } from '../../../server/knowledge/lesson-commands';
import type { Store } from '../../../server/store/store';
import { knowledgeStore, learningLesson } from './knowledge-fixture';

test('near matches preserve both linked sources and leave scope and authority unchanged', () => {
    const f = knowledgeStore();
    try {
        const store = f.store, repo = store.project.repository, knowledge = store.state.knowledge!;
        const first = learningLesson('first', { statement: 'Preserve the Markdown documents and rebuild the wiki with scripts/docs/build.cjs.',
            repositoryInstruction: { status: 'filed', issueUrl: 'https://github.com/' + repo + '/issues/7' },
            evidence: [{ kind: 'job', ref: '1', detail: 'first', url: '' }] });
        const next = learningLesson('next', { statement: 'Run scripts/docs/build.cjs to rebuild the wiki from all Markdown sources.',
            sourceRetrospectiveId: 'another', repositoryInstruction: { status: 'proposed' }, evidence: [{ kind: 'job', ref: '2', detail: 'second', url: '' }] });
        knowledge.lessons = [first];
        for (let i = 0; i < 2; i++) linkInstruction(store, next);
        expect(first.repositoryInstruction?.related).toEqual([{ source: 'another', revision: 1, evidence: next.evidence }]);
        expect(first.evidence[0].ref).toBe('1');
        expect(next.repositoryInstruction?.status).toBe('proposed');
        expect(instructionConflict(store, next)).toContain('/issues/7');
        expect(instructionConflict(store, { ...next, paths: ['other'] })).toBeUndefined();
    } finally { f.close(); }
});

test('existing open PRs, closed issues, installed rules and partial reads require coverage review', () => {
    const f = knowledgeStore();
    try {
        const repo = f.store.project.repository, lesson = learningLesson('catalog', {
            statement: 'Regenerate the catalog with pnpm wiki before committing',
        });
        const row = { title: lesson.statement, body: null, html_url: 'https://github.com/' + repo + '/issues/3', number: 3, state: 'closed' };
        expect(() => checkInstructionInventory(repo, lesson, [row])).toThrow(/coverage/);
        expect(() => checkInstructionInventory(repo, lesson, [{ ...row, pull_request: {}, state: 'open', html_url: row.html_url.replace('issues', 'pull') }])).toThrow(/coverage/);
        expect(() => checkInstructionInventory(repo, lesson, [{ ...row, number: 8 }])).toThrow(/Incomplete/);
        const reordered = { ...row, title: 'Before committing regenerate the catalog with pnpm wiki', body: 'See scripts/docs/build.cjs.' };
        expect(() => checkInstructionInventory(repo, lesson, [reordered])).toThrow(/coverage/);
        const { body, ...omitted } = { ...row, title: 'Unrelated issue' };
        expect(() => checkInstructionInventory(repo, lesson, [omitted as typeof row])).toThrow(/Incomplete/);
        expect(() => checkInstructionInventory(repo, lesson, [{ ...omitted, body: 9 } as unknown as typeof row])).toThrow(/Incomplete/);
        expect(() => checkInstructionInventory(repo, lesson, [{ ...omitted, body }])).not.toThrow();
        f.store.state.knowledge!.lessons = [{ ...lesson, id: 'rule', tier: 'rule', implementationRef: 'server/knowledge/improvement-intake-gate.ts#improvementIntakeGate' }];
        expect(instructionConflict(f.store, lesson)).toContain('installed');
    } finally { f.close(); }
});

type Proposal = Parameters<typeof acceptRetrospective>[3]['lessons'][number];
const recommendation = { ...learningLesson('recommended'), statement: 'Check the saved recommendation marker' };
function acceptInstruction(store: Store, id: string, overrides: Partial<Proposal> = {}, ref = id) {
    const proof = { kind: 'pr' as const, ref, detail: 'Evidence ' + id, url: 'https://example.com/' + id };
    const proposal: Proposal = { ...recommendation, tier: 'guidance', repositoryInstruction: true, evidenceIds: ['proof'], ...overrides };
    if (proposal.repositoryInstruction === undefined) delete proposal.repositoryInstruction;
    return acceptRetrospective(store, { id, jobId: 'source', key: 'GH-7', trigger: 'completed' },
        { catalog: { proof }, elsewhere: [] }, { summary: 'Saved', lessons: [proposal] }, 'attempt');
}

test.each(['project', 'office'] as const)('a repository recommendation does not restate an existing %s lesson', scope => {
    const { store, close } = knowledgeStore();
    try {
        const ordinary = { ...recommendation, scope, repositoryInstruction: undefined };
        const knowledge = store.state.knowledge!;
        if (scope === 'office') knowledge.officeLessons = [ordinary];
        else knowledge.lessons = [ordinary];
        expect(acceptInstruction(store, 'repeat')).toEqual([]);
        expect([...knowledge.lessons, ...(knowledge.officeLessons ?? [])]).toEqual([ordinary]);
    } finally { close(); }
});

test('a filed recommendation in another repository keeps its receipt and a separate proposal', () => {
    const { store, close } = knowledgeStore();
    try {
        const filed = { ...recommendation, repositoryInstruction: { status: 'filed' as const, issueUrl: 'https://github.com/example/old/issues/7' } };
        store.state.knowledge!.lessons = [filed];
        const [id] = acceptInstruction(store, 'current');
        const current = store.state.knowledge!.lessons.find(item => item.id === id)!;
        expect(current.repositoryInstruction?.status).toBe('proposed');
        expect(filed.repositoryInstruction).toEqual({ status: 'filed', issueUrl: 'https://github.com/example/old/issues/7' });
        expect(instructionConflict(store, current)).toBeUndefined();
    } finally { close(); }
});

test('acceptance keeps disjoint paths and links a repeat to its exact match ahead of a near match', () => {
    const { store, close } = knowledgeStore();
    try {
        acceptInstruction(store, 'other-path', { paths: ['other'] });
        acceptInstruction(store, 'near', { paths: ['target'], check: 'An earlier, different check' });
        acceptInstruction(store, 'exact', { paths: ['target'] });
        for (let i = 0; i < 2; i++) acceptInstruction(store, 'repeat', { paths: ['target'] });
        const lessons = store.state.knowledge!.lessons;
        expect(lessons.map(item => item.evidence[0].ref)).toEqual(['other-path', 'near', 'exact']);
        expect(lessons[1].repositoryInstruction?.related?.map(link => link.source)).toEqual(['exact']);
        expect(lessons[2].repositoryInstruction?.related?.map(link => link.source)).toEqual(['repeat']);
    } finally { close(); }
});

test.each(['update', 'supersede'] as const)('a protected %s uses scoped recommendation matching', action => {
    const { store, close } = knowledgeStore();
    try {
        const knowledge = store.state.knowledge!;
        const approved = learningLesson('approved');
        const original = structuredClone(approved);
        knowledge.lessons = [approved];
        const [id] = acceptInstruction(store, 'existing', { paths: ['target'] });
        for (let i = 0; i < 2; i++)
            expect(acceptInstruction(store, 'repeat', { action, targetId: approved.id, paths: ['target'] })).toEqual([]);
        const existing = knowledge.lessons.find(item => item.id === id)!;
        expect(existing.repositoryInstruction?.related).toEqual([{
            source: 'repeat', revision: 1,
            evidence: [{ kind: 'pr', ref: 'repeat', detail: 'Evidence repeat', url: 'https://example.com/repeat' }],
        }]);
        expect(existing.revision).toBe(1);
        const [separate] = acceptInstruction(store, 'other', { action, targetId: approved.id, paths: ['other'] });
        expect(knowledge.lessons.find(item => item.id === separate)).toMatchObject({
            statement: existing.statement, paths: ['other'], status: 'active', tier: 'hypothesis', revision: 1,
        });
        expect(approved).toEqual(original);
    } finally { close(); }
});

test('declined recommendations retain exact later proof and exclude review-only links', () => {
    const { store, close } = knowledgeStore();
    try {
        const [id] = acceptInstruction(store, 'original');
        const original = store.state.knowledge!.lessons[0];
        declineLessonIssue(store, id);
        for (let i = 0; i < 2; i++) expect(acceptInstruction(store, 'repeat')).toEqual([]);
        expect(store.state.knowledge!.lessons).toEqual([original]);
        expect(original.evidence.map(proof => proof.ref)).toEqual(['original']);
        expect(original.repositoryInstruction).toMatchObject({ status: 'declined', related: [{ source: 'repeat' }] });
        acceptInstruction(store, 'different', { check: 'Inspect a different check' });
        expect(original.repositoryInstruction?.related).toHaveLength(1);
    } finally { close(); }
});

test.each([true, false, undefined])('an evidence-only update preserves the body and revision with the instruction flag set to %s', repositoryInstruction => {
    const { store, close } = knowledgeStore();
    try {
        const [targetId] = acceptInstruction(store, 'original');
        const original = store.state.knowledge!.lessons[0], evidence = structuredClone(original.evidence), body = lessonIssueBody(store, original);
        for (let i = 0; i < 2; i++) acceptInstruction(store, 'private', { action: 'update', targetId, repositoryInstruction }, 'original');
        expect(original.evidence).toEqual(evidence);
        expect(original.revision).toBe(1);
        expect(original.repositoryInstruction?.related).toEqual([
            { source: 'private', revision: 1, evidence: [{ kind: 'pr', ref: 'original', detail: 'Evidence private', url: 'https://example.com/private' }] },
        ]);
        expect(lessonIssueBody(store, original)).toBe(body);
        acceptInstruction(store, 'substantive', { action: 'update', targetId, repositoryInstruction, statement: 'Confirm the new check' });
        expect(original).toMatchObject({ revision: 2, statement: 'Confirm the new check' });
    } finally { close(); }
});
