import { retrospectiveRetry } from '../../../../server/it/investigations/retrospective-retry';
import { reconcileBlockerFollowups } from '../../../../server/knowledge/blocker-followups';
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, onTestFinished, test } from 'vitest';
import type { RetrospectiveRecord } from '../../../../src/contracts/knowledge';
import type { WorkFailure } from '../../../../src/contracts/work';
import type { MaintenanceRun } from '../../../../src/shared';
import { investigationFollowUps } from '../../../../server/it/investigations/follow-ups';
import { syncInvestigations } from '../../../../server/it/investigations/ledger';
import { investigationFixture } from './fixture';

function fixture({ id = 'learning:batch', category = 'other', ticket = 'GH-350' }: { id?: string; category?: WorkFailure['category']; ticket?: string } = {}) {
    const { store, root, worker, close } = investigationFixture();
    onTestFinished(close);
    store.state.slackDeliveries = [];
    Object.assign(worker, { role: 'knowledge', stage: 'retrospective', requestId: id, ticket,
        failure: { category, dispatched: true, detail: 'Read failed' } });
    const knowledge = store.state.knowledge!;
    knowledge.enabled = true;
    const retry = { ...worker, id: 'second', claimId: 'accepted', status: 'completed' as const, failure: undefined,
        executionStatus: 'completed' as const, startedAt: '2026-11-08T02:05:00Z', endedAt: '2026-11-08T02:07:00Z',
        sessionId: 'session', provider: 'codex' as const };
    store.state.workLog!.push(retry);
    const dir = resolve(root, 'sessions', retry.id), file = resolve(dir, 'result.json');
    mkdirSync(dir, { recursive: true });
    writeFileSync(file, '{}');
    writeFileSync(resolve(dir, 'execution-completion.json'), JSON.stringify({ workerId: retry.id, session: retry.sessionId,
        provider: retry.provider, resultSha256: createHash('sha256').update('{}').digest('hex') }));
    syncInvestigations(store);
    const entry = store.state.it!.investigations![0];
    expect(investigationFollowUps(store)).toHaveLength(1);
    const report: RetrospectiveRecord = { id, jobId: 'job', key: ticket, attemptId: retry.claimId, trigger: 'learning', summary: 'Review complete', at: '2026-11-08T02:08:00Z', lessonIds: [] };
    knowledge.consumed.push(id);
    knowledge.retrospectives.push(report);
    return { store, retry, knowledge, report, worker, entry, file };
}

test('only the accepted retry settles the warning, without generating another lesson, and lost proof reopens it', () => {
    const { store, worker, knowledge, entry, file } = fixture();
    expect(investigationFollowUps(store)).toHaveLength(0);
    syncInvestigations(store);
    syncInvestigations(store);
    expect(entry).toMatchObject({ status: 'resolved', resolution: { kind: 'superseded', sourceId: 'second' } });
    expect(worker.status).toBe('failed');
    expect(knowledge.pending).toHaveLength(0);
    writeFileSync(file, 'changed');
    expect(investigationFollowUps(store)).toHaveLength(1);
    syncInvestigations(store);
    expect(entry.status).toBe('blocked');
    expect(entry.resolution).toBeUndefined();
});

test('a legacy finished-job receipt without retry proof is visible even before the ledger reopens it', () => {
    const { store, entry, retry, knowledge } = fixture();
    store.state.tickets = [{ key: entry.source.ticket, stage: 'complete' } as never];
    store.state.workLog = [retry];
    knowledge.retrospectives.length = 0;
    entry.status = 'resolved';
    entry.resolution = { kind: 'superseded', sourceId: 'x', receipt: 'job:x:completed', at: store.clock.now().toISOString() };
    expect(investigationFollowUps(store)).toMatchObject([{ id: entry.id }]);
    expect(entry.status).toBe('resolved');
    reconcileBlockerFollowups(store);
    const pending = structuredClone(knowledge.pending), learned = structuredClone(knowledge.learningConsumed);
    syncInvestigations(store);
    expect(entry.status).toBe('blocked');
    expect(entry.resolution).toBeUndefined();
    expect(entry.lastError).toContain('Resolution no longer applies to this retrospective');
    expect(investigationFollowUps(store)).toMatchObject([{ id: entry.id }]);
    reconcileBlockerFollowups(store);
    expect(knowledge.pending).toEqual(pending);
    expect(knowledge.learningConsumed).toEqual(learned);

    store.state.workLog = [];
    knowledge.consumed.length = 0;
    syncInvestigations(store);
    expect(entry.status).toBe('blocked');
    expect(investigationFollowUps(store)).toMatchObject([{ id: entry.id }]);
});

