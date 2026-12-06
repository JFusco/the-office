import { expect, test } from 'vitest';
import { createHash } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { finishedSubjectResolution } from '../../../../server/it/investigations/finished-subject-resolution';
import { jiraQueueProgress } from '../../../../server/jira-azure/queue-progress';
import { consecutiveReadOnlyStops } from '../../../../server/jira-azure/read-only-stop';
import { unrecordedStageResult } from '../../../../server/jira-azure/unrecorded-result';
import type { Store } from '../../../../server/store/store';
import { decision } from '../parking/fixtures';
import { MISSING_INTAKE } from '../../../../server/jira-azure/reconcile-mailbox';
import { ownWork } from '../../../../server/jira-azure/taken-back/own-work';
import { releaseTakenBackPilots, stoppedPilots, unlistedPilots } from '../../../../server/jira-azure/taken-back/release-pilots';
import { pilotReleasedAt } from '../../../../server/jira-azure/taken-back/released';
import { projectOutbox } from '../../../../server/conversations/outbox';
import { coordination } from '../../../../server/scheduling/coordination';
import type { StageResult, TimeEntry, TimePublication } from '../../../../src/shared';
import { stoppedPilot } from './fixture';

const releasablePilots = (store: Store, assigned: { key: string }[]) => unlistedPilots(stoppedPilots(store), assigned);
const events = (x: ReturnType<typeof stoppedPilot>) => x.store.state.events.filter(event => /was released at understand/.test(event.message));
const confirmGone = (x: ReturnType<typeof stoppedPilot>) => releaseTakenBackPilots(
    x.store, [{ key: x.t.key, before: structuredClone(x.t) }], new Set([x.t.key]));
const question = (extra: Partial<StageResult> = {}) => decision('', {
    commit: '', prId: 0, resolution: null, prerequisites: null, approach: null, ...extra,
});

test('only a pilot with nothing of its own that the assignment read no longer lists is asked about', () => {
    const x = stoppedPilot();
    expect(releasablePilots(x.store, []).map(pilot => pilot.key)).toEqual([x.t.key]);
    expect(releasablePilots(x.store, [{ key: 'CEC-901' }]).map(pilot => pilot.key)).toEqual([x.t.key]);
    expect(releasablePilots(x.store, [{ key: x.t.key }])).toEqual([]);
    x.t.branch = 'feature/cec-900';
    expect(releasablePilots(x.store, [])).toEqual([]);
    x.t.branch = '';
    for (const flag of ['paused', 'draining'] as const) {
        x.store.state[flag] = true;
        expect(releasablePilots(x.store, [])).toEqual([]);
        x.store.state[flag] = false;
    }
});

test.each([true, false])('a pilot Jira confirmed gone is released as history and nothing is sent (saved by an earlier release: %s)', legacy => {
    const x = stoppedPilot(legacy), attempt = x.store.begin(x.t, 'understand');
    x.work.startedAt = x.clock.now().toISOString();
    x.clock.advance(1000);
    x.work.endedAt = x.clock.now().toISOString();
    const placeholder = x.t.results.understand!;
    placeholder.receipts[0].id = attempt;
    const summary = placeholder.summary;
    x.work.failure.detail += ' Bearer [redacted]';
    placeholder.summary = summary + ' Bearer [redacted]';
    x.store.finish(attempt, { ...placeholder, summary: summary + ' Bearer synthetic-fixture-value' });
    const pilots = releasablePilots(x.store, []), runs = structuredClone(x.store.state.workLog);
    const effects = () => (x.store.db.prepare('SELECT COUNT(*) AS n FROM effects').get() as { n: number }).n;
    // Jira did not confirm it: nothing changes.
    expect(releaseTakenBackPilots(x.store, pilots, new Set(['CEC-901']))).toEqual([]);
    expect(x.t).toMatchObject({ pilot: true, stage: 'understand', activity: 'blocked' });
    expect(releaseTakenBackPilots(x.store, pilots, new Set([x.t.key]))).toEqual([x.t.key]);
    expect(x.t).toMatchObject({ pilot: false, stage: 'mailbox', activity: 'idle', blocker: MISSING_INTAKE, runId: '', results: {} });
    expect(x.t.stop).toBeUndefined();
    expect(x.t.progressUpdates!.at(-1)).toMatchObject({ stage: 'mailbox', result: { outcome: 'passed', receipts: [{ id: 'jira-pilot-release:run-900', action: 'jira-read-only', target: x.t.key, verified: true, uncertain: false }] } });
    expect(pilotReleasedAt(x.t)).toBe(x.clock.now().toISOString());
    expect(events(x)).toHaveLength(1);
    // History is kept and nothing went through Effects.
    expect(x.store.state.workLog).toEqual(runs);
    expect(effects()).toBe(0);
    // It is nobody's stop any more, and a second pass has nothing to release.
    expect(ownWork(x.store, x.t)).toMatch(/not a stopped pilot/);
    expect(releaseTakenBackPilots(x.store, pilots, new Set([x.t.key]))).toEqual([]);
    expect(events(x)).toHaveLength(1);
});

