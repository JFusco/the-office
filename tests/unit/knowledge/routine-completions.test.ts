import { ControlStore } from '../../../server/store/control-store';
import { proposeOfficeLessons } from '../../../server/knowledge/office-lessons';
import { afterEach, expect, test, vi } from 'vitest';
import { existsSync, unlinkSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Ticket, TicketJob } from '../../../src/shared';
import type { Store } from '../../../server/store/store';
import type { RetrospectivePacket } from '../../../server/knowledge/retrospective-facts';
import { learningDigest } from '../../../server/knowledge/learning-events';
import { maintainLearning } from '../../../server/knowledge/learning-maintenance';
import { harperFolder, runRetrospective, retryDelay, type KnowledgeRunner } from '../../../server/knowledge/run-retrospective';
import { scheduledRetrospectives } from '../../../server/knowledge/scheduled-retrospectives';
import { withAssignment } from '../../../server/workers/assignment-context';
import { job, knowledgeStore, learningLesson, maintenanceRun, opportunity, result } from './knowledge-fixture';

const close: (() => void)[] = [];
afterEach(() => close.splice(0).forEach(fn => fn()));

function setup() {
    const fixture = knowledgeStore();
    close.push(fixture.close);
    const { store } = fixture;
    const jobs = ['GH-12', 'GH-13'].map(key => job({ key, status: 'completed', stage: 'closeout',
        steps: [{ stage: 'closeout', result: result('closeout') }] }));
    store.state.coordination!.jobs!.push(...jobs);
    maintainLearning(store);
    const knowledge = store.state.knowledge!;
    return { ...fixture, jobs, knowledge, ids: knowledge.pending.map(entry => entry.id) };
}
function ticket(key: string, overrides: Partial<Ticket> = {}): Ticket {
    return { key, summary: 'Fixture', type: 'Story', status: 'Done', statusId: '', assignee: '', subtask: false,
        boardMember: true, url: '', updated: '', stage: 'complete', activity: 'idle', blocker: '',
        runId: key + '-run', attempt: 1, commit: '', branch: '', worktree: '', previewUrl: '', prId: 0,
        results: { qa: result('qa') }, findings: [], evidence: [], pilot: true, observedAt: '', priority: 'Normal', ...overrides };
}
function jiraSetup() {
    const fixture = knowledgeStore('cec');
    close.push(fixture.close);
    const { store } = fixture;
    const tickets = ['CEC-12', 'CEC-13'].map(key => ticket(key));
    store.state.tickets.push(...tickets);
    maintainLearning(store);
    const knowledge = store.state.knowledge!;
    return { store, tickets, knowledge, ids: knowledge.pending.map(entry => entry.id) };
}
function brainContext(store: Store, onSearch: () => void = () => {}, other?: Store) {
    const stores = new Map([[store.project.id, store]]);
    if (other) stores.set(other.project.id, other);
    return { stores, brain: {
        snapshot: async () => 'fixture', search: async () => { onSearch(); return []; },
        read: async () => ({ text: '', contentSha256: '' }),
    } };
}
function claimReview(store: Store, id: string) {
    return store.claimWork({ projectId: store.project.id, kind: 'retrospective', id }, 'fixture', 'retrospective', 'knowledge')!;
}
function promptFacts(prompt: string): RetrospectivePacket | RetrospectivePacket[] {
    return JSON.parse(prompt.split('RETROSPECTIVE FACTS: ')[1]);
}
function runner(ask: (prompt: string) => Promise<unknown>): KnowledgeRunner {
    return async (prompt, schema) => schema.parse(await ask(prompt));
}
const empty = { summary: 'No new guidance', lessons: [] };
const responses = (ids: string[]) => ({ reviews: ids.map(id => ({ id, result: empty })) });
const lesson = (jobId: string) => ({ when: 'After release', statement: 'Check the deployment ' + jobId,
    check: 'Read status', detail: 'From original evidence', kind: 'process', stages: ['any'], paths: [],
    evidenceIds: ['job:' + jobId], repositoryInstruction: false });

