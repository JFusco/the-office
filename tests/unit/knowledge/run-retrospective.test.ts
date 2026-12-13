import { afterEach, expect, test, vi } from 'vitest';
import { runRetrospective, retryDelay, RETROSPECTIVE_TIMEOUT, type KnowledgeRunner } from '../../../server/knowledge/run-retrospective';
import { scheduledRetrospectives } from '../../../server/knowledge/scheduled-retrospectives';
import { acceptRetrospective } from '../../../server/knowledge/accept-retrospective';
import { retrospectiveFacts, PACKET_LIMIT, type RetrospectivePacket } from '../../../server/knowledge/retrospective-facts';
import { jobSubject } from '../../../server/knowledge/retrospective-subject';
import { completedId, retiredId } from '../../../server/knowledge/retrospective-triggers';
import type { RetrospectiveResult } from '../../../server/knowledge/retrospective-result';
import { job, knowledgeStore, learningLesson, result } from './knowledge-fixture';
import { captureLearning } from '../../../server/knowledge/learning-events';
import { configureKnowledge } from '../../../server/knowledge/lesson-commands';
import { maintainLearning } from '../../../server/knowledge/learning-maintenance';
import { previewReviews } from '../../../server/knowledge/review-eligibility';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(fn => fn()));
function setup() {
    const fixture = knowledgeStore(); cleanup.push(fixture.close);
    const done = job({ status: 'completed', stage: 'closeout', pr: 7, steps: [
        { stage: 'review', result: result('review', { outcome: 'failed', findings: [{ id: 'F1', summary: 'Catalog drifted', expected: 'in sync', actual: 'stale', status: 'open', attempts: 1 }] }) },
        { stage: 'validate', result: result('validate', { findings: [{ id: 'F1', summary: 'Catalog verified', expected: 'in sync', actual: 'in sync', status: 'verified', attempts: 1 }] }) },
    ] });
    fixture.store.state.coordination!.jobs!.push(done);
    return { ...fixture, done, id: completedId(done) };
}
const lesson = (statement: string, evidenceIds: string[]): RetrospectiveResult['lessons'][number] => ({ tier: 'guidance', when: 'Fixture situation', check: 'Fixture check', statement, detail: 'Why it matters', kind: 'pitfall', stages: ['implement'], paths: ['scripts/wiki'], evidenceIds, repositoryInstruction: false, validUntil: '', action: 'add', targetId: '' });

test('a failed run waits with capped backoff instead of blocking, then a later success consumes the trigger', async () => {
    const { store, advance, done } = setup();
    captureLearning(store, { kind: 'job', id: done.id }, done.key, 'review', '0', done.steps[0].result, 'Accepted negative review', 'work', true);
    maintainLearning(store);
    const id = store.state.knowledge!.pending[0].id;
    const packetRef = store.state.knowledge!.pending[0].opportunities![0].evidence[0].ref;
    let provisional = '';
    const failing = (async () => { provisional = store.state.knowledge!.pending[0].nextAt; throw new Error('provider overloaded'); }) as KnowledgeRunner;
    await runRetrospective(store, failing, id);
    const pending = store.state.knowledge!.pending[0];
    // The deadline was persisted before awaiting, so a crash mid-run cannot relaunch immediately.
    expect(Date.parse(provisional) - store.clock.now().getTime()).toBe(RETROSPECTIVE_TIMEOUT + retryDelay(1));
    expect(pending).toMatchObject({ attempts: 1, lastError: 'provider overloaded' });
    expect(Date.parse(pending.nextAt) - store.clock.now().getTime()).toBe(retryDelay(1));
    const [item] = scheduledRetrospectives(store, failing);
    expect(item.eligibility).toMatchObject({ state: 'waiting', nextCheckAt: pending.nextAt });
    expect(item.claimEligible!()).toBe(false);
    expect(store.state.messages.some(m => m.to === 'it')).toBe(false); // no human or IT escalation

    advance(retryDelay(1));
    expect(scheduledRetrospectives(store, failing)[0].eligibility.state).toBe('runnable');
    await runRetrospective(store, (async () => ({ summary: 'Catalog drift caused one repair.', lessons: [lesson('Regenerate the catalog before review', [packetRef, 'invented:ref'])] })) as KnowledgeRunner, id);
    const knowledge = store.state.knowledge!;
    expect(knowledge.pending).toEqual([]);
    expect(knowledge.consumed).toContain(id);
    expect(knowledge.retrospectives).toHaveLength(1);
    expect(knowledge.lessons[0]).toMatchObject({ status: 'active', evidence: [{ ref: packetRef, kind: 'learning' }] });
    expect(scheduledRetrospectives(store, failing)).toEqual([]);
});

