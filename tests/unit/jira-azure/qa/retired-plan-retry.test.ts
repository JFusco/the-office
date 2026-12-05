import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { drainDelivery } from '../../../../server/jira-azure/pilot-delivery';
import { featureGate } from '../../../../server/features/enrollment-gate';
import { createFeature } from '../../../../server/features/commands';
import { projectById } from '../../../../server/office/projects';
import { Store } from '../../../../server/store/store';
import type { QAPlanRetryProof, QAPlanRetryRequest } from '../../../../src/contracts/qa-plan-retry';
import type { DeliveryRequest } from '../../../../src/shared';
import { decision, ticket } from '../parking/fixtures';

let dataRoot: string;
let store: Store;
const project = projectById('cec');
const key = 'CEC-154';

beforeEach(() => {
    dataRoot = mkdtempSync(resolve(tmpdir(), 'cec-qa-retry-history-'));
    store = new Store(resolve(dataRoot, 'office.sqlite'), project, dataRoot);
});

afterEach(() => {
    store.close();
    rmSync(dataRoot, { recursive: true, force: true });
});

function restore() {
    store.save();
    store.close();
    store = new Store(resolve(dataRoot, 'office.sqlite'), project, dataRoot);
    store.recover();
}

function queuedDecision() {
    const ticketState = ticket('QA');
    const runRoot = resolve(dataRoot, 'runs', ticketState.runId);
    const fromRunDir = resolve(runRoot, '.qa/runs/qa-retest-4');
    const toRunDir = resolve(runRoot, '.qa/runs/qa-retest-5');
    const proof: QAPlanRetryProof = { workerId: 'original-worker', commit: ticketState.commit, stage: 'retest', attempt: 4,
        fromRunDir, toRunDir, fingerprint: '1'.repeat(64), guideDigest: '2'.repeat(64),
        artifacts: [{ path: resolve(fromRunDir, 'plan.json'), sha256: '3'.repeat(64) }] };
    const originalResult = decision('', { qaRunDir: fromRunDir, paidRuns: 0, resolution: null });
    const binding: QAPlanRetryRequest = { proof, acknowledgeIncompleteHistory: true, approvedAt: '2026-11-15T05:33:11.487Z' };
    const request: DeliveryRequest = { id: 'prior-decision', key, action: 'resume-ticket', requestedAt: binding.approvedAt,
        status: 'queued', error: '', qaPlanRetry: binding };
    Object.assign(ticketState, { key, stage: 'retest', activity: 'blocked', attempt: 4, repairAttempts: { F1: 2 } });
    ticketState.results.retest = originalResult;
    store.state.tickets = [ticketState];
    store.state.deliveryQueue = [request];
    return { request, originalResult };
}

test.each(['open', 'closed'] as const)('refuses a restored one-ticket decision when the feature gate is %s', async gate => {
    const { request, originalResult } = queuedDecision();
    if (gate === 'closed') {
        const feature = createFeature(store, { action: 'create', requestId: 'feature', title: 'Fixture', intent: 'Find the closed gate' });
        feature.publication.push({ id: 'unapproved-item', key } as never);
    }
    restore();
    expect(featureGate(store, key).allowed).toBe(gate === 'open');
    const startPilot = vi.fn(), resume = vi.fn(), readback = vi.fn(), execute = vi.fn();
    const engine = { store, busy: false, agents: { active: new Map(), readback }, jira: { execute }, startPilot, resume };
    await drainDelivery.call(engine as never, request.id);
    store.close();
    store = new Store(resolve(dataRoot, 'office.sqlite'), project, dataRoot);

    expect(store.state.deliveryQueue).toEqual([{ ...request, status: 'blocked', error: expect.stringContaining('QA plan retry has retired') }]);
    expect(store.ticket(key)).toMatchObject({ stage: 'retest', activity: 'blocked', attempt: 4, repairAttempts: { F1: 2 },
        blocker: expect.stringContaining('QA plan retry has retired'), results: { retest: originalResult } });
    expect(store.ticket(key).qaPlanRetries).toBeUndefined();
    expect(startPilot).not.toHaveBeenCalled();
    expect(resume).not.toHaveBeenCalled();
    expect(readback).not.toHaveBeenCalled();
    expect(execute).not.toHaveBeenCalled();
});