test('one claim and call keep distinct project lessons, shared guidance and improvements with no local lesson', async () => {
    const { store, jobs, ids, knowledge } = setup();
    const other = knowledgeStore('cec');
    close.push(other.close);
    other.store.state.knowledge!.lessons.push(learningLesson('shared'));
    const context = brainContext(store, undefined, other.store);
    const proposal = { cause: 'stale status', change: 'read status', regression: 'missing status', acceptance: ['status known'], evidenceIds: lesson(jobs[1].id).evidenceIds };
    const ask = vi.fn(async (_prompt: string) => ({ reviews: [
        { id: ids[1], result: { summary: 'Shared', lessons: [{ ...lesson(jobs[1].id), action: 'share', targetId: 'shared' }], improvements: [proposal] } },
        { id: ids[0], result: { summary: 'Local', lessons: [lesson(jobs[0].id),
            { ...lesson(jobs[0].id), statement: 'Share the verified deployment check', action: 'share', targetId: 'shared' }] } },
    ] }));
    const share = vi.fn();
    const claim = claimReview(store, ids[0]);
    await withAssignment(claim, 'knowledge', () => runRetrospective(store, runner(ask), ids[0], context, share));
    store.finishClaim(claim.id, 'completed');
    expect(ask).toHaveBeenCalledTimes(1);
    expect(promptFacts(ask.mock.calls[0][0])).toHaveLength(2);
    expect(knowledge.pending).toHaveLength(0);
    expect(Object.values(knowledge.learningAttempts!)).toEqual([1]);
    expect(knowledge.retrospectives).toMatchObject([
        { id: ids[0], summary: 'Local', attemptId: claim.id },
        { id: ids[1], summary: 'Shared', attemptId: claim.id, lessonIds: [] },
    ]);
    expect(knowledge.lessons.some(l => l.sourceRetrospectiveId === ids[0] && l.evidence[0]?.ref === lesson(jobs[0].id).evidenceIds[0])).toBe(true);
    expect(knowledge.improvements?.some(p => p.cause === proposal.cause)).toBe(true);
    expect(share.mock.calls.map(call => call[1])).toEqual(ids);
    await runRetrospective(store, runner(ask), ids[1]);
    expect(ask).toHaveBeenCalledTimes(1);
});

test.each(['duplicate', 'foreign evidence', 'interruption'])('a paired %s leaves both subjects for individual retries', async fault => {
    const { store, ids, jobs, advance } = setup();
    const ask = vi.fn(async () => {
        if (fault === 'interruption') throw new Error('interrupted');
        if (fault === 'duplicate') return responses([ids[0], ids[0]]);
        return { reviews: [{ id: ids[0], result: empty }, { id: ids[1], result: { ...empty, improvements: [{
            cause: 'stale', change: 'check', regression: 'missing', acceptance: ['known'], evidenceIds: ['job:' + jobs[0].id],
        }] } }] };
    });
    await runRetrospective(store, runner(ask), ids[0]);
    const state = store.state.knowledge!;
    expect(state.pending.map(p => [p.attempts, !!p.packetDigest])).toEqual([[1, true], [1, true]]);
    expect(state.retrospectives).toHaveLength(0);
    expect(state.improvements || []).toHaveLength(0);
    advance(retryDelay(1) + 1);
    const retry = vi.fn(async () => empty);
    for (const id of ids) await runRetrospective(store, runner(retry), id);
    expect(retry).toHaveBeenCalledTimes(2);
    expect(state.retrospectives.map(r => r.id)).toEqual(ids);
});

test.each(['priority', 'conflict', 'claim', 'different stage', 'delay', 'oversize'])('a %s keeps the other subject separate', async reason => {
    const { store, jobs, ids, knowledge } = setup();
    if (reason === 'priority') jobs[1].priority = 'P0';
    if (reason === 'conflict') jobs[1].repairReason = 'conflicts';
    if (reason === 'claim') store.claimWork({ projectId: store.project.id, kind: 'retrospective', id: ids[1] }, 'other', 'retrospective', 'knowledge');
    if (reason === 'different stage') jobs[1].stage = 'implement';
    if (reason === 'delay') knowledge.pending[1].nextAt = '2099-01-01T00:00:00Z';
    if (reason === 'oversize') for (const entry of knowledge.pending) {
        entry.opportunities = [opportunity(entry.id, { subject: { kind: 'job', id: entry.jobId },
            evidence: Array.from({ length: 8 }, (_, i) => ({ kind: 'learning' as const, ref: entry.id + i, url: '', detail: 'x'.repeat(1500) })) })];
    }
    const ask = vi.fn(async () => empty);
    await runRetrospective(store, runner(ask), ids[0]);
    expect(knowledge.retrospectives.map(r => r.id)).toEqual([ids[0]]);
    expect(knowledge.pending).toMatchObject([{ id: ids[1], attempts: 0 }]);
});

