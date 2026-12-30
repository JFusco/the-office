import { copyFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { expect, test } from 'vitest';
import { projectOutbox } from '../../../../server/conversations/outbox';
import { coordination } from '../../../../server/scheduling/coordination';
import { initialSnapshot, Store } from '../../../../server/store/store';
import { checkpointWorkHistory } from '../../../../src/conversations/checkpoint-work-history';
import { Outbox } from '../../../../src/conversations/Outbox';
import type { DailyCheckpoint, HumanAction, MaintenanceRun, OfficeProject, OfficeSnapshot } from '../../../../src/shared';

const stop = 'Project handover policies have not been saved.';
const original = checkpoint('original-checkpoint', '2026-12-01', `Error: ${stop}`);
const held = 'No maintenance run is linked in this record. Work history is unverified.';
const unavailable = 'The linked maintenance run is unavailable in this record. Work history is unverified.';
const retryGuidance = 'Check the last run and any changes it recorded before scheduling another nightly check.';
const action: HumanAction = {
  id: `checkpoint:${original.id}`, title: 'Daily checkpoint needs follow-up', detail: original.detail, role: 'pm',
  ticket: '', url: '', status: 'open', createdAt: original.endedAt, updatedAt: original.endedAt,
};

function checkpoint(id: string, date: string, detail: string): DailyCheckpoint {
  return {
    id, date, detail, status: 'blocked', runId: '',
    dueAt: `${date}T14:00:00.000Z`, requestedAt: `${date}T14:00:01.000Z`,
    startedAt: `${date}T14:00:02.000Z`, endedAt: `${date}T14:00:03.000Z`,
  };
}

function render(snapshot: OfficeSnapshot, initialId?: string): string {
  return renderToStaticMarkup(createElement(Outbox, {
    snapshot, initialId, sendMessage: async () => { throw Error('No chat expected'); },
  }));
}

test('projected checkpoints keep exact work-history binding and show a plain instruction', () => {
  const saved = checkpoint('catalog', '2026-12-01', 'Read back the saved catalog.');
  for (const runId of ['', 'linked-run']) {
    const entry = { ...saved, runId };
    const snapshot = { ...initialSnapshot(), coordination: { ...coordination(), checkpoints: [entry] },
      maintenance: { runs: runId ? [{ id: runId, status: 'completed', stage: 'review' } as MaintenanceRun] : [],
        lastDaily: '', lastWeekly: '', ledger: '' } };
    snapshot.outbox = projectOutbox(snapshot);
    expect(snapshot.outbox.find(item => item.id === 'checkpoint:catalog')?.detail).toBe(saved.detail);
    for (const id of [undefined, 'checkpoint:catalog']) {
      const html = render(snapshot, id);
      expect(html).toContain(runId ? 'The linked maintenance run is marked completed.' : held);
      expect(html).toContain('Check the saved catalog.');
      expect(html).not.toContain(retryGuidance);
      expect(html).not.toContain(saved.detail);
    }
    expect(entry.detail).toBe(saved.detail);
  }
});

test('the older exact checkpoint keeps the same Outbox guidance after its only worker record is lost to a cold restore', () => {
  const directory = mkdtempSync(join(tmpdir(), 'office-outbox-checkpoint-'));
  const database = join(directory, 'office.sqlite');
  const backup = join(directory, 'checkpoint-backup.sqlite');
  const now = '2026-12-07T16:00:00.000Z';
  const project: OfficeProject = {
    id: 'outbox-fixture', name: 'Outbox fixture', provider: 'github',
    repo: directory, repository: 'fixture/outbox', target: 'main',
  };
  const open = () => new Store(database, project, directory, { now: () => new Date(now), monotonic: () => 0 });
  let store: Store | undefined;
  try {
    store = open();
    const checkpoints = [original, ...[2, 3, 4, 5, 6].map(day => checkpoint(
      `newer-checkpoint-${day}`, `2026-12-0${day}`, `Later saved stop ${day}.`,
    ))];
    store.state.coordination = { ...coordination(), checkpoints: structuredClone(checkpoints) };
    store.emit('checkpoint-finished', original.detail, 'pm');
    const savedAlert = structuredClone(store.state.outbox.find(item => item.id === action.id));
    expect(savedAlert).toMatchObject({ id: action.id, role: 'pm', status: 'open', detail: original.detail });
    expect(store.state.coordination.checkpoints.slice(-5).some(item => item.id === original.id)).toBe(false);
    store.db.prepare('VACUUM INTO ?').run(backup);

    const assertHeld = (current: Store) => {
      const list = render(current.state);
      const row = Array.from(list.matchAll(/<button\b[^>]*\bdata-outbox-item\b[^>]*>[\s\S]*?<\/button>/g), match => match[0])
        .find(button => button.includes(stop));
      expect(row).toContain(held);
      expect(row).not.toContain(retryGuidance);
      const detail = render(current.state, action.id);
      expect(detail).toContain('data-outbox-detail');
      expect(detail).toContain('Needs follow-up');
      expect(detail).toContain(held);
      expect(detail).not.toContain(retryGuidance);
      expect(detail.split(stop)).toHaveLength(2);
      expect(detail).not.toContain(`Error: ${stop}`);
      expect(detail).toContain('<textarea');
      expect(detail).toContain('Send reply');
      expect(detail).not.toContain('Send &amp; recheck');
      expect(current.state.coordination?.checkpoints).toEqual(checkpoints);
      expect(current.state.outbox.find(item => item.id === action.id)).toEqual(savedAlert);
      return { row, detail };
    };

    const baseline = assertHeld(store);
    const workerId = 'synthetic-checkpoint-worker';
    store.beginWork({
      id: workerId, requestId: original.id, role: 'pm', task: 'Synthetic checkpoint work',
      ticket: '', stage: 'checkpoint', sessionId: 'synthetic-session', provider: 'fixture', model: 'fixture',
      effort: 'fixture', status: 'running', startedAt: now, lastHeartbeatAt: now, endedAt: '',
      elapsedMs: 0, queuedMs: 0, inputTokens: null, outputTokens: null, durationUncertain: false, reportedAt: '',
    });
    const savedWork = store.db.prepare("SELECT body FROM state_parts WHERE key='workLog'").get();
    expect(savedWork?.body).toEqual(expect.stringContaining(workerId));
    expect(store.state.workLog?.find(work => work.id === workerId)).toMatchObject({ requestId: original.id, status: 'running' });
    const withWorker = assertHeld(store);
    expect(withWorker).toEqual(baseline);

    store.close();
    store = undefined;
    copyFileSync(backup, database);
    store = open();
    store.recover();
    expect(store.state.workLog?.some(work => work.id === workerId) ?? false).toBe(false);
    expect(assertHeld(store)).toEqual(withWorker);
  } finally {
    store?.close();
    rmSync(directory, { recursive: true, force: true });
  }
});

test('a unique exact link shows just the saved run status, while missing, contradictory or duplicate links are unavailable', () => {
  const snapshot = initialSnapshot();
  snapshot.outbox = [action];
  const run: MaintenanceRun = {
    id: 'linked-run', checkpointId: original.id, status: 'interrupted', requestedAt: original.requestedAt,
    startedAt: original.startedAt, endedAt: original.endedAt, weekly: false, stage: 'internal-fixture-stage',
    error: 'Internal fixture error.', steps: [],
  };
  const stopped = { ...original, status: 'interrupted' as const, runId: run.id };
  snapshot.coordination = { ...coordination(), checkpoints: [stopped] };
  snapshot.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
  const detail = render(snapshot, action.id);
  const linked = 'The linked maintenance run is marked interrupted. Full work history is unverified.';
  expect(detail).toContain(linked);
  expect(render(snapshot)).toContain(linked);
  expect(detail).not.toContain(run.id);
  expect(detail).not.toContain(run.stage);
  expect(detail).not.toContain(run.error);
  expect(detail).not.toContain(retryGuidance);

  for (const runs of [[], [{ ...run, id: 'linked-run-neighbor' }], [{ ...run, checkpointId: 'other-checkpoint' }], [run, { ...run }]]) {
    snapshot.maintenance.runs = runs;
    const detail = render(snapshot, action.id);
    expect(detail).toContain(unavailable);
    expect(detail).not.toContain(linked);
    expect(detail).not.toContain(retryGuidance);
  }
});

test('unrelated, resolved, watching and ambiguous checkpoint actions keep their existing rendering paths', () => {
  const snapshot = initialSnapshot();
  snapshot.coordination = { ...coordination(), checkpoints: [original] };
  const resolved: HumanAction = { ...action, status: 'resolved' };
  const watching: HumanAction = { ...action, status: 'watching' };
  const other: HumanAction = { ...action, id: `checkpoint:${original.id}-neighbor` };
  const nonCheckpoint: HumanAction = { ...action, id: 'unrelated', nextAction: 'Keep the existing next action.' };
  const explicitAction: HumanAction = { ...action, nextAction: 'Keep the saved checkpoint next action.' };
  for (const item of [resolved, watching, other, nonCheckpoint, explicitAction]) {
    snapshot.outbox = [item];
    const detail = render(snapshot, item.id);
    expect(detail).toContain(item.nextAction || retryGuidance);
    expect(render(snapshot)).toContain(item.nextAction || retryGuidance);
    expect(detail).not.toContain('Work history is unverified.');
  }
  expect(checkpointWorkHistory(snapshot, { ...action, role: 'it' })).toBeUndefined();
  expect(checkpointWorkHistory(snapshot, { ...action, detail: 'Different saved stop.' })).toBeUndefined();
  snapshot.coordination.checkpoints = [{ ...original, status: 'working' }];
  expect(checkpointWorkHistory(snapshot, action)).toBeUndefined();
  snapshot.coordination.checkpoints.push(original);
  expect(checkpointWorkHistory(snapshot, action)).toBeUndefined();
});