test('accepted retry proof replaces a legacy finished-job receipt without another resolution event', () => {
    const { store, entry, worker, knowledge } = fixture();
    entry.status = 'resolved';
    entry.resolution = { kind: 'superseded', sourceId: 'x', receipt: 'job:x:completed', at: store.clock.now().toISOString() };
    const failed = structuredClone(worker), pending = structuredClone(knowledge.pending), learned = structuredClone(knowledge.learningConsumed);
    const events = structuredClone(store.state.events);
    expect(investigationFollowUps(store)).toHaveLength(0);
    syncInvestigations(store);
    expect(entry).toMatchObject({ status: 'resolved', resolution: { receipt: 'retrospective-retry:accepted', sourceId: 'second' } });
    const settled = structuredClone(entry);
    syncInvestigations(store, new Date(store.clock.now().getTime() + 1000));
    expect(entry).toEqual(settled);
    expect(investigationFollowUps(store)).toHaveLength(0);
    expect(knowledge.pending).toEqual(pending);
    expect(knowledge.learningConsumed).toEqual(learned);
    expect(store.state.events).toEqual(events);
    expect(worker).toEqual(failed);
});

test.each([true, false])('a retrospective awaiting its first ledger pass has accepted proof %s', accepted => {
    const { store, knowledge, worker } = fixture();
    store.state.it!.investigations = [];
    if (!accepted) knowledge.retrospectives.length = 0;
    expect(investigationFollowUps(store)).toHaveLength(accepted ? 0 : 1);
    expect(store.state.it!.investigations).toHaveLength(0);
    syncInvestigations(store);
    const [entry] = store.state.it!.investigations;
    expect(entry.source.id).toBe(worker.id);
    expect(entry.status).toBe(accepted ? 'resolved' : 'queued');
    if (accepted) expect(entry.resolution).toMatchObject({ kind: 'superseded', sourceId: 'second', receipt: 'retrospective-retry:accepted' });
    else expect(entry.resolution).toBeUndefined();
    expect(investigationFollowUps(store)).toHaveLength(accepted ? 0 : 1);
});

test.each(['claim', 'request', 'timing', 'stage', 'uncertain', 'report', 'duplicate', 'fallback', 'pending', 'consumed'])(
    'refuses incomplete or conflicting retry evidence for %s', change => {
        const { store, retry, worker, knowledge, report, entry } = fixture();
        if (change === 'claim') report.attemptId = 'different';
        if (change === 'request') retry.requestId = 'another';
        if (change === 'timing') retry.startedAt = worker.startedAt;
        if (change === 'stage') worker.stage = 'implement';
        if (change === 'uncertain') worker.failure!.category = 'uncertain-effect';
        if (change === 'report') knowledge.retrospectives.length = 0;
        if (change === 'duplicate') knowledge.retrospectives.push({ ...report });
        if (change === 'fallback') report.summary = 'Learning unavailable after five attempts.';
        if (change === 'pending') knowledge.pending.push({ id: report.id } as never);
        if (change === 'consumed') knowledge.consumed.length = 0;
        syncInvestigations(store);
        expect(entry.status).not.toBe('resolved');
    });