test('other projects\' lessons are trimmed to the packet budget instead of keeping the retrospective from Harper', async () => {
    const { store, done } = setup(), other = knowledgeStore('cec'); cleanup.push(other.close);
    other.store.state.knowledge!.lessons.push(learningLesson('private-check', { checkedStage: 'implement', createdAt: '2026-11-01' }));
    for (let i = 0; i < 30; i++) other.store.state.knowledge!.lessons.push(learningLesson(`other-${i}`, { when: 'w'.repeat(300), statement: `${i} ${'s'.repeat(296)}`, createdAt: `2026-10-${String(i + 1).padStart(2, '0')}T00:00:00Z` }));
    for (let i = 0; i < 20; i++) store.state.messages.push({ from: 'pm', to: 'developer', ticket: done.key, createdAt: '', body: 'm'.repeat(300) } as never);
    captureLearning(store, { kind: 'job', id: done.id }, done.key, 'review', '0', done.steps[0].result, 'Accepted negative review', 'work', true);
    maintainLearning(store);
    const { id, opportunities } = store.state.knowledge!.pending[0], packetRef = opportunities![0].evidence[0].ref;
    const context = { stores: new Map([['brain', store], ['cec', other.store]]), brain: { snapshot: async () => '', search: async () => [], read: async () => ({ text: '', contentSha256: '' }) } };
    let facts = '';
    await runRetrospective(store, (async (prompt: string) => { facts = prompt.split('RETROSPECTIVE FACTS: ')[1]; return { summary: 'Reviewed.', lessons: [lesson('Regenerate the catalog before review', [packetRef])] }; }) as KnowledgeRunner, id, context);
    expect(facts.length).toBeLessThanOrEqual(PACKET_LIMIT);
    expect(Buffer.byteLength(facts)).toBeLessThanOrEqual(65536);
    const packet = JSON.parse(facts) as RetrospectivePacket;
    expect(packet.elsewhere!.length).toBeGreaterThan(0);
    expect(packet.omitted.elsewhere).toBe(30 - packet.elsewhere!.length);
    expect(packet.elsewhere![0].id).toBe('other-29'); // the newest are kept
    expect(Object.keys(packet.catalog)).toContain(packetRef);
    expect(store.state.knowledge!.consumed).toContain(id);
    expect(store.state.knowledge!.lessons.at(-1)).toMatchObject({ statement: 'Regenerate the catalog before review' });
});

test('Harper sees what the work was supplied and looked up, and which active lessons are hypotheses', async () => {
    const { store, done } = setup(), knowledge = store.state.knowledge!;
    knowledge.lessons.push(learningLesson('supplied', { statement: 'Regenerate the catalog' }), learningLesson('unproven', { tier: 'hypothesis' }));
    knowledge.exposures = [{ id: 'assignment-1', subject: { kind: 'job', id: done.id }, stage: 'implement', at: '2026-11-06T10:00:00Z', dispatchedAt: '2026-11-06T10:00:01Z', digest: '', eligible: [], selected: [{ scope: 'project', id: 'supplied', revision: 1 }], omitted: [] }];
    knowledge.lookups = [{ id: 'assignment-1', stage: 'implement', subject: { kind: 'job', id: done.id }, at: '2026-11-06T10:05:00Z', count: 1, digest: '', records: [{ assignment: 'assignment-1', index: 1, at: '', outcome: 'served', textSha256: '', selected: [], snapshot: null, technicalStatus: 'available' }] }];
    captureLearning(store, { kind: 'job', id: done.id }, done.key, 'review', '0', done.steps[0].result, 'Accepted negative review', 'work', true);
    maintainLearning(store);
    let prompt = '';
    await runRetrospective(store, (async (text: string) => { prompt = text; return { summary: 'Reviewed.', lessons: [] }; }) as KnowledgeRunner, knowledge.pending[0].id);
    const packet = JSON.parse(prompt.split('RETROSPECTIVE FACTS: ')[1]) as RetrospectivePacket;
    expect(packet.demand).toMatchObject({ assignments: 1, supplied: [{ id: 'supplied', statement: 'Regenerate the catalog', assignments: 1 }], lookups: { made: 1, served: 1, unanswered: 0 }, unanswered: [] });
    expect(packet.activeLessons.find(entry => entry.id === 'unproven')).toMatchObject({ tier: 'hypothesis' });
    expect(prompt).toContain('It is history, not a score');
    expect(prompt).toContain('the harness independently checks the action');
    expect(prompt.length - prompt.indexOf('RETROSPECTIVE FACTS: ')).toBeLessThanOrEqual(PACKET_LIMIT + 'RETROSPECTIVE FACTS: '.length);
});