test.each([false, true])('release requires read-back of a write saved only on its attempt (verified: %s)', verified => {
    const x = stoppedPilot(), attempt = x.store.begin(x.t, 'understand');
    Object.assign(x.work, { status: 'blocked', executionStatus: 'completed', failure: undefined, startedAt: x.clock.now().toISOString() });
    x.clock.advance(1000);
    x.work.endedAt = x.clock.now().toISOString();
    x.store.finish(attempt, question({ receipts: [{ id: 'comment', action: 'jira-comment', target: x.t.key, verified, uncertain: !verified, detail: '' }] }));
    Object.assign(x.t, { results: {}, stop: undefined, blocker: 'Worker interrupted.' });
    expect(ownWork(x.store, x.t)).toBe(verified ? '' : 'A saved write still needs read-back.');
    expect(confirmGone(x)).toEqual(verified ? [x.t.key] : []);
    expect(x.t.activity).toBe(verified ? 'idle' : 'blocked');
    expect(events(x)).toHaveLength(verified ? 1 : 0);
    expect(pilotReleasedAt(x.t)).toBe(verified ? x.clock.now().toISOString() : undefined);
});

test.each([false, true])('release requires a verified Jira transition receipt on the saved passed update (present: %s)', verified => {
    const x = stoppedPilot();
    if (!verified) x.t.progressUpdates![0].result.receipts = [];
    expect(confirmGone(x)).toEqual(verified ? [x.t.key] : []);
    expect(x.t.activity).toBe(verified ? 'idle' : 'blocked');
    expect(pilotReleasedAt(x.t)).toBe(verified ? x.clock.now().toISOString() : undefined);
});

test('a later verified transition cannot account for an earlier transition missing its read-back', () => {
    const x = stoppedPilot();
    const transition = x.store.state.workLog![0];
    x.store.state.workLog!.splice(1, 0, {
        ...transition, id: 'later-transition', startedAt: '2026-10-31T18:56:00.000Z', endedAt: '2026-10-31T18:57:00.000Z',
    });
    x.t.progressUpdates![0].at = '2026-10-31T18:58:00.000Z';
    expect(confirmGone(x)).toEqual([]);
    expect(x.t.activity).toBe('blocked');
    expect(pilotReleasedAt(x.t)).toBeUndefined();
});

test.each(['evidence', 'missing proof', 'question'])('release checks a completed worker result left on disk before its attempt finished (%s)', saved => {
    const x = stoppedPilot(), attempt = x.store.begin(x.t, 'understand');
    Object.assign(x.t, { results: {}, stop: undefined, activity: 'working' });
    Object.assign(x.work, {
        id: crypto.randomUUID(), sessionId: 'session', provider: 'codex', failure: undefined,
        status: 'blocked', executionStatus: 'completed', startedAt: x.clock.now().toISOString(),
    });
    x.clock.advance(1000);
    x.work.endedAt = x.clock.now().toISOString();
    const dir = resolve(x.store.dataRoot, 'sessions', x.work.id);
    mkdirSync(dir, { recursive: true });
    const result = question(saved === 'evidence' ? {
        evidence: [{ id: 'e1', kind: 'jira', summary: 'Recorded Jira evidence', path: '', url: '', commit: '', environment: '', observedAt: x.work.endedAt }],
    } : {});
    const output = JSON.stringify({ session: x.work.sessionId, provider: x.work.provider, result });
    writeFileSync(resolve(dir, 'result.json'), output);
    if (saved !== 'missing proof') writeFileSync(resolve(dir, 'execution-completion.json'), JSON.stringify({
        workerId: x.work.id, session: x.work.sessionId, provider: x.work.provider, resultSha256: createHash('sha256').update(output).digest('hex'),
    }));
    x.store.recover();
    expect(x.store.db.prepare('SELECT status FROM attempts WHERE id=?').get(attempt)).toEqual({ status: 'interrupted' });
    expect(x.t.activity).toBe('blocked');
    expect(ownWork(x.store, x.t)).toBe(saved === 'question' ? '' : saved === 'evidence'
        ? 'The pilot has a candidate, evidence or findings.' : 'A completed stage worker result could not be read back.');
    expect(confirmGone(x)).toEqual(saved === 'question' ? [x.t.key] : []);
    expect(x.t.activity).toBe(saved === 'question' ? 'idle' : 'blocked');
    expect(pilotReleasedAt(x.t)).toBe(saved === 'question' ? x.clock.now().toISOString() : undefined);
});

