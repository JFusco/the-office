import { afterEach, expect, test } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Store } from '../../../server/store/store';
import { Engine } from '../../../server/scheduling/engine';
import { projectById } from '../../../server/office/projects';
import { Coordinator } from '../../../server/scheduling/coordination';
import { timeLedger } from '../../../server/time/time-ledger';
import { costLedger } from '../../../server/telemetry/cost-entries';
import { scheduledWork } from '../../../server/scheduling/scheduled-work';
import { Conversations } from '../../../server/conversations/conversations';
import { cleanupFakes, fakeGitHub } from '../delivery/support/fake-github';
import type { WorkTime } from '../../../src/shared';

const cleanup: (() => void)[] = [];
afterEach(() => { cleanupFakes(); cleanup.splice(0).forEach(fn => fn()); });

const STARTED = '2026-10-30T14:00:00Z';
const run = (id: string, ticket: string): WorkTime => ({
    id, role: 'lead', task: 'Synthetic', ticket, stage: 'lead-pr', requestId: '', sessionId: '', provider: 'fixture', model: '', effort: '', status: 'completed',
    startedAt: STARTED, lastHeartbeatAt: STARTED, endedAt: '2026-10-30T14:01:00Z', elapsedMs: 60000, queuedMs: 0, inputTokens: null, outputTokens: null,
    durationUncertain: false, reportedAt: '',
    accounting: { cost: { completeness: 'complete', microUsd: 1_000_000, partialMicroUsd: null }, evidenceId: id },
} as unknown as WorkTime);

test.each([true, false])('the tick cards a stopped job and captures its hours and cost only where the project may run it (runtime-only triage: %s)', async runtimeOnly => {
    const { store, engine, candidate, execute } = fakeGitHub();
    const office = new Coordinator(store, engine, execute);
    office.activate(new Date('2026-10-29T00:00:00Z'), runtimeOnly);
    office.state.triage = { enabled: true, generation: 1, assignee: 'fixture-owner' };
    office.state.listener.nextCheckAt = '2099-01-01T00:00:00Z';
    expect(office.state.backgroundActivatedAt === null).toBe(runtimeOnly);
    const admitted = candidate({ status: 'blocked', stage: 'lead-pr', detail: 'Lead review needs a decision.', stop: { kind: 'unclassified', at: STARTED }, triageEffect: 'synthetic-triage-effect' });
    const dormant = { ...structuredClone(admitted), id: 'dormant', key: 'GH-6', triageEffect: undefined, admission: { ...admitted.admission!, jobId: 'dormant', key: 'GH-6' } };
    office.state.jobs!.push(dormant);
    Object.assign(timeLedger(store), { activatedAt: '2026-10-29T00:00:00Z', scopePolicy: 'model-work-v1' });
    store.state.workLog = [run('admitted-run', admitted.key), run('dormant-run', dormant.key)];

    await office.tick(new Date('2026-10-31T00:01:00Z'));

    const touched = runtimeOnly ? [admitted.key] : [admitted.key, dormant.key];
    expect(admitted.stoppedCard).toMatchObject({ phase: 'pending', stage: 'lead-pr' });
    expect(!!dormant.stoppedCard).toBe(!runtimeOnly);
    expect(office.state.requests!.filter(request => request.action === 'reconcile-stopped-card').map(request => request.key)).toEqual(touched);
    expect(timeLedger(store).entries.map(entry => entry.key)).toEqual(touched);
    expect(costLedger(store)!.entries.map(entry => entry.key)).toEqual(touched);
    // The card request is the project's to run: the scheduler does not hold it for background authority.
    const card = office.state.requests!.find(request => request.action === 'reconcile-stopped-card' && request.key === admitted.key)!;
    const items = scheduledWork({ store, engine, coordinator: office, conversations: new Conversations(store, engine, store.dataRoot) }, office.dependencyStores(), store.clock.now(), 'delivery');
    const cardWork = items.find(item => item.work.id === card.id)!;
    expect([cardWork.eligibility.state, cardWork.claimEligible?.()]).toEqual(['runnable', true]);
    // Nor the captured hours: the operations lane publishes them as on any other GitHub project.
    const operations = scheduledWork({ store, engine, coordinator: office, conversations: new Conversations(store, engine, store.dataRoot) }, office.dependencyStores(), store.clock.now(), 'operations');
    const hours = operations.find(item => item.stage === 'time-publication')!;
    expect([hours.eligibility.state, hours.claimEligible?.()]).toEqual(['runnable', true]);
    // The rest of the background tick stays out of runtime-only triage.
    expect(office.state.lastTickAt).toBe(runtimeOnly ? '' : '2026-10-31T00:01:00.000Z');
});

test('the runtime-only tick leaves Jira hours as they are', async () => {
    const root = mkdtempSync(resolve(tmpdir(), 'office-runtime-only-')), store = new Store(':memory:', projectById('cec'), root);
    cleanup.push(() => { store.close(); rmSync(root, { recursive: true, force: true }); });
    const office = new Coordinator(store, new Engine(store));
    office.activate(new Date('2026-10-29T00:00:00Z'), true);
    office.state.triage = { enabled: true, generation: 1, assignee: 'fixture-owner' };
    office.state.listener.nextCheckAt = '2099-01-01T00:00:00Z';
    // A saved pending day with no work behind it: Jira capture would mark it excluded.
    const saved = { id: 'CEC-1:2026-10-30', key: 'CEC-1', date: '2026-10-30', seconds: 60, sourceIds: [], status: 'pending' as const, detail: 'Saved', url: '' };
    Object.assign(timeLedger(store), { activatedAt: '2026-10-29T00:00:00Z', jiraActivatedAt: '2026-10-29T00:00:00Z', entries: [structuredClone(saved)] });
    store.state.workLog = [run('jira-run', 'CEC-2')];

    await office.tick(new Date('2026-10-31T00:01:00Z'));

    expect(timeLedger(store).entries).toEqual([saved]);
    // Nor does a Jira project gain a cost ledger: board cost is GitHub only.
    expect(timeLedger(store).cost).toBeUndefined();
});