test('a subject with no briefed assignment gets no demand section or demand instructions', async () => {
    const { store, done } = setup();
    captureLearning(store, { kind: 'job', id: done.id }, done.key, 'review', '0', done.steps[0].result, 'Accepted negative review', 'work', true);
    maintainLearning(store);
    let prompt = '';
    await runRetrospective(store, (async (text: string) => { prompt = text; return { summary: 'Reviewed.', lessons: [] }; }) as KnowledgeRunner, store.state.knowledge!.pending[0].id);
    expect(JSON.parse(prompt.split('RETROSPECTIVE FACTS: ')[1]).demand).toBeUndefined();
    expect(prompt).not.toContain('It is history, not a score');
});

test('a model verdict and a cited job cannot promote a hypothesis or replace guidance', () => {
    const { store, id, done } = setup(), knowledge = store.state.knowledge!;
    knowledge.lessons.push(learningLesson('unproven', { tier: 'hypothesis', statement: 'Regenerate the catalog before review' }), learningLesson('settled', { statement: 'Keep the receipt' }));
    const proof = { [`job:${done.id}`]: { kind: 'job' as const, ref: `job:${done.id}`, url: '', detail: '' } };
    acceptRetrospective(store, { id, jobId: done.id, key: done.key, trigger: 'completed' }, { catalog: proof }, { summary: 'Confirmed.', lessons: [
        { ...lesson('Regenerate the catalog before review', [`job:${done.id}`]), action: 'supersede', targetId: 'unproven' },
        { ...lesson('Keep the receipt', [`job:${done.id}`]), action: 'supersede', targetId: 'settled' },
    ] }, 'attempt');
    expect(knowledge.lessons.find(entry => entry.id === 'unproven')).toMatchObject({ status: 'active', tier: 'hypothesis' });
    expect(knowledge.lessons.find(entry => entry.supersedes === 'unproven')).toBeUndefined();
    expect(knowledge.lessons.find(entry => entry.id === 'settled')).toMatchObject({ status: 'active' }); // restating guidance is still skipped
});

test('backoff doubles from five minutes to a six-hour cap and never exhausts', () => {
    expect([1, 2, 3].map(retryDelay)).toEqual([300000, 600000, 1200000]);
    expect(retryDelay(50)).toBe(6 * 3600000);
});

test('acceptance is lenient: duplicates, retired repeats and unsupported proposals are skipped, zero lessons still completes', () => {
    const { store, done, id } = setup();
    const packet = retrospectiveFacts(store, jobSubject(store, done), { id, trigger: 'completed', event: { stage: 'closeout', head: '', steps: 2, reason: '' } });
    const step = `step:${done.id}:1`;
    store.state.knowledge!.lessons.push({ id: 'old', scope: 'project', tier: 'guidance', revision: 1, kind: 'pitfall', when: 'Fixture situation', check: 'Fixture check', statement: 'Run the wiki build', detail: '', stages: ['any'], paths: [], status: 'retired', evidence: [], sourceRetrospectiveId: 'x', createdAt: '', updatedAt: '' });
    acceptRetrospective(store, { id, jobId: done.id, key: done.key, trigger: 'completed' }, packet, { summary: 'Done.', lessons: [
        lesson('  run the WIKI   build ', [step]),          // repeats a retired lesson: stays retired
        lesson('Commit generated artifacts', [step]),
        lesson('commit generated artifacts', [step]),      // duplicate within the same result
        lesson('Unsupported claim', ['nope']),             // no usable evidence
        lesson('Prototype key claim', ['toString', '__proto__', 'constructor']), // inherited keys are not evidence
    ] }, 'claim-1');
    const knowledge = store.state.knowledge!;
    expect(knowledge.lessons.map(l => [l.statement, l.status])).toEqual([['Run the wiki build', 'retired'], ['Commit generated artifacts', 'active']]);
    acceptRetrospective(store, { id, jobId: done.id, key: done.key, trigger: 'completed' }, packet, { summary: 'Again.', lessons: [lesson('Another', [step])] }, 'claim-2');
    expect(knowledge.lessons).toHaveLength(2); // an accepted trigger is never applied twice
    expect(knowledge.retrospectives).toHaveLength(1);
});

