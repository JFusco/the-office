import { expect, onTestFinished, test } from 'vitest';
import { knowledgeStore, learningLesson } from '../../knowledge/knowledge-fixture';
import { currentOutbox } from '../../../../server/conversations/current-outbox';
import { reserve } from '../../../../server/overlord/investigation/wake';
import { supplement } from '../../../../server/overlord/investigation/inventory';
import { admitIndependent, independentOperations } from '../../../../server/overlord/investigation/operations';
import { disposition } from '../../../../server/overlord/investigation/outbox-outcome';

function setup() {
    const { store, close } = knowledgeStore();
    onTestFinished(close);
    store.state.paused = false;
    store.state.coordination!.enabled = true;
    const review = { id: 'read', revision: 1, project: store.project.id, repository: store.project.repository,
        target: store.project.target, inputs: 'inputs', checkedAt: '2026-11-01T00:00:00Z',
        observed: '', existing: '', conclusion: '', verdict: 'unknown' as const };
    const unknown = learningLesson('unknown', { repositoryInstruction: { status: 'proposed', coverage: review } });
    const covered = learningLesson('covered', { repositoryInstruction: { status: 'proposed',
        coverage: { ...review, id: 'existing', verdict: 'covered' } } });
    store.state.knowledge!.enabled = true;
    store.state.knowledge!.lessons = [unknown, covered];
    const read = () => supplement(store, [], currentOutbox(store), () => 'clear');
    const lead = read().find(row => row.work.id === 'lesson-digest')!;
    const entry = reserve({ store, lead, read }, 'e'.repeat(40))!;
    const tools = () => independentOperations(store, lead, undefined, entry.claim);
    return { store, entry, tools, unknown, covered };
}

test('only Harper coverage is requested and the human digest stays open', () => {
    const { store, entry, tools, unknown, covered } = setup();
    expect(tools().map(o => o.action)).toEqual(['check-lesson-coverage']);
    const original = tools()[0];
    expect(admitIndependent(original, entry)).toBe('lesson-coverage:' + original.revision);
    expect(unknown.repositoryInstruction).toEqual({ status: 'proposed' });
    expect(covered.repositoryInstruction?.coverage?.verdict).toBe('covered');
    expect(disposition(store, entry.work.id, entry.actionBinding)).toBe(false);
    expect(store.state.coordination!.requests ?? []).toEqual([]);
    expect(() => admitIndependent(original, entry)).toThrow();
});

test('a new review, changed digest or pending filing invalidates the selection', () => {
    const { store, entry, tools, unknown, covered } = setup();
    const original = tools()[0];
    unknown.repositoryInstruction!.coverage!.id = 'replacement';
    expect(() => admitIndependent(original, entry)).toThrow();
    store.state.coordination!.requests = [{ action: 'file-lesson-issue', status: 'working', head: unknown.id } as never];
    expect(tools()).toEqual([]);
    store.state.coordination!.requests = [];
    covered.repositoryInstruction!.status = 'declined';
    expect(tools()).toEqual([]);
});