test('a new maintenance stop still gets an immediate brief even at the daily limit', async () => {
    const { store, knowledge } = setup();
    knowledge.learningAttempts = { '2026-11-06': 8 };
    const run = maintenanceRun({ status: 'blocked', error: 'New provider refusal' });
    store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    maintainLearning(store);
    const unblock = { known: 'Provider refused', decision: 'Check scope', next: 'Morgan reads the new record' };
    const ask = vi.fn(async () => ({ ...empty, unblock }));
    const runnable = scheduledRetrospectives(store, runner(ask)).filter(w => w.eligibility.state === 'runnable');
    expect(runnable).toHaveLength(1);
    await runnable[0].execute();
    expect(knowledge.unblockBriefs?.['maintenance:' + run.id]).toMatchObject(unblock);
    expect(knowledge.learningAttempts).toEqual({ '2026-11-06': 8 });
});

test.each(['paused', 'draining'] as const)('%s during paired preparation returns all reserved attempts', async flag => {
    const { store, ids, knowledge } = setup();
    knowledge.learningAttempts = { '2026-11-06': 7 };
    const ask = vi.fn(async () => empty);
    const claim = claimReview(store, ids[0]);
    let lookups = 0;
    const context = brainContext(store, () => { if (++lookups === 2) store.state[flag] = true; });
    await withAssignment(claim, 'knowledge', () => runRetrospective(store, runner(ask), ids[0], context));
    store.finishClaim(claim.id, 'completed');
    expect(lookups).toBe(2);
    expect(ask).not.toHaveBeenCalled();
    expect(knowledge.learningAttempts).toEqual({ '2026-11-06': 7 });
    expect(knowledge.pending.map(p => [p.attempts, p.nextAt, p.lastError, p.pairedClaimId]))
        .toEqual([[0, '', '', undefined], [0, '', '', undefined]]);
    store.state[flag] = false;
    expect(scheduledRetrospectives(store, runner(ask)).filter(w => w.eligibility.state === 'runnable').map(w => w.work.id))
        .toEqual(ids);
    await runRetrospective(store, runner(ask), ids[0]);
    expect(ask).toHaveBeenCalledTimes(1);
});

test('a pause during the fifth blocker preparation leaves its unblock brief owed', async () => {
    const { store, knowledge } = setup();
    knowledge.learningAttempts = { '2026-11-06': 8 };
    const run = maintenanceRun({ status: 'blocked', error: 'New provider refusal' });
    store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    maintainLearning(store);
    const pending = knowledge.pending.find(p => p.jobId === run.id)!;
    Object.assign(pending, { attempts: 4, frozen: true, lastError: 'Earlier reply failed' });
    const unblock = { known: 'Provider refused', decision: 'Check scope', next: 'Morgan reads the new record' };
    const ask = vi.fn(async () => ({ ...empty, unblock }));
    await runRetrospective(store, runner(ask), pending.id, brainContext(store, () => { store.state.paused = true; }));
    expect(ask).not.toHaveBeenCalled();
    expect(knowledge.pending).toContain(pending);
    expect(pending).toMatchObject({ attempts: 4, nextAt: '', lastError: 'Earlier reply failed' });
    expect(knowledge.learningAttempts).toEqual({ '2026-11-06': 8 });
    store.state.paused = false;
    await runRetrospective(store, runner(ask), pending.id);
    expect(ask).toHaveBeenCalledTimes(1);
    expect(knowledge.unblockBriefs?.['maintenance:' + run.id]).toMatchObject(unblock);
});