test('evidence references are job-qualified per step, so a finding id repeated across steps stays distinct', () => {
    const { store, done, id } = setup();
    const packet = retrospectiveFacts(store, jobSubject(store, done), { id, trigger: 'completed', event: { stage: 'closeout', head: '', steps: 2, reason: '' } });
    expect(Object.keys(packet.catalog).filter(ref => ref.startsWith('finding:'))).toEqual([`finding:${done.id}:0:F1`, `finding:${done.id}:1:F1`]);
});

test('the fact packet stays bounded and keeps the triggering step', () => {
    const { store, id } = setup();
    const big = job({ status: 'completed', steps: Array.from({ length: 40 }, (_, i) => ({ stage: 'review', result: result('review', { summary: 'x'.repeat(5000), findings: Array.from({ length: 30 }, (_, f) => ({ id: `F${f}`, summary: 'y'.repeat(2000), expected: '', actual: '', status: 'open' as const, attempts: i })) }) })) });
    const packet = retrospectiveFacts(store, jobSubject(store, big), { id, trigger: 'parked', event: { stage: 'review', head: '', steps: 3, reason: '' } });
    expect(JSON.stringify(packet).length).toBeLessThanOrEqual(PACKET_LIMIT);
    expect(packet.steps.some(step => (step as { index: number }).index === 2)).toBe(true);
    expect(packet.omitted.steps).toBeGreaterThan(0);
});

test('a retrospective for a job that is no longer retained completes without a model call', async () => {
    const { store, id } = setup();
    store.state.knowledge!.pending.push({ id: 'gone-job:parked:1', jobId: 'gone-job', key: 'GH-9', trigger: 'parked', createdAt: '', event: { stage: '', head: '', steps: 1, reason: '' }, attempts: 0, nextAt: '', lastError: '' });
    let calls = 0;
    await runRetrospective(store, (async () => { calls++; return { summary: '', lessons: [] }; }) as KnowledgeRunner, 'gone-job:parked:1');
    expect(calls).toBe(0);
    expect(store.state.knowledge!.consumed).toContain('gone-job:parked:1');
    expect(id).toBeTruthy();
});

test('acceptance rollback retains frozen proof and the next event, and replay consumes only the claimed batch', async () => {
    const { store, advance } = setup();
    const source = { kind: 'investigation' as const, id: 'case' };
    const capture = (cause: string) => captureLearning(store, source, '', 'it-investigation', cause, { cause }, 'Diagnosis');
    capture('first');
    const first = store.state.knowledge!.pending[0];
    let attempts = 0;
    const runner = (async () => {
        attempts++;
        if (attempts === 1) {
            capture('second');
            expect(() => store.transaction(() => {
                acceptRetrospective(store, first, { catalog: {} }, { summary: 'Incomplete', lessons: [] }, 'rolled-back');
                throw Error('Crash before commit');
            })).toThrow('Crash before commit');
            throw Error('Interrupted');
        }
        return { lessons: [], summary: 'Recorded' };
    }) as KnowledgeRunner;
    await runRetrospective(store, runner, first.id);
    expect(store.state.knowledge!.retrospectives).toHaveLength(0);
    expect(store.state.knowledge!.reviewedEvents || []).toHaveLength(0);
    expect(store.state.knowledge!.pending).toHaveLength(2);
    advance(86400000);
    await runRetrospective(store, runner, first.id);
    store.state.knowledge = structuredClone(store.state.knowledge!);
    await runRetrospective(store, runner, first.id);
    expect(attempts).toBe(2);
    expect(store.state.knowledge!.pending).toHaveLength(1);
    expect(store.state.knowledge!.retrospectives[0].eventIds).toEqual(first.eventIds);
    expect(store.state.knowledge!.reviewedEvents).toEqual(first.review!.keys);
});

