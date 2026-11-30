import { afterEach, expect, test, vi } from 'vitest';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { Store } from '../../../server/store/store';
import { cleanupFakes, HEAD } from './publication/support/fake-maintenance-github';
import { OPEN_LINT, weeklyFixture, RESTORE_REFUSED } from './support/weekly-fixture';
afterEach(cleanupFakes);
vi.mock('../../../server/delivery/publication/release-marker-check', async importOriginal => ({ ...await importOriginal<object>(), releaseMarkerApplies: () => false }));

/** Every Effect row, as the store holds it. */
const effectRows = (w: ReturnType<typeof weeklyFixture>) => (w.f.store.db.prepare('SELECT body FROM effects ORDER BY id').all() as { body: string }[]).map(row => row.body);

test.each([
    ['after the vendor review was saved', 1, undefined],
    ['after the issue decision was saved', 2, undefined],
    ['after the issue, candidate and editor step', 3, undefined],
    ['after the draft content was saved', 4, undefined],
    ['after the issue create was sent and its response lost', 3, 'issue-create'],
    ['after the issue assignment was sent and its response lost', 3, 'issue-assign'],
    ['after the push was sent and its response lost', 5, 'pushLost'],
    ['after the draft was created and its response lost', 5, 'pr-create'],
    ['after the link comment was posted and its response lost', 5, 'comment'],
] as const)('a run interrupted %s reloads unchanged, never resumes by itself, and settles by read-back with no write', async (_phase, claims, fault) => {
    const w = weeklyFixture({ onDisk: true, project: 'fixture', lint: OPEN_LINT, unenforceable: RESTORE_REFUSED });
    await w.drive('weekly', claims - 1);
    if (fault) w.f.state.faults[fault] = 'lost';
    await w.drive('weekly', 1);
    // A crash in the middle of the next claim: the run was claimed and working when the process stopped.
    if (!fault) { w.runOf().status = 'working'; w.f.store.save(); }
    const steps = JSON.stringify(w.runOf().steps), publication = JSON.stringify(w.runOf().publication ?? null), effects = effectRows(w), writes = [...w.f.state.writes];
    w.restart();
    const run = w.runOf();
    expect(run.status).toBe(fault ? 'blocked' : 'interrupted');
    expect(JSON.stringify(run.steps)).toBe(steps);
    expect(JSON.stringify(run.publication ?? null)).toBe(publication);
    expect(effectRows(w)).toEqual(effects);
    await w.f.claimed(run, 'maintenance', () => w.maintenance.pump('weekly'));
    expect(JSON.stringify(w.runOf().steps)).toBe(steps);
    expect(w.f.state.writes).toEqual(writes);
    // The deliberate read-back settles any attempted write from its saved payload and writer; nothing is resent. An editor
    // clone its own watch never accounted for (the restart lost what it saw) is held for reconciliation, not handed back.
    const reconciled = await w.reconcile(), held = _phase === 'after the issue, candidate and editor step';
    if (held) {
        expect(reconciled.status).not.toBe('reconciled');
        expect(reconciled.error).toMatch(/held for reconciliation/);
        expect(w.runOf().publication!.candidates[0].editor).toMatchObject({ verified: true });
        expect(w.runOf().publication!.candidates[0].editor!.imported).toBeUndefined();
        expect(existsSync(w.runOf().publication!.candidates[0].editor!.root)).toBe(true);
        rmSync(w.runOf().publication!.candidates[0].editor!.root, { recursive: true, force: true });
    } else expect(reconciled.status).toBe('reconciled');
    expect(w.f.state.writes).toEqual(writes);
    expect(effectRows(w).map(row => JSON.parse(row).status).filter(status => status !== 'verified')).toEqual([]);
});