test.each([0, 1])('an unbound facts file for member %i charges only its preparation failure', async fault => {
    const { store, ids, knowledge, advance } = setup();
    knowledge.learningAttempts = { '2026-11-06': 7 };
    const path = (id: string) => resolve(harperFolder(store, learningDigest(id)), 'facts.json');
    writeFileSync(path(ids[fault]), '{}');
    const ask = vi.fn(async (_prompt: string) => empty);
    const claim = claimReview(store, ids[0]);
    await withAssignment(claim, 'knowledge', () => runRetrospective(store, runner(ask), ids[0]));
    store.finishClaim(claim.id, 'completed');
    expect(knowledge.learningAttempts).toEqual({ '2026-11-06': fault === 0 ? 7 : 8 });
    expect(knowledge.pending.find(p => p.id === ids[fault])).toMatchObject({
        attempts: 1, lastError: 'Unbound learning packet requires reconciliation',
    });
    expect(knowledge.pending.every(p => !p.pairedClaimId)).toBe(true);
    if (fault === 0) {
        expect(ask).not.toHaveBeenCalled();
        expect(knowledge.pending[1]).toMatchObject({ attempts: 0, nextAt: '', lastError: '' });
        expect(knowledge.pending[1].packetDigest).toBeUndefined();
        expect(existsSync(path(ids[1]))).toBe(false);
    } else {
        expect(ask).toHaveBeenCalledTimes(1);
        expect(promptFacts(ask.mock.calls[0][0])).toMatchObject({ trigger: { id: ids[0] } });
        expect(knowledge.retrospectives.map(r => r.id)).toEqual([ids[0]]);
    }
    unlinkSync(path(ids[fault]));
    advance(retryDelay(1) + 24 * 60 * 60 * 1000);
    await runRetrospective(store, runner(ask), ids[fault]);
    expect(knowledge.retrospectives.map(r => r.id)).toContain(ids[fault]);
});

test.each(['update', 'supersede', 'share'])('a paired %s must target an entry from its own packet', async action => {
    const { store, ids, jobs } = setup();
    const elsewhere = knowledgeStore('cec');
    close.push(elsewhere.close);
    const owner = action === 'share' ? elsewhere.store : store;
    const target = learningLesson('foreign-target', { tier: action === 'share' ? 'guidance' : 'hypothesis' });
    let lookups = 0;
    const context = brainContext(store, () => {
        if (++lookups === 2) owner.state.knowledge!.lessons.push(target);
    }, elsewhere.store);
    const ask = vi.fn(async (prompt: string) => {
        const facts = promptFacts(prompt) as RetrospectivePacket[];
        const targets = (packet: RetrospectivePacket) => action === 'share' ? packet.elsewhere : packet.activeLessons;
        expect(targets(facts[0])?.some(row => row.id === target.id)).toBe(false);
        expect(targets(facts[1])?.some(row => row.id === target.id)).toBe(true);
        return { reviews: [
            { id: ids[0], result: { ...empty, lessons: [{ ...lesson(jobs[0].id), action, targetId: target.id }] } },
            { id: ids[1], result: empty },
        ] };
    });
    const share = vi.fn();
    await runRetrospective(store, runner(ask), ids[0], context, share);
    expect(ask).toHaveBeenCalledTimes(1);
    expect(share).not.toHaveBeenCalled();
    expect(store.state.knowledge!.retrospectives).toEqual([]);
    expect(store.state.knowledge!.pending.map(p => p.attempts)).toEqual([1, 1]);
    expect(store.state.knowledge!.pending.every(p => p.lastError.includes('Lesson curation targets'))).toBe(true);
    expect(owner.state.knowledge!.lessons.find(l => l.id === target.id)).toMatchObject({ revision: 1, status: 'active', evidence: [] });
});