test('re-enabling preserves a pending completion through failed acceptance and suppresses work finished while off', async () => {
    const { store, advance, done, id } = setup();
    captureLearning(store, { kind: 'job', id: done.id }, done.key, 'review', 'observation', {}, 'Reviewed');
    maintainLearning(store);
    const batch = store.state.knowledge!.pending[0];
    expect(batch.id).not.toBe(id);
    expect(batch.review?.triggerIds).toContain(id);

    configureKnowledge(store, { enabled: false });
    const suppressed = job({ status: 'completed' });
    store.state.coordination!.jobs!.push(suppressed);
    configureKnowledge(store, { enabled: true });
    expect(store.state.knowledge!.consumed).toContain(completedId(suppressed));
    expect(store.state.knowledge!.consumed).not.toContain(id);

    const runner = (async () => ({ summary: 'Reviewed', lessons: [] })) as KnowledgeRunner;
    await runRetrospective(store, (async () => {
        expect(() => store.transaction(() => {
            acceptRetrospective(store, batch, { catalog: {} }, { summary: 'Rolled back', lessons: [] }, 'test');
            throw new Error('Acceptance rolled back');
        })).toThrow('Acceptance rolled back');
        throw new Error('Acceptance rolled back');
    }) as KnowledgeRunner, batch.id);
    const waiting = store.state.knowledge!;
    expect(waiting.consumed).not.toContain(id);
    expect(waiting.pending).toMatchObject([{ id: batch.id, lastError: 'Acceptance rolled back' }]);
    expect(waiting.retrospectives).toEqual([]);

    advance(retryDelay(1));
    await runRetrospective(store, runner, batch.id);
    maintainLearning(store);
    expect(store.state.knowledge!.consumed).toContain(id);
    expect(store.state.knowledge!.retrospectives).toMatchObject([{ id: batch.id, trigger: 'completed' }]);
    expect(store.state.knowledge!.pending).toEqual([]);
});

test.each([
    ['completed', true], ['completed', false], ['cancelled', true], ['cancelled', false],
] as const)('a job that is %s while Harper is off closes its batch (maintenance first: %s)', async (status, maintenanceFirst) => {
    const { store, close } = knowledgeStore();
    cleanup.push(close);
    const item = job(), k = store.state.knowledge!;
    store.state.coordination!.jobs!.push(item);
    captureLearning(store, { kind: 'job', id: item.id }, item.key, 'review', 'one', { outcome: 'passed' }, 'Ordinary progress');
    const [{ id }] = previewReviews(k);
    const reference = k.learningConsumed![0];
    expect(previewReviews(k)[0].wait).toMatch(/Collecting/);

    configureKnowledge(store, { enabled: false });
    item.status = status;
    const trigger = status === 'completed' ? 'completed' : 'retired';
    const terminalId = status === 'completed' ? completedId(item) : retiredId(item);
    const runner = vi.fn(async () => ({ summary: 'Combined report', lessons: [] }));
    const run = runner as KnowledgeRunner;
    if (maintenanceFirst) maintainLearning(store);
    const waiting = scheduledRetrospectives(store, run);
    expect(waiting.every(slot => slot.eligibility.state === 'waiting' && !slot.claimEligible?.())).toBe(true);
    for (const slot of waiting) await slot.execute();
    expect(runner).not.toHaveBeenCalled();

    configureKnowledge(store, { enabled: true });
    maintainLearning(store);
    expect(previewReviews(k)).toMatchObject([{ id, references: 2 }]);
    expect(previewReviews(k)[0].wait).toBeUndefined();
    expect(k.pending).toMatchObject([{ id, trigger, review: { triggerIds: [terminalId] } }]);
    expect(k.consumed).not.toContain(terminalId);
    const ready = scheduledRetrospectives(store, run);
    expect(ready.map(slot => [slot.work.id, slot.eligibility.state, slot.claimEligible?.()])).toEqual([[id, 'runnable', true]]);
    await ready[0].execute();
    maintainLearning(store);
    await ready[0].execute();
    expect(runner).toHaveBeenCalledTimes(1);
    expect(k.retrospectives).toMatchObject([{ id, trigger, eventIds: [reference, terminalId] }]);
    expect(k.consumed).toContain(terminalId);
    expect(scheduledRetrospectives(store, run)).toEqual([]);
});
