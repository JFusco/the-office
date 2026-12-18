import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import type { TicketJob } from '../../../../src/shared';
import { coordination } from '../../../../server/scheduling/coordination';
import { caseTools, toolContext } from '../../../../server/overlord/investigation/case-tools';
import { preparePatch, sourceRepair } from '../../../../server/overlord/investigation/source-repair';
import * as sourceRepairs from '../../../../server/overlord/investigation/source-repair';
import * as sessions from '../../../../server/overlord/investigation/session';
import * as policy from '../../../../server/overlord/follow-policy';
import { candidates, reserve, runInvestigation, wake } from '../../../../server/overlord/investigation/wake';
import { latest } from '../../../../server/overlord/investigation/journal';
import { supplement } from '../../../../server/overlord/investigation/inventory';
import { proposalInput } from '../../../../server/delivery/repairs/overlord-proposal';
import { available } from '../../../../server/overlord/supervision/inbox';
import { stopped } from '../recovery-fixture';

const diff = 'diff --git a/sum.js b/sum.js\n--- a/sum.js\n+++ b/sum.js\n@@ -1 +1 @@\n-a\n+b\n';
const reply: sessions.Turn = {
    command: '', read: '', finding: 'Test reproduced', next: 'Check original review', briefTeam: false, revisitMinutes: 0,
    takeover: { owner: 'overlord', reason: 'Tested correction', operation: 'repair', description: null },
};
function fixture() {
    const { store, dir, commit } = stopped('native');
    const state = store.state.coordination = coordination();
    state.enabled = true;
    const root = join(dir, 'ticket-work', 'original');
    mkdirSync(root, { recursive: true });
    const path = join(root, 'check');
    writeFileSync(path, 'Failed test');
    const result = { outcome: 'failed', worktree: join(dir, 'candidate'), branch: 'topic', commit, prId: 0, paidRuns: 0,
        findings: [{ id: 'unexpected-output', status: 'open' }], receipts: [],
        resolution: { kind: 'source-repair', findingIds: ['unexpected-output'], evidenceIds: ['test'] },
        evidence: [{ id: 'test', commit, path }] };
    const job: TicketJob = { id: 'original', key: 'GH-77', stage: 'validate', status: 'blocked', detail: 'Unknown defect',
        head: commit, pr: 0, branch: result.branch, worktree: result.worktree, prUrl: '', requestedAt: store.clock.now().toISOString(),
        admission: { kind: 'manual', projectId: store.project.id, jobId: 'original', key: 'GH-77', reference: 'original', at: store.clock.now().toISOString() },
        steps: [{ stage: 'validate', result } as never] };
    state.jobs = [job];
    const read = () => supplement(store, [], [], () => 'clear');
    const candidate = candidates(store, read)[0], entry = reserve(candidate, commit)!;
    const repair = () => sourceRepair(store, read()[0], undefined, entry.claim);
    const execute = vi.fn(async (_: string, args: string[]) => args[0] === 'remote' ? 'https://github.com/' + store.project.repository :
        args[0] === 'rev-parse' ? commit : args[0] === 'branch' ? 'topic' : '');
    return { store, candidate, entry, job, repair, delivery: { store, jobs: [job], execute }, dir };
}

test('when no ordinary option exists a private correction enters the original repair and review cycle once', async () => {
    const { store, candidate, entry, job, delivery, dir } = fixture();
    expect(available(store, candidate.lead, undefined, entry.claim)).toBeUndefined();
    const choices = caseTools(store, candidate.lead, undefined, entry.claim);
    expect(toolContext(choices).map(t => t.operation)).toContain('repair');
    const tool = choices.find(t => t.action === 'repair')!;
    const patch = await preparePatch(delivery as never, tool, dir, () => true, async () => diff);
    expect(patch).toBeDefined();
    await runInvestigation(candidate, entry, () => true, async () => ({
        command: '', read: '', finding: 'Test reproduced', next: 'Check original review', briefTeam: false, revisitMinutes: 1,
        takeover: { owner: 'overlord', reason: 'Tested correction', operation: 'repair', description: null },
    }), { choices, patch });
    expect(job).toMatchObject({ stage: 'update-base', status: 'queued', repairCycle: { phase: 'repair', attempts: 1 },
        approach: { review: 'focused', validation: 'independent-checks' } });
    expect(proposalInput(store, job)).toContain('sum.js');
    expect(latest(store)[0]).toMatchObject({ state: 'waiting', intervention: { action: 'repair' } });
    expect(delivery.execute.mock.calls.every(([name]) => name === 'git')).toBe(true);
    expect(caseTools(store, candidate.lead, undefined, entry.claim)).toEqual([]);
});