test.each(['urgent', 'busy'] as const)('a companion that becomes %s during lookup keeps its own turn', async reason => {
    const { store, ids, knowledge, tickets } = jiraSetup();
    const claim = claimReview(store, ids[0]);
    let deliveryClaimId: string | undefined;
    let lookups = 0;
    const context = brainContext(store, () => {
        if (++lookups !== 2) return;
        if (reason === 'urgent') tickets[1].priority = 'Highest';
        else deliveryClaimId = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: 'ticket:' + tickets[1].key },
            'new-owner', 'qa')!.id;
    });
    const ask = vi.fn(async (_prompt: string) => empty);
    await withAssignment(claim, 'knowledge', () => runRetrospective(store, runner(ask), ids[0], context));
    store.finishClaim(claim.id, 'completed');
    expect(lookups).toBe(2);
    expect(ask).toHaveBeenCalledTimes(1);
    expect(promptFacts(ask.mock.calls[0][0])).toMatchObject({ trigger: { id: ids[0] } });
    expect(knowledge.pending).toMatchObject([{ id: ids[1], attempts: 0, nextAt: '', lastError: '' }]);
    expect(knowledge.pending[0].pairedClaimId).toBeUndefined();
    if (deliveryClaimId) store.finishClaim(deliveryClaimId, 'completed');
    expect(scheduledRetrospectives(store, runner(ask)).find(w => w.work.id === ids[1])?.eligibility.state).toBe('runnable');
    await runRetrospective(store, runner(ask), ids[1]);
    expect(knowledge.retrospectives.map(r => r.id)).toEqual(ids);
});

const postMergeRecovery: TicketJob['ciPublisherRecovery'] = {
    head: 'head', merge: 'merge',
    request: { failedRun: 1, failedAttempt: 1, successorRun: 2, successorAttempt: 1, version: '1.2.3', auditWorker: crypto.randomUUID() },
    proof: { integrity: 'integrity', package: 'package', release: 'release', source: 'source', observedAt: 'observed' },
};
test.each<{ label: string; retained: Partial<TicketJob> }>([
    { label: 'writer restart', retained: { writerRestarts: [{ workId: 'old-writer', stage: 'implement', at: 'earlier', accepted: 'head', abandoned: 'lost', ref: 'salvage' }] } },
    { label: 'CI follow-up', retained: { ciFollowupKey: 'GH-99' } },
    { label: 'verified publication recovery', retained: { ciPublisherRecovery: postMergeRecovery } },
])('a retained $label keeps a completed GitHub job separate', async ({ retained }) => {
    const { store, jobs, ids, knowledge } = setup();
    Object.assign(jobs[1], retained);
    const ask = vi.fn(async (_prompt: string) => empty);
    for (const id of ids) await runRetrospective(store, runner(ask), id);
    expect(ask.mock.calls.map(([prompt]) => promptFacts(prompt))).toMatchObject(ids.map(id => ({ trigger: { id } })));
    expect(knowledge.retrospectives.map(r => r.id)).toEqual(ids);
});

test.each(['blocked', 'failed'] as const)('archived %s Jira QA keeps the pilot separate after passing QA', async outcome => {
    const { store, ids, tickets } = jiraSetup();
    tickets[0].qaHistory = [{ stage: 'qa', result: result('qa', { outcome }) }];
    const ask = vi.fn(async (_prompt: string) => empty);
    for (const id of ids) await runRetrospective(store, runner(ask), id);
    expect(ask.mock.calls.map(([prompt]) => promptFacts(prompt))).toMatchObject(ids.map(id => ({ trigger: { id } })));
});

test.each([0, 1, 'unrelated'] as const)('a retained GitHub P0 for %s checks the exact issue key', async urgent => {
    const { store, ids, jobs } = setup();
    jobs.forEach(job => { job.priority = 'Normal'; });
    store.state.tickets.push(ticket(urgent === 'unrelated' ? 'GH-99' : jobs[urgent].key, { runId: '', priority: 'P0', pilot: false }));
    const ask = vi.fn(async (_prompt: string) => urgent === 'unrelated' ? responses(ids) : empty);
    await runRetrospective(store, runner(ask), ids[0]);
    expect(ask).toHaveBeenCalledTimes(1);
    if (urgent === 'unrelated') expect(promptFacts(ask.mock.calls[0][0])).toHaveLength(2);
    else expect(promptFacts(ask.mock.calls[0][0])).toMatchObject({ trigger: { id: ids[0] } });
});