test('Harper observes a verified recovery and its withdrawal without creating a lesson about its own retry', () => {
    const { store, knowledge, report, entry } = fixture();
    knowledge.retrospectives.pop();
    reconcileBlockerFollowups(store);
    const before = structuredClone(knowledge.learningConsumed);
    const pending = structuredClone(knowledge.pending);
    const followup = knowledge.followups!.find(row => row.investigationId === entry.id)!;
    knowledge.retrospectives.push(report);
    reconcileBlockerFollowups(store);
    expect(knowledge.learningConsumed).toEqual(before);
    expect(followup.disposition).toBe('superseded');
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');

    knowledge.retrospectives.pop();
    reconcileBlockerFollowups(store);
    expect(followup.disposition).toBe('unresolved');
    expect(knowledge.learningConsumed).toEqual(before);
    expect(knowledge.pending).toEqual(pending);
    syncInvestigations(store);
    reconcileBlockerFollowups(store);
    expect(entry.status).toBe('blocked');
    expect(followup.disposition).toBe('needs-input');
    expect(followup.history.map(row => row.disposition)).toEqual(['unresolved', 'superseded', 'unresolved', 'needs-input']);
    expect(knowledge.learningConsumed).toEqual(before);
    expect(knowledge.pending).toEqual(pending);
    expect(investigationFollowUps(store)).toHaveLength(1);

    // A later independent diagnosis still provides material learning.
    entry.lastError = '';
    entry.report = { summary: 'Independent diagnosis', cause: 'process', evidence: [], recommendation: 'Inspect the process', blocker: 'Missing evidence' };
    reconcileBlockerFollowups(store);
    expect(knowledge.learningConsumed).not.toEqual(before);
    expect(knowledge.pending.length).toBeGreaterThan(pending.length);
});

test('Harper can withdraw a retry it observed before the ledger recorded it', () => {
    const { store, knowledge, entry } = fixture();
    reconcileBlockerFollowups(store);
    const followup = knowledge.followups!.find(row => row.investigationId === entry.id)!;
    expect(followup.disposition).toBe('superseded');
    const before = structuredClone(knowledge.learningConsumed);
    knowledge.retrospectives.pop();
    reconcileBlockerFollowups(store);
    expect(followup.disposition).toBe('unresolved');
    expect(knowledge.learningConsumed).toEqual(before);
    expect(knowledge.pending).toHaveLength(0);
});

test('transient read completion cannot bypass acceptance and later lost proof restores the warning', () => {
    const { store, entry, report } = fixture({ category: 'transient-read' });
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
    Object.assign(report, { summary: undefined });
    syncInvestigations(store);
    expect(entry.resolution).toBeUndefined();
});

test.each(['completed', 'retired'] as const)('a learning batch retains its original request after becoming %s', trigger => {
    const { store, report, entry } = fixture();
    report.trigger = trigger;
    syncInvestigations(store);
    expect(entry.resolution).toBeUndefined();
    report.review = { keys: [], triggerIds: [], terminal: trigger };
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
});

test('direct maintenance reports must agree with the request and trigger', () => {
    const { store, report, entry } = fixture({ id: 'maintenance:blocked:2' });
    Object.assign(report, { jobId: 'maintenance', trigger: 'blocked' });
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
    report.subject = 'ticket';
    syncInvestigations(store);
    expect(entry.status).toBe('blocked');
    expect(entry.resolution).toBeUndefined();
    report.source = { kind: 'ticket', id: 'maintenance' };
    syncInvestigations(store);
    expect(entry.resolution).toBeUndefined();
    delete report.subject;
    syncInvestigations(store);
    expect(entry.resolution).toBeUndefined();
    report.subject = 'maintenance';
    report.source.kind = 'maintenance';
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
    report.review = { keys: [], triggerIds: [], terminal: 'completed' };
    syncInvestigations(store);
    expect(entry.status).toBe('blocked');
    delete report.review;
    report.trigger = 'completed';
    syncInvestigations(store);
    expect(entry.resolution).toBeUndefined();
});

test.each(['blocked', 'parked', 'repair-budget'])('a direct %s request can become terminal before its first attempt', trigger => {
    const { store, report, entry } = fixture({ id: `job:${trigger}:3` });
    report.trigger = 'completed';
    syncInvestigations(store);
    expect(entry.resolution).toBeUndefined();
    report.review = { keys: [], triggerIds: [], terminal: 'retired' };
    syncInvestigations(store);
    expect(entry.resolution).toBeUndefined();
    report.review.terminal = 'completed';
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
});

