import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub, BASE } from '../support/fake-github';
import { withAssignment } from '../../../../server/workers/assignment-context';
import { Coordinator } from '../../../../server/scheduling/coordination';
import { reconcileReadRetries } from '../../../../server/scheduling/read-retries';
import { deliveryRetryDecision } from '../../../../server/delivery/attempts/delivery-retry';
import type { TicketJob } from '../../../../src/shared';

afterEach(cleanupFakes);
const GH_265 = 'Error: gh exited 1: gh: HTTP 499';
type Fake = ReturnType<typeof fakeGitHub>;

/** GH-265's shape: a hands-off implement claim stopped on a transient read before its developer started, its clean worktree at the base. */
function preWriter(detail = GH_265, kind: NonNullable<TicketJob['stop']>['kind'] = 'transient') {
    const f = fakeGitHub();
    f.store.state.paused = false;
    const job = f.candidate({ stage: 'implement', status: 'blocked', head: '', detail, stop: { kind, at: new Date().toISOString() } });
    f.state.local.head = BASE;
    return { f, job };
}
const decide = (f: Fake, job: TicketJob) => deliveryRetryDecision(f.store, job, new Date());
const developerRun = (f: Fake, job: TicketJob) => (f.store.state.workLog ??= []).push({ id: 'dev', requestId: job.id, stage: 'github-implement', role: 'developer', status: 'failed' } as any);
const effect = (f: Fake, job: TicketJob, status: string) =>
    f.store.db.prepare('INSERT INTO effects(id, work_key, status, body) VALUES(?, ?, ?, ?)').run('e', `${f.store.project.id}:delivery:${job.id}`, status, JSON.stringify({ id: 'e', attemptId: job.id, operation: 'github-project-status', status }));

test('a transient implement stop before any developer run is a pending read retry; after one, or on a stop that is no read, it is none', () => {
    const a = preWriter();
    expect(decide(a.f, a.job)).toMatchObject({ state: 'pending', mode: 'read', reason: 'implement stop before any developer run', head: '' });
    const b = preWriter();
    developerRun(b.f, b.job);
    expect(decide(b.f, b.job)).toMatchObject({ state: 'none', reason: 'No eligible delivery read on this stage' });
    const c = preWriter('Error: Recorded candidate changed branch or has uncommitted changes; preserve it for reconciliation', 'unclassified');
    expect(decide(c.f, c.job)).toMatchObject({ state: 'none', reason: 'The stop is not a transient read' });
    // A Dependabot alert's first writer keeps its own admission.
    const d = preWriter();
    d.f.store.state.coordination!.alertIssues = [{ id: 'dependabot-alert-1', alert: 1, package: 'x', issue: 5, status: 'tracked', detail: '', at: '' }];
    expect(decide(d.f, d.job).state).toBe('none');
});

test('an unsettled or unconfirmed write vetoes the implement retry, and the stop is a person\'s', () => {
    const cases: [string, (f: Fake, job: TicketJob) => void, RegExp][] = [
        ['an unsettled Effect', (f, job) => effect(f, job, 'uncertain'), /unsettled in the Effects ledger/],
        ['an uncertain receipt', (_f, job) => { job.steps.push({ stage: 'implement', result: { receipts: [{ id: 'r', action: 'git-push', target: 'x', verified: false, uncertain: true, detail: '' }] } as any }); }, /unconfirmed write receipt/],
        ['an uncertain card move', (_f, job) => { Object.assign(job, { detail: `Error: Board transition needs read-back: ${GH_265}`, stop: { kind: 'uncertain-effect', at: job.stop!.at } }); }, /write on this job is unconfirmed/],
    ];
    for (const [name, change, reason] of cases) {
        const { f, job } = preWriter();
        change(f, job);
        const decision = decide(f, job);
        expect(decision.state, name).toBe('ineligible');
        expect(decision.reason, name).toMatch(reason);
    }
});

/** Plans the stop's retry, queues it when due and pumps it under a scheduler claim, counting model workers by stage. */
async function retried(f: Fake, job: TicketJob, change: () => void = () => {}) {
    const runs: string[] = [];
    f.engine.agents.run = (async (_role: string, _task: string, _schema: unknown, options: { stage: string }) => { runs.push(options.stage); throw new Error(`stop at ${options.stage}`); }) as any;
    reconcileReadRetries(f.store, new Date());
    expect(job.retry, job.detail).toMatchObject({ attempts: 0, binding: { mode: 'read', stage: 'implement', head: '' } });
    reconcileReadRetries(f.store, new Date(job.retry!.nextAt));
    expect(job, job.detail).toMatchObject({ status: 'queued', detail: 'Automatic read retry 1/3 queued. Original failure retained in retry history.' });
    change();
    const claim = f.store.claimWork({ projectId: f.store.project.id, kind: 'delivery', id: job.id }, 'scheduler', job.stage)!;
    try { await withAssignment(claim, 'delivery', () => new Coordinator(f.store, f.engine, f.execute as any).pump({ kind: 'delivery', id: job.id })); }
    finally { f.store.finishClaim(claim.id, 'completed'); }
    return runs;
}

test('retry entry verifies the clean checkout at its recorded base, leaves the head empty and dispatches the first developer run', async () => {
    const { f, job } = preWriter();
    const runs = await retried(f, job);
    expect(runs).toEqual(['github-implement']);
    expect(job).toMatchObject({ stage: 'implement', head: '', candidateBase: BASE });
    expect(job.detail).toContain('stop at github-implement');
    expect(f.state.calls.some(call => call.startsWith('git push '))).toBe(false);
});

test.each([
    ['dirty', (f: Fake) => { f.state.local.dirty = true; }],
    ['moved', (f: Fake) => { f.state.local.head = 'c'.repeat(40); }],
] as const)('retry entry refuses a %s checkout before any developer run', async (_name, change) => {
    const { f, job } = preWriter();
    const runs = await retried(f, job, () => change(f));
    expect(runs).toEqual([]);
    expect(job).toMatchObject({ stage: 'implement', status: 'blocked', head: '' });
    expect(job.detail).toContain('Repair candidate changed or is dirty');
});