test('a companion digest change rejects both results before filing shared guidance', async () => {
    const { store, jobs, ids, knowledge } = setup();
    const other = knowledgeStore('cec');
    close.push(other.close);
    other.store.state.knowledge!.lessons.push(learningLesson('shared'));
    const ask = vi.fn(async () => {
        knowledge.pending[1].packetDigest = 'changed';
        return { reviews: [
            { id: ids[0], result: { ...empty, lessons: [{ ...lesson(jobs[0].id), action: 'share', targetId: 'shared' }] } },
            { id: ids[1], result: empty },
        ] };
    });
    const share = vi.fn();
    await runRetrospective(store, runner(ask), ids[0], brainContext(store, undefined, other.store), share);
    expect(ask).toHaveBeenCalledTimes(1);
    expect(share).not.toHaveBeenCalled();
    const current = store.state.knowledge!;
    expect(current.retrospectives).toEqual([]);
    expect(current.pending.map(p => [p.id, p.lastError])).toEqual(ids.map(id => [id, 'Paired retrospective evidence changed']));
});

test.each([0, 1])('recovered scanner and closeout jobs stay single in position %i', async position => {
    const recoveries: Partial<TicketJob>[] = [
        { mergeScannerRetry: { runId: 11, attempt: 2, head: 'a'.repeat(40), evidencePath: 'scanner.json' } },
        { closeoutRecovery: { kind: 'core-passed', status: 'complete', originalWorkId: 'work', originalSessionId: 'session',
            intentId: 'intent', proofPath: 'proof.json', proofSha256: 'a'.repeat(64), checkpointSha256: 'b'.repeat(64),
            cleanupRequestId: 'cleanup', operations: {}, at: '2026-11-06T13:20:00Z' } },
    ];
    for (const recovery of recoveries) {
        const { store, jobs, ids } = setup();
        Object.assign(jobs[position], recovery);
        const ask = vi.fn(async (_prompt: string) => empty);
        for (const id of ids) await runRetrospective(store, runner(ask), id);
        expect(ask.mock.calls.map(([prompt]) => promptFacts(prompt))).toMatchObject(ids.map(id => ({ trigger: { id } })));
        expect(store.state.knowledge!.pending).toEqual([]);
    }
});

test.each([0, 1])('a failed shared filing at position %i retries only its own report', async failed => {
    const { store, jobs, ids, advance } = setup();
    const office = new ControlStore(':memory:', store.clock), other = knowledgeStore('cec');
    close.push(() => office.close(), other.close);
    other.store.state.knowledge!.lessons.push(learningLesson('shared'));
    const context = brainContext(store, undefined, other.store);
    const reviews = ids.map((id, index) => ({
        id, result: { ...empty, lessons: [{ ...lesson(jobs[index].id), action: 'share', targetId: 'shared' }] },
    }));
    const ask = vi.fn(async (prompt: string) => Array.isArray(promptFacts(prompt)) ? { reviews } : reviews[failed].result);
    const attempts: string[] = [];
    const file = (project: Store, id: string, lessons: Parameters<typeof proposeOfficeLessons>[3]) => {
        attempts.push(id);
        if (id === ids[failed] && attempts.length <= 2) throw new Error('Office store temporarily unavailable');
        return proposeOfficeLessons(office, project.project.id, id, lessons);
    };
    const reports = () => store.state.knowledge!.retrospectives.map(r => r.id);
    const proposals = () => office.knowledge().proposals.map(p => p.rollupId);
    await runRetrospective(store, runner(ask), ids[0], context, file);
    expect(ask).toHaveBeenCalledTimes(1);
    expect(attempts).toEqual(ids);
    expect(reports()).toEqual([ids[1 - failed]]);
    expect(proposals()).toEqual(reports());
    expect(store.state.knowledge!.pending).toMatchObject([{ id: ids[failed], attempts: 1, lastError: 'Office store temporarily unavailable' }]);
    advance(retryDelay(1) + 1);
    for (const id of ids) await runRetrospective(store, runner(ask), id, context, file);
    expect(ask).toHaveBeenCalledTimes(2);
    expect(attempts).toEqual([...ids, ids[failed]]);
    expect(reports()).toEqual([ids[1 - failed], ids[failed]]);
    expect(proposals()).toEqual(reports());
    expect(store.state.knowledge!.pending).toEqual([]);
});