test.each(['completed', 'retired'] as const)('a direct %s request requires consistent terminal metadata when supplied', trigger => {
    const { store, report, entry } = fixture({ id: `job:${trigger}` });
    report.trigger = trigger;
    report.review = { keys: [], triggerIds: [], terminal: trigger };
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
    report.review.terminal = trigger === 'completed' ? 'retired' : 'completed';
    syncInvestigations(store);
    expect(entry.status).toBe('blocked');
    delete report.review;
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
});

test('a released Jira pilot uses its exact retired ticket request identity', () => {
    const { store, report, entry } = fixture({ id: 'jira-pilot-release:run-1', ticket: 'CEC-1' });
    report.jobId = 'run-1';
    report.subject = 'ticket';
    report.source = { kind: 'ticket', id: 'run-1' };
    report.trigger = 'retired';
    report.review = { keys: [], triggerIds: [], terminal: 'retired' };
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
    report.jobId = report.source.id = 'run-2';
    syncInvestigations(store);
    expect(entry.status).toBe('blocked');
    report.jobId = 'run-1';
    syncInvestigations(store);
    expect(entry.resolution).toBeUndefined();
    report.source.id = 'run-1';
    report.trigger = report.review.terminal = 'completed';
    syncInvestigations(store);
    expect(entry.resolution).toBeUndefined();
    report.trigger = report.review.terminal = 'retired';
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
});

test('Brain reports keep matching the original CMS maintenance worker tickets', () => {
    const ticket = 'CMS maintenance';
    const { store, report, entry } = fixture({ ticket });
    const run: MaintenanceRun = { id: 'maintenance', weekly: false, status: 'reconciled', stage: 'brain-completed',
        requestedAt: '2026-11-08T01:00:00Z', startedAt: '2026-11-08T01:00:00Z', endedAt: '2026-11-08T01:30:00Z', error: '', steps: [] };
    store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    report.jobId = run.id;
    report.subject = 'maintenance';
    report.source = { kind: 'maintenance', id: run.id };
    report.trigger = 'completed';
    report.review = { keys: [], triggerIds: [], terminal: 'completed' };
    report.key = '';
    expect(retrospectiveRetry(store, entry)).toMatchObject({ kind: 'superseded' });
});

test('an empty maintenance learning key binds to the retained run and both worker tickets', () => {
    const ticket = 'CMS maintenance (weekly)';
    const { store, report, entry, retry } = fixture({ ticket });
    const run: MaintenanceRun = { id: 'maintenance', weekly: true, status: 'reconciled', stage: 'maintenance-readback',
        requestedAt: '2026-11-08T01:00:00Z', startedAt: '2026-11-08T01:00:00Z', endedAt: '2026-11-08T01:30:00Z', error: '', steps: [] };
    store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    report.jobId = run.id;
    report.subject = 'maintenance';
    report.source = { kind: 'maintenance', id: run.id };
    report.trigger = 'completed';
    report.review = { keys: [], triggerIds: [], terminal: 'completed' };
    report.key = '';
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
    report.source.id = 'different';
    syncInvestigations(store);
    expect(entry.status).toBe('blocked');
    report.source.id = run.id;
    retry.ticket = 'CMS maintenance';
    syncInvestigations(store);
    expect(entry.resolution).toBeUndefined();
    retry.ticket = ticket;
    report.key = 'another key';
    syncInvestigations(store);
    expect(entry.resolution).toBeUndefined();
    report.key = '';
    store.state.maintenance.runs = [];
    syncInvestigations(store);
    expect(entry.resolution).toBeUndefined();
    store.state.maintenance.runs = [run];
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
});

test('an originally uncertain-effect retrospective remains unresolved after its ticket completes', () => {
    const { store, entry } = fixture({ category: 'uncertain-effect' });
    expect(entry.source.failureKind).toBe('uncertain-effect');
    store.state.tickets = [{ key: entry.source.ticket, stage: 'complete' } as never];
    syncInvestigations(store);
    expect(entry.resolution).toBeUndefined();
    expect(investigationFollowUps(store)).toHaveLength(1);
});