const OPERATIONS = { 'issue-create': 'github-issue-create', 'issue-assign': 'github-issue-assign', push: 'git-push', 'pr-create': 'github-pr-create', comment: 'github-issue-comment' } as const;
const SENDS = { 'issue-create': 'issue-create', 'issue-assign': 'issue-assign', push: 'push ', 'pr-create': 'pr-create ', comment: 'comment' } as const;

test.each([
    ['issue-create', 'before'], ['issue-create', 'after'], ['issue-assign', 'before'], ['issue-assign', 'after'],
    ['push', 'before'], ['push', 'after'],
    ['pr-create', 'before'], ['pr-create', 'after'], ['comment', 'before'], ['comment', 'after'],
] as const)('a crash at the %s send (%s the provider applied it) reopens a working run with its Effect dispatching; startup sends nothing and only an observed write settles', async (op, when) => {
    const w = weeklyFixture({ onDisk: true, project: 'fixture', lint: OPEN_LINT, unenforceable: RESTORE_REFUSED });
    w.f.state.crashAt = { op, when };
    await expect(w.drive()).rejects.toThrow();
    expect(w.f.state.crashed).toBe(true);
    const writes = [...w.f.state.writes], sent = writes.filter(write => write.startsWith(SENDS[op]));
    expect(sent).toHaveLength(when === 'after' ? 1 : 0);
    // The file exactly as the crash left it: the run working, its attempted write dispatching.
    w.restartAfterCrash();
    const attempt = () => (w.f.store.db.prepare('SELECT body FROM effects ORDER BY id').all() as { body: string }[]).map(row => JSON.parse(row.body)).find(effect => effect.operation === OPERATIONS[op]);
    expect(w.runOf().status).toBe('working');
    expect(attempt()).toMatchObject({ status: 'dispatching' });
    w.f.store.recover();
    expect(w.runOf().status).toBe('interrupted');
    expect(attempt()).toMatchObject({ status: 'uncertain' });
    // Startup and the next claim send nothing.
    await w.f.claimed(w.runOf(), 'maintenance', () => w.maintenance.pump('weekly'));
    expect(w.f.state.writes).toEqual(writes);
    // The deliberate read-back settles a write the provider shows and leaves an unobserved attempt unsettled, resending neither.
    const run = await w.reconcile();
    expect(w.f.state.writes).toEqual(writes);
    if (when === 'after') {
        expect(attempt()).toMatchObject({ status: 'verified' });
        expect(run.status).toBe('reconciled');
    } else {
        expect(attempt()).toMatchObject({ status: 'uncertain' });
        expect(run).toMatchObject({ status: 'interrupted', error: expect.stringMatching(new RegExp(`Publication read-back is incomplete: ${OPERATIONS[op]}`)) });
    }
});

