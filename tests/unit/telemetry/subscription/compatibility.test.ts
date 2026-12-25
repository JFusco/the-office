import { afterEach, expect, test } from 'vitest';
import { mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { launchPolicyFacts, retainLaunchPolicy, type LaunchPolicyReceipt } from '../../../../server/workers/launch-policy';
import { subscriptionReport } from '../../../../server/telemetry/subscription/report';
import { cleanupFakes, fakeGitHub } from '../../delivery/support/fake-github';
import { checkOutcome } from '../../delivery/recovery/baseline/outcome';
import { rehearsal, replayTime } from '../../../../scripts/model-launches/rehearsal';

afterEach(cleanupFakes);

test('20 an old receipt survives restart and projection in both reading orders without creating authority', () => {
    const f = fakeGitHub(5, { onDisk: true });
    const job = f.candidate({ status: 'blocked' }), before = structuredClone(job);
    const receipt: LaunchPolicyReceipt = { version: 1, workerId: 'old', stage: 'github-implement', program: 'claude',
        profile: { name: 'github-native', readOnly: false }, effective: { readOnly: false, terminateStragglers: true },
        at: '2026-11-01T18:00:00Z' };
    const dir = resolve(f.store.dataRoot, 'sessions', 'old');
    mkdirSync(dir, { recursive: true });
    expect(retainLaunchPolicy(dir, receipt)).toBe(true);
    const bytes = () => readFileSync(resolve(dir, 'launch-policy.json'), 'utf8');
    const oldReader = () => launchPolicyFacts(JSON.parse(bytes()), 'old', receipt.stage, 'claude');
    const original = bytes();
    expect(oldReader()).toEqual(receipt);
    f.store.save();
    const { store, delivery } = f.reopen();
    const work = { id: 'old', stage: receipt.stage, provider: 'claude', startedAt: receipt.at, status: 'interrupted' };
    const report = subscriptionReport({ work, policy: JSON.parse(bytes()) }, replayTime);
    expect(report).toMatchObject({ profile: 'github-native', provider: 'claude', observedModel: null,
        login: 'unknown', eligibility: 'unknown', authorized: false });
    expect(oldReader()).toEqual(receipt);
    const example = rehearsal('claude'), projected = subscriptionReport(example, replayTime);
    expect(projected.eligibility).toBe('eligible for pilot');
    expect(launchPolicyFacts(projected, 'id', 'discussion', 'claude')).toBeUndefined();
    expect(subscriptionReport({ ...example, policy: projected }, replayTime).eligibility).toBe('unknown');
    expect(bytes()).toBe(original);
    expect(readdirSync(dir)).toEqual(['launch-policy.json']);
    // Existing startup migrations supply both arrays when a saved job omits them.
    expect(delivery.jobs.find(row => row.id === before.id)).toEqual({ ...before, prerequisites: [], timing: [] });
    checkOutcome({ claims: store.activeClaims().length, workers: store.state.workLog?.length ?? 0,
        writes: f.state.mutations.length, grants: [report, projected].filter(row => row.authorized).length },
        { claims: 0, workers: 0, writes: 0, grants: 0 }, 'grants', 1);
});