test('a transient retrospective with missing original role cannot settle from a completed worker or ticket', () => {
    const { store, entry, worker } = fixture({ category: 'transient-read' });
    Object.assign(worker, { role: undefined });
    store.state.tickets = [{ key: entry.source.ticket, stage: 'complete' } as never];
    syncInvestigations(store);
    expect(entry.resolution).toBeUndefined();
    expect(investigationFollowUps(store)).toHaveLength(1);
});

test('loss of the failed worker reopens the retry even across repeated ledger passes on a completed ticket', () => {
    const { store, entry, retry, worker, knowledge, report } = fixture({ category: 'transient-read' });
    store.state.tickets = [{ key: entry.source.ticket, stage: 'complete' } as never];
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
    store.state.workLog = [retry];
    expect(investigationFollowUps(store)).toHaveLength(1);
    syncInvestigations(store);
    syncInvestigations(store);
    expect(entry.status).toBe('blocked');
    expect(entry.resolution).toBeUndefined();
    expect(investigationFollowUps(store)).toHaveLength(1);
    // The withdrawal keeps the specific recheck even after the remaining proof is pruned.
    store.state.workLog = [];
    knowledge.retrospectives.length = 0;
    knowledge.consumed.length = 0;
    syncInvestigations(store);
    expect(entry.status).toBe('blocked');
    expect(entry.resolution).toBeUndefined();
    expect(investigationFollowUps(store)).toHaveLength(1);
    store.state.workLog = [worker, retry];
    knowledge.retrospectives.push(report);
    knowledge.consumed.push(report.id);
    expect(investigationFollowUps(store)).toHaveLength(0);
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
});

test('a retained request keeps an unverified retrospective on its specific recheck after original worker loss', () => {
    const { store, entry, retry } = fixture({ id: 'job:completed', category: 'transient-read' });
    store.state.tickets = [{ key: entry.source.ticket, stage: 'complete' } as never];
    store.state.workLog = [retry];
    syncInvestigations(store);
    expect(entry.resolution).toBeUndefined();
    expect(investigationFollowUps(store)).toHaveLength(1);
});

test.each(['consumed string', 'missing pending', 'null pending row', 'null report row', 'dispatch string', 'failed start',
    'failed end', 'date-only failed end', 'unzoned failed end', 'retry start', 'retry end', 'report time'])('malformed %s withdraws a retry receipt until restored', change => {
    const { store, entry, knowledge, report, worker, retry } = fixture();
    if (change === 'date-only failed end') worker.startedAt = '2026-11-07T23:59:00Z';
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
    const saved = { ...knowledge }, original = { ...report }, failed = { ...worker, failure: { ...worker.failure! } }, completed = { ...retry };
    if (change === 'consumed string') Object.assign(knowledge, { consumed: report.id });
    if (change === 'missing pending') Object.assign(knowledge, { pending: undefined });
    if (change === 'null pending row') Object.assign(knowledge, { pending: [null] });
    if (change === 'null report row') Object.assign(knowledge, { retrospectives: [null, report] });
    if (change === 'dispatch string') Object.assign(worker.failure!, { dispatched: 'true' });
    if (change === 'failed start') Object.assign(worker, { startedAt: 2026 });
    if (change === 'failed end') Object.assign(worker, { endedAt: [worker.endedAt] });
    if (change === 'date-only failed end') worker.endedAt = '2026-11-08';
    if (change === 'unzoned failed end') worker.endedAt = '2026-11-08T02:01:00';
    if (change === 'retry start') Object.assign(retry, { startedAt: [retry.startedAt] });
    if (change === 'retry end') Object.assign(retry, { endedAt: [retry.endedAt] });
    if (change === 'report time') Object.assign(report, { at: [report.at] });
    syncInvestigations(store);
    expect(entry.status).toBe('blocked');
    expect(entry.resolution).toBeUndefined();
    Object.assign(knowledge, saved);
    Object.assign(worker, failed);
    Object.assign(retry, completed);
    Object.assign(report, original);
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
});