test('a crash after the editor returned but before its handback is recorded is held for reconciliation by the deliberate read-back: its watch never accounted for it', async () => {
    const w = weeklyFixture({ onDisk: true, project: 'fixture', lint: OPEN_LINT, unenforceable: RESTORE_REFUSED });
    // The process dies at the handback's first check in the clone: the editor step is saved, the group's record of it is not.
    let crashed = false;
    w.maintenance.execute = (async (program: string, args: string[], options?: any) => {
        if (!crashed && program === 'git' && args[2] === 'fsck') { crashed = true; w.f.state.crashed = true; w.f.store.close(); throw new Error('simulated crash at the handback'); }
        return w.execute(program, args, options);
    }) as any;
    await expect(w.drive()).rejects.toThrow();
    expect(crashed).toBe(true);
    const writes = [...w.f.state.writes];
    w.restartAfterCrash();
    const progress = () => w.runOf().publication!.candidates[0];
    const editor = progress().editor!;
    try {
        // The file as the crash left it: the proposal step saved for the clone, no recorded position, nothing handed back.
        expect(w.runOf().steps.filter(step => step.stage === 'proposal').map(step => step.result.candidates[0]?.worktree)).toEqual([editor.worktree]);
        expect(progress().proposalStep).toBeUndefined();
        expect(editor).toMatchObject({ verified: true });
        expect(editor.importing).toBeUndefined();
        expect(editor.imported).toBeUndefined();
        expect(await w.execute('git', ['-c', 'core.hooksPath=/dev/null', 'rev-parse', '--verify', `refs/heads/${w.branchOf()}^{commit}`], { cwd: w.worktreeOf() })).toBe('b'.repeat(40));
        w.f.store.recover();
        expect(w.runOf().status).toBe('interrupted');
        // Startup and the next claim hand nothing back.
        await w.f.claimed(w.runOf(), 'maintenance', () => w.maintenance.pump('weekly'));
        expect(progress().editor!.imported).toBeUndefined();
        // The deliberate read-back finds the one saved editor result, but the restart lost what its watch saw: nothing
        // shows whether a program it linked still runs outside the clone. It is held, neither handed back nor removed.
        const reconciled = await w.reconcile();
        expect(reconciled.status).not.toBe('reconciled');
        expect(reconciled.error).toMatch(/held for reconciliation/);
        expect(progress().editor!.imported).toBeUndefined();
        expect(progress().editor!.importing).toBeUndefined();
        expect(await w.execute('git', ['-c', 'core.hooksPath=/dev/null', 'rev-parse', '--verify', `refs/heads/${w.branchOf()}^{commit}`], { cwd: w.worktreeOf() })).toBe('b'.repeat(40));
        expect(existsSync(editor.root)).toBe(true);
        const saved = fromDisk(w);
        try {
            const stored = saved.state.maintenance!.runs.find(run => run.id === w.runOf().id)!;
            expect(stored.error).toMatch(/held for reconciliation/);
            expect(stored.publication!.candidates[0].editor!.settlements).toBeUndefined();
        } finally { saved.close(); }
        expect(w.f.state.writes).toEqual(writes);
    } finally { rmSync(editor.root, { recursive: true, force: true }); }
});

test.each([
    ['a blocked outcome', (result: any) => ({ ...result, outcome: 'blocked', blocker: 'checks failed' })],
    ['an uncertain receipt', (result: any) => ({ ...result, receipts: [{ id: 'r', action: 'note', target: '', verified: true, uncertain: true, detail: '' }] })],
    ['another issue', (result: any) => ({ ...result, candidates: result.candidates.map((built: any) => ({ ...built, issue: built.issue + 1 })) })],
    ['two candidates', (result: any) => ({ ...result, candidates: [...result.candidates, ...result.candidates] })],
    ['a check output the harness could not retain', (result: any) => ({ ...result, checks: result.checks.map((check: any) => ({ ...check, path: `${check.path}.missing` })) })],
] as const)('an editor result refused with %s, saved but never accepted by its group, is not handed back by the deliberate read-back', async (_name, refuse) => {
    const w = weeklyFixture({ onDisk: true, project: 'fixture', lint: OPEN_LINT, unenforceable: RESTORE_REFUSED });
    const runWorker = w.agents.run;
    w.agents.run = async (role: string, task: string, schema: unknown, options: any) => {
        const result = await runWorker(role, task, schema, options);
        return options.stage === 'proposal' ? refuse(result) : result;
    };
    await w.drive();
    const progress = () => w.runOf().publication!.candidates[0];
    const editor = progress().editor!, writes = [...w.f.state.writes];
    try {
        // The normal path refused it: the run stopped with the result saved, no recorded position and nothing handed back.
        expect(w.runOf().status).not.toBe('completed');
        expect(w.runOf().steps.filter(step => step.stage === 'proposal')).toHaveLength(1);
        expect(progress().proposalStep).toBeUndefined();
        w.restart();
        // Recovery applies the same gates and settles the run without a handback.
        expect((await w.reconcile()).status).toBe('reconciled');
        // As the normal path would: the real branch stays at the base, the clone is kept, nothing is written.
        expect(progress().editor!.imported).toBeUndefined();
        expect(progress().editor!.importing).toBeUndefined();
        expect(await w.execute('git', ['-c', 'core.hooksPath=/dev/null', 'rev-parse', '--verify', `refs/heads/${w.branchOf()}^{commit}`], { cwd: w.worktreeOf() })).toBe('b'.repeat(40));
        expect(existsSync(editor.root)).toBe(true);
        expect(w.f.state.writes).toEqual(writes);
    } finally { rmSync(editor.root, { recursive: true, force: true }); }
});