test.each(['head', 'ownership', 'uncertain', 'hold', 'budget', 'card'] as const)('a changed %s prevents a repair', condition => {
    const { store, job, repair, entry } = fixture();
    expect(repair()).toBeDefined();
    if (condition === 'head') job.head = '1'.repeat(40);
    if (condition === 'ownership') store.finishClaim(entry.claim, 'interrupted');
    if (condition === 'uncertain') store.putEffect({ id: 'attempt', work: entry.work, status: 'uncertain' } as never);
    if (condition === 'hold') store.state.paused = true;
    if (condition === 'budget') job.repairCycle = { attempts: 6, findingAttempts: {}, phase: 'repair' } as never;
    if (condition === 'card') job.stoppedCard = { phase: 'commented' } as never;
    expect(repair()).toBeUndefined();
});

test.each(['diff check', 'preparation', 'artifact write'])('a failed %s records a refused repair and releases its claim', async fault => {
    const { store, candidate, entry, job, delivery, dir } = fixture();
    const choices = caseTools(store, candidate.lead, undefined, entry.claim);
    const tool = choices.find(t => t.action === 'repair')!;
    const apply = vi.fn();
    const patch = await preparePatch(delivery as never, tool, dir, () => true, async () => {
        if (fault === 'diff check') throw Error('git diff --check failed');
        return diff;
    }, async () => {
        if (fault === 'preparation') throw Error('Original candidate changed');
        rmSync(join(dir, 'ticket-work', job.id), { recursive: true });
        return { apply };
    });
    expect(patch).toBeUndefined();
    await runInvestigation(candidate, entry, () => true, async () => reply, { choices, patch });
    const saved = latest(store)[0];
    expect(saved).toMatchObject({ state: 'waiting', next: expect.stringContaining('checked source diff'),
        takeover: { reason: reply.takeover!.reason } });
    expect(Date.parse(saved.nextAt!) - Date.parse(saved.at)).toBeGreaterThanOrEqual(30 * 60000);
    expect(saved.intervention).toBeUndefined();
    expect(job.status).toBe('blocked');
    expect(apply).not.toHaveBeenCalled();
    expect(store.activeClaims()).toEqual([]);
});

test.each(['brief', 'tool request', 'other owner', 'valid'] as const)('wake prepares a repair only for an admissible turn (%s)', async kind => {
    const { store, entry, job, dir, delivery } = fixture();
    store.finishClaim(entry.claim, 'interrupted');
    const turn = structuredClone(reply);
    if (kind === 'brief') turn.briefTeam = true;
    if (kind === 'tool request') turn.read = 'history';
    if (kind === 'other owner') turn.takeover!.owner = 'operator';
    const investigate = vi.spyOn(sessions, 'investigate').mockResolvedValue(turn);
    const sourceRepairsPrepare = preparePatch;
    const prepare = vi.spyOn(sourceRepairs, 'preparePatch').mockImplementation((...args) =>
        sourceRepairsPrepare(args[0], args[1], args[2], args[3], async () => diff));
    const config = vi.spyOn(policy, 'followPolicy').mockReturnValue({ hash: 'fixture', policy: { investigate: true, supervise: true } } as never);
    let running: Promise<unknown> | undefined;
    const refresh = vi.fn(async () => {});
    const offices = {
        entries: new Map([[store.project.id, { store, coordinator: { execute: delivery.execute } }]]),
        stores: () => new Map([[store.project.id, store]]),
        projection: () => [], incidents: { current: () => [] },
        sessions: { forProject: (_: unknown, key: string) => ({ project: store.project.id, key, fresh: true, complete: true,
            ownership: { status: 'clear', matches: [] } }), refresh, current: { complete: true, expiresAt: new Date(Date.now() + 60000).toISOString() } },
        operations: { run: (operation: () => Promise<unknown>) => running = operation() },
    };
    try {
        expect(wake(offices as never, dir, entry.release, () => true)).toBe('started');
        await running;
        expect(investigate).toHaveBeenCalledOnce();
        const saved = latest(store)[0];
        expect(saved.state).toBe('waiting');
        if (kind === 'valid') {
            expect(prepare).toHaveBeenCalledOnce();
            expect(saved.intervention?.action).toBe('repair');
            expect(job.status).toBe('queued');
        } else {
            expect(prepare).not.toHaveBeenCalled();
            expect(refresh).not.toHaveBeenCalled();
            expect(saved.next).toContain(kind === 'tool request' ? 'Finish evidence gathering' : 'requires Overlord ownership');
            expect(saved.takeover?.reason).toBe(turn.takeover!.reason);
            expect(saved.intervention).toBeUndefined();
            expect(job.status).toBe('blocked');
            expect(readdirSync(join(dir, 'ticket-work', job.id))).toEqual(['check']);
        }
        expect(store.activeClaims()).toEqual([]);
    } finally {
        investigate.mockRestore();
        prepare.mockRestore();
        config.mockRestore();
    }
});