test('retry proof accepts complete timestamps with explicit offsets and fractional seconds', () => {
    const { store, entry, worker, report } = fixture();
    worker.endedAt = '2026-11-07T21:01:00.000-05:00';
    report.at = '2026-11-08T02:08:00.123Z';
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
});

test('a duplicate retry worker id with a different claim cannot prove settlement', () => {
    const { store, entry, retry } = fixture();
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
    store.state.workLog!.push({ ...retry, claimId: 'different' });
    syncInvestigations(store);
    expect(entry.status).toBe('blocked');
    expect(entry.resolution).toBeUndefined();
    store.state.workLog!.pop();
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
});

test.each(['retry', 'finished job', 'none'])('a legacy limit refusal remains provider history after prior receipt %s', prior => {
    const { store, worker, retry, knowledge, entry } = fixture();
    worker.provider = 'codex';
    worker.failure!.detail = 'codex exited 1: You’ve hit your usage limit. Visit https://chatgpt.com/settings/usage to purchase more credits or try again at Nov 24th, 2026 11:50 AM.';
    if (prior === 'retry') {
        syncInvestigations(store);
        expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
    }
    if (prior === 'finished job') {
        entry.status = 'resolved';
        entry.resolution = { kind: 'superseded', sourceId: 'x', receipt: 'job:x:completed', at: store.clock.now().toISOString() };
    }
    knowledge.retrospectives.length = 0;
    knowledge.consumed.length = 0;
    retry.requestId = 'unrelated-request';
    const failed = structuredClone(worker), learned = structuredClone(knowledge.learningConsumed), events = structuredClone(store.state.events);
    syncInvestigations(store);
    expect(entry).toMatchObject({ status: 'resolved', resolution: { receipt: 'provider:codex:second', sourceId: 'second' } });
    const settled = structuredClone(entry);
    syncInvestigations(store, new Date(store.clock.now().getTime() + 1000));
    expect(entry).toEqual(settled);
    expect(knowledge.pending).toHaveLength(0);
    expect(knowledge.learningConsumed).toEqual(learned);
    if (prior !== 'none') expect(store.state.events).toEqual(events);
    expect(worker).toEqual(failed);
});

test.each(['learning:batch', 'maintenance:blocked:2'])('a report for %s must agree with its retained source and subject', id => {
    const { store, report, entry } = fixture({ id });
    report.jobId = 'maintenance';
    report.subject = 'maintenance';
    report.source = { kind: 'maintenance', id: report.jobId };
    if (id.startsWith('maintenance:')) report.trigger = 'blocked';
    syncInvestigations(store);
    expect(entry.resolution?.receipt).toBe('retrospective-retry:accepted');
    report.source.id = 'another';
    syncInvestigations(store);
    expect(entry.status).toBe('blocked');
    report.source.id = report.jobId;
    syncInvestigations(store);
    expect(entry.status).toBe('resolved');
    report.subject = 'ticket';
    syncInvestigations(store);
    expect(entry.status).toBe('blocked');
    delete report.source;
    delete report.subject;
    report.jobId = '';
    syncInvestigations(store);
    expect(entry.status).toBe('blocked');
});

test('withdrawal of a legacy transient read receipt does not become a new Harper lesson', () => {
    const { store, entry, knowledge } = fixture({ category: 'transient-read' });
    knowledge.retrospectives.length = 0;
    reconcileBlockerFollowups(store);
    const item = knowledge.followups!.find(row => row.investigationId === entry.id)!;
    item.disposition = 'confirmed';
    entry.status = 'resolved';
    entry.resolution = { kind: 'confirmed', receipt: 'worker:second', sourceId: 'second', at: store.clock.now().toISOString() };
    const pending = structuredClone(knowledge.pending), consumed = structuredClone(knowledge.learningConsumed);
    reconcileBlockerFollowups(store);
    expect(item.disposition).toBe('unresolved');
    syncInvestigations(store);
    reconcileBlockerFollowups(store);
    expect(item.disposition).toBe('needs-input');
    expect(knowledge.pending).toEqual(pending);
    expect(knowledge.learningConsumed).toEqual(consumed);
});