/** One ordinary scheduler claim of the weekly run, on whatever service the fixture holds now. */
const claim = (w: ReturnType<typeof weeklyFixture>) => w.f.claimed(w.runOf(), 'maintenance', () => w.maintenance.pump('weekly'));
/** A connection opened on the store file as it is, with no save from the running service first. */
const fromDisk = (w: ReturnType<typeof weeklyFixture>) => { const store = new Store(resolve(w.f.root, 'office.sqlite'), w.f.project, resolve(w.f.root, 'data')); return store; };

test('the handback in the claim after the editor\'s yield settles on the watch that saw the whole run; a restart between the claims settles partially', async () => {
    const w = weeklyFixture({ onDisk: true, project: 'fixture', lint: OPEN_LINT, unenforceable: RESTORE_REFUSED });
    // Three claims: the vendor review, the issue decision, then the issue, the candidate and the editor, which yields.
    for (let n = 0; n < 3; n++) await claim(w);
    const progress = () => w.runOf().publication!.candidates[0];
    expect(w.runOf().steps.filter(step => step.stage === 'proposal')).toHaveLength(1);
    expect(progress().editor).toMatchObject({ verified: true });
    expect(progress().editor!.imported).toBeUndefined();
    const yielded = Date.now();
    await claim(w);
    const [settlement] = progress().editor!.settlements!;
    expect(progress().editor!.settlements).toHaveLength(1);
    expect(progress().editor).toMatchObject({ imported: HEAD });
    // The watch started once, before the editor, on exactly this clone, and its return deadline ran from the editor's return.
    expect(settlement).toMatchObject({ window: 'whole', settled: true, outcome: 'not-observed', failedScans: 0, reasons: [] });
    expect(w.hookListings()).toBe(1);
    expect(progress().editor!.worktree).toBe(w.cloneOf());
    expect(Date.parse(settlement.returnedAt)).toBeLessThanOrEqual(yielded);
    // The same yield across a service restart: the new service has no watch, and nothing saved accounts for the one that
    // saw the editor, so the clone is held for reconciliation, not handed back.
    const r = weeklyFixture({ onDisk: true, project: 'fixture', lint: OPEN_LINT, unenforceable: RESTORE_REFUSED });
    for (let n = 0; n < 3; n++) await claim(r);
    r.restart();
    await claim(r);
    const restarted = r.runOf().publication!.candidates[0].editor!;
    expect(r.runOf()).toMatchObject({ status: 'blocked', stop: { kind: 'authority' } });
    expect(r.runOf().error).toMatch(/held for reconciliation/);
    expect(restarted.imported).toBeUndefined();
    expect(restarted.settlements).toBeUndefined();
    expect(existsSync(restarted.root)).toBe(true);
    expect(r.hookListings()).toBe(1);
    rmSync(restarted.root, { recursive: true, force: true });
});