test.each([true, false])('release waits for the ticket’s legacy Jira worklog to verify (same ticket: %s)', sameTicket => {
    const x = stoppedPilot(), key = sameTicket ? x.t.key : 'CEC-901', date = '2026-10-31';
    const entry: TimeEntry = { id: `${key}:${date}`, key, date, seconds: 60, status: 'uncertain', detail: '', url: '', sourceIds: [] };
    const publication: TimePublication = {
        id: 'legacy-worklog', provider: 'jira', key, status: 'uncertain', projectId: x.store.project.id,
        itemId: '', fieldId: '', worklogId: '', baseline: null, previousValue: null, intendedValue: 60,
        covered: [{ id: entry.id, revision: 1, seconds: 60 }], payload: null, createdAt: x.clock.now().toISOString(), detail: '',
    };
    const publications = [publication];
    x.store.state.coordination = { ...coordination(), time: { enabled: true, githubField: false, activatedAt: '', entries: [entry], publications } };
    expect(confirmGone(x)).toEqual(sameTicket ? [] : [x.t.key]);
    if (!sameTicket) return;
    expect(x.t.activity).toBe('blocked');
    expect(pilotReleasedAt(x.t)).toBeUndefined();
    publications.push({ ...publication, id: 'verified-worklog', status: 'verified', worklogId: 'worklog-1',
        covered: [{ id: entry.id, revision: 2, seconds: 60 }] });
    expect(confirmGone(x)).toEqual([x.t.key]);
    expect(pilotReleasedAt(x.t)).toBe(x.clock.now().toISOString());
});

test('a ticket that changed while Jira was read is left for the next poll', () => {
    for (const change of [(x: ReturnType<typeof stoppedPilot>) => { x.t.updated = '2026-10-31T19:59:00Z'; }, (x: ReturnType<typeof stoppedPilot>) => { x.store.state.deliveryQueue!.push({ id: 'request-1', key: x.t.key, action: 'resume-ticket', requestedAt: '2026-10-31T19:59:00Z', status: 'queued', error: '' }); },
        (x: ReturnType<typeof stoppedPilot>) => { x.store.state.paused = true; }, (x: ReturnType<typeof stoppedPilot>) => { x.store.state.tickets = []; }]) {
        const x = stoppedPilot(), pilots = releasablePilots(x.store, []);
        change(x);
        expect(releaseTakenBackPilots(x.store, pilots, new Set([x.t.key]))).toEqual([]);
        expect(x.t).toMatchObject({ pilot: true, stage: 'understand', activity: 'blocked' });
        expect(events(x)).toEqual([]);
    }
});