test('a handback refused at verification after a clear settlement saves no settlement, no import intent and no accepted proposal position', async () => {
    const w = weeklyFixture({ onDisk: true, project: 'fixture', lint: OPEN_LINT, unenforceable: RESTORE_REFUSED });
    const runWorker = w.agents.run;
    // The editor leaves a hooks folder in its clone's .git, which the clone's binding does not hold.
    w.agents.run = async (role: string, task: string, schema: unknown, options: any) => {
        const result = await runWorker(role, task, schema, options);
        if (options.stage === 'proposal') mkdirSync(resolve(w.cloneOf(), '.git', 'hooks'));
        return result;
    };
    await w.drive();
    expect(w.runOf()).toMatchObject({ status: 'blocked', stop: { kind: 'authority' } });
    expect(w.runOf().error).toMatch(/hooks changed/);
    const saved = fromDisk(w);
    try {
        const progress = saved.state.maintenance!.runs.find(run => run.id === 'weekly')!.publication!.candidates[0];
        expect(progress.proposalStep).toBeUndefined();
        expect(progress.editor).toMatchObject({ verified: true });
        expect(progress.editor!.importing).toBeUndefined();
        expect(progress.editor!.imported).toBeUndefined();
        expect(progress.editor!.settlements).toBeUndefined();
        expect(existsSync(progress.editor!.root)).toBe(true);
    } finally { saved.close(); }
    expect(await w.execute('git', ['-c', 'core.hooksPath=/dev/null', 'rev-parse', '--verify', `refs/heads/${w.branchOf()}^{commit}`], { cwd: w.worktreeOf() })).toBe('b'.repeat(40));
    rmSync(w.runOf().publication!.candidates[0].editor!.root, { recursive: true, force: true });
});

test('an ordinary save while the handback is under way publishes no proposal position, no import intent and no settlement', async () => {
    const w = weeklyFixture({ onDisk: true, project: 'fixture', lint: OPEN_LINT, unenforceable: RESTORE_REFUSED });
    // Another save of the store (a pause event, another run) lands while the handback checks the clone, then the process dies.
    let crashed = false;
    w.maintenance.execute = (async (program: string, args: string[], options?: any) => {
        if (!crashed && program === 'git' && args[2] === 'fsck') { w.f.store.save(); crashed = true; w.f.state.crashed = true; w.f.store.close(); throw new Error('simulated crash at the handback'); }
        return w.execute(program, args, options);
    }) as any;
    await expect(w.drive()).rejects.toThrow();
    expect(crashed).toBe(true);
    const saved = fromDisk(w);
    try {
        const progress = saved.state.maintenance!.runs.find(run => run.id === 'weekly')!.publication!.candidates[0];
        expect(progress.proposalStep).toBeUndefined();
        expect(progress.editor).toMatchObject({ verified: true });
        expect(progress.editor!.importing).toBeUndefined();
        expect(progress.editor!.settlements).toBeUndefined();
        rmSync(progress.editor!.root, { recursive: true, force: true });
    } finally { saved.close(); }
});

test('a handback after a restart between the claims holds the clone before any scan: no settlement, the record kept, the branch at the base', async () => {
    const w = weeklyFixture({ onDisk: true, project: 'fixture', lint: OPEN_LINT, unenforceable: RESTORE_REFUSED });
    for (let n = 0; n < 3; n++) await claim(w);
    w.restart();
    w.holdClone(true);
    const read = w.inventories();
    await claim(w);
    // Held because nothing accounts for the watch that saw the editor: no scan could settle that, so none runs.
    expect(w.inventories() - read).toBe(0);
    expect(w.runOf()).toMatchObject({ status: 'blocked', stop: { kind: 'authority' } });
    expect(w.runOf().error).toMatch(/held for reconciliation/);
    const saved = fromDisk(w);
    try {
        const editor = saved.state.maintenance!.runs.find(run => run.id === 'weekly')!.publication!.candidates[0].editor!;
        expect(editor.settlements).toBeUndefined();
        expect(editor.importing).toBeUndefined();
        expect(existsSync(editor.root)).toBe(true);
        rmSync(editor.root, { recursive: true, force: true });
    } finally { saved.close(); }
    expect(await w.execute('git', ['-c', 'core.hooksPath=/dev/null', 'rev-parse', '--verify', `refs/heads/${w.branchOf()}^{commit}`], { cwd: w.worktreeOf() })).toBe('b'.repeat(40));
});