test('a released pilot leaves the outbox and the queue, and its investigation is history', () => {
    const x = stoppedPilot(), now = x.clock.now();
    const open = () => projectOutbox(x.store.state, now).filter(item => item.status === 'open' && item.id.startsWith('ticket:'));
    const row = () => jiraQueueProgress(x.store.project, x.store.state, now).find(row => row.key === x.t.key)?.progress.state;
    const investigation: any = { id: 'i1', status: 'blocked', createdAt: '2026-10-31T19:01:00Z', source: { kind: 'worker', id: 'run-1', requestId: '', ticket: x.t.key, workerIds: ['run-1'] } };
    expect(open()).toHaveLength(1);
    expect(row()).toBe('blocked');
    expect(finishedSubjectResolution(x.store, investigation)).toBeUndefined();
    releaseTakenBackPilots(x.store, releasablePilots(x.store, []), new Set([x.t.key]));
    const at = pilotReleasedAt(x.t)!;
    expect(open()).toEqual([]);
    expect(row()).toBe('passed');
    expect(finishedSubjectResolution(x.store, investigation)).toEqual({ kind: 'superseded', sourceId: x.t.key, receipt: `ticket:${x.t.key}:released:${at}` });
    // Found only after the release, the released run's investigation still closes: the rule follows the run, not when it was noticed.
    expect(finishedSubjectResolution(x.store, { ...investigation, id: 'late', createdAt: new Date(x.clock.now().getTime() + 60_000).toISOString() })).toMatchObject({ receipt: `ticket:${x.t.key}:released:${at}` });
    // A failed conversation about the ticket ran under its own request and is not the pilot's run.
    x.store.state.workLog!.push({ ...x.work, id: 'chat-1', stage: 'conversation-readback', requestId: 'message-1' });
    expect(finishedSubjectResolution(x.store, { ...investigation, id: 'chat', source: { ...investigation.source, id: 'chat-1', requestId: 'message-1', workerIds: ['chat-1'] } })).toBeUndefined();
    // A fresh pilot keeps that answer for the released run and is itself open work again.
    x.clock.advance(60_000);
    x.store.state.deliveryQueue!.push({ id: 'request-1', key: x.t.key, action: 'start-pilot', requestedAt: x.clock.now().toISOString(), status: 'queued', error: '' });
    expect(row()).toBe('queued');
    Object.assign(x.t, { pilot: true, runId: 'run-901', stage: 'understand', activity: 'working', blocker: '' });
    expect(finishedSubjectResolution(x.store, investigation)).toMatchObject({ receipt: `ticket:${x.t.key}:released:${at}` });
    // The released pilot's stops are not counted against the fresh one, and the fresh pilot's own stopped run stays open.
    expect(consecutiveReadOnlyStops(x.t, x.store.state.workLog!)).toBe(0);
    x.store.state.workLog!.push({ ...x.work, id: 'run-2', startedAt: x.clock.now().toISOString(), endedAt: new Date(x.clock.now().getTime() + 1000).toISOString() });
    expect(consecutiveReadOnlyStops(x.t, x.store.state.workLog!)).toBe(1);
    expect(finishedSubjectResolution(x.store, { ...investigation, id: 'i2', createdAt: x.clock.now().toISOString(), source: { ...investigation.source, id: 'run-2', workerIds: ['run-2'] } })).toBeUndefined();
});

test('the release ends the triage episode of the pilot it released, and no other', () => {
    for (const requestId of ['request-0', 'request-other']) {
        const x = stoppedPilot();
        x.store.state.deliveryQueue![0].pilotRunId = x.t.runId;
        (x.store.state as any).coordination = { listener: { reviews: [] }, jiraTriageEpisodes: { [x.t.key]: { issueId: '1', assignee: 'a', statusId: '1', requestId }, 'CEC-901': { issueId: '2', assignee: 'a', statusId: '1', requestId: 'request-9' } } };
        expect(releaseTakenBackPilots(x.store, releasablePilots(x.store, []), new Set([x.t.key]))).toEqual([x.t.key]);
        expect(Object.keys(x.store.state.coordination!.jiraTriageEpisodes!)).toEqual(requestId === 'request-0' ? ['CEC-901'] : [x.t.key, 'CEC-901']);
        // The old start request stays as history.
        expect(x.store.state.deliveryQueue).toMatchObject([{ id: 'request-0', status: 'completed' }]);
    }
});

test('a result returned to the released pilot is never adopted by the next one', () => {
    const x = stoppedPilot(), question = decision('', { summary: 'Needs a product decision', blocker: 'Needs a product decision', commit: '', prId: 0, resolution: null });
    // The worker returned a question and the runner saved it on the attempt; the ticket shows it too.
    const first = x.store.begin(x.t, 'understand');
    Object.assign(x.work, { status: 'blocked', executionStatus: 'completed', failure: undefined, startedAt: x.clock.now().toISOString() });
    x.clock.advance(1000);
    x.work.endedAt = x.clock.now().toISOString();
    x.clock.advance(1000);
    x.store.finish(first, question);
    x.t.results.understand = question;
    Object.assign(x.t, { blocker: question.blocker, stop: undefined });
    expect(releaseTakenBackPilots(x.store, releasablePilots(x.store, []), new Set([x.t.key]))).toEqual([x.t.key]);
    // Assigned back: the fresh pilot's first stage has no result of its own yet, and must run its worker.
    x.clock.advance(60_000);
    Object.assign(x.t, { pilot: true, runId: 'run-901', stage: 'understand', activity: 'waiting', blocker: '' });
    expect(unrecordedStageResult(x.store, x.t, 'understand')).toBeUndefined();
    // A result the fresh pilot's own worker returned, saved on its attempt and not on the ticket, is still recovered.
    const second = x.store.begin(x.t, 'understand'), startedAt = x.clock.now().toISOString();
    x.clock.advance(1000);
    x.store.state.workLog!.push({ ...x.work, id: 'run-2', startedAt, endedAt: x.clock.now().toISOString() });
    x.clock.advance(1000);
    x.store.finish(second, { ...question, summary: 'A second question' });
    expect(unrecordedStageResult(x.store, x.t, 'understand')).toMatchObject({ attemptId: second, result: { summary: 'A second question' } });
});
