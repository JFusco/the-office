import { existsSync } from 'node:fs';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import type { command } from '../../../../server/workers/process';
import { checkpointVerification } from '../../../../server/maintenance/acceptance/verification-checkpoint';
import { importEditorHead, settleEditorHandbacks } from '../../../../server/maintenance/publication/editor-clone';
import { readSampledJournal } from '../../../../server/maintenance/publication/sampled-watch-journal';
import { handbackFixture } from './support/handback-fixture';
import { fixtureVerification, fixtureWitness, sampledProposal } from './support/sampled-handback-fixture';

const seams = vi.hoisted(() => ({ gate: vi.fn(), verify: vi.fn(), receipt: vi.fn(), witness: vi.fn() }));
vi.mock('../../../../server/maintenance/acceptance/policy', () => ({ assertAcceptancePolicy: seams.gate, assertDispatchPolicy: () => {} }));
vi.mock('../../../../server/maintenance/dependencies/proposal-supply', () => ({ assertSupplyCurrent: () => {}, assertSupplyDispatchCurrent: () => Infinity }));
vi.mock('../../../../server/maintenance/publication/maintenance-effect', () => ({ ownershipRefusal: () => undefined }));
vi.mock('../../../../server/maintenance/publication/reconcile-authority', () => ({ assertReconcileAuthority: () => {} }));
vi.mock('../../../../server/maintenance/publication/sampled-witness-policy', () => ({ sampledWitnessFactory: () => seams.witness }));
vi.mock('../../../../server/maintenance/verification/verify-proposal', async original => ({
    ...await original<object>(), verifyBoundMaintenanceProposal: seams.verify, readBoundVerification: seams.receipt,
    readBoundVerificationReceipt: seams.receipt,
}));

const clean: (() => void)[] = [];
afterEach(() => clean.splice(0).reverse().forEach(fn => fn()));
beforeEach(() => {
    vi.resetAllMocks();
    const digest = 'c'.repeat(64);
    seams.gate.mockReturnValue({ editorWatch: { mode: 'scheduled-metadata-v2', interpreterSha256: digest, frameworkSha256: digest, selectSha256: digest } });
    seams.witness.mockImplementation(fixtureWitness);
});

// All host samples are injected. Git alone touches the disposable repositories.
function observedGit(git: typeof command) {
    const state = { cwd: '/', reads: 0, swaps: 0 };
    const execute: typeof command = async (program, args, opts) => {
        if (program === 'lsof') { state.reads++; return 'p24\nfcwd\nn' + state.cwd + '\n'; }
        if (program === 'ps') return '24 24 S Tue Dec  1 01:00:00 2026\n';
        if (program !== 'git') throw new Error('Unexpected fixture command: ' + program);
        if (args.includes('maintenance editor handback')) state.swaps++;
        return git(program, args, opts);
    };
    return { state, execute };
}

async function prepared() {
    const f = await sampledProposal(clean);
    const proof = await fixtureVerification(f);
    seams.verify.mockResolvedValue(proof);
    seams.receipt.mockReturnValue(proof);
    return { ...f, ...observedGit(f.execute) };
}

test('normal import guards the swap and removal, preserving its one whole receipt in SQLite', async () => {
    const f = await prepared();
    const head = await importEditorHead(f.store, f.execute, f.candidate, f.head, () => {}, { run: f.run, position: f.step, settlement: f.whole });
    expect(head).toBe(f.head);
    expect(f.state.swaps).toBe(1);
    expect(f.git(f.candidate.candidate!.worktree, 'rev-parse', 'HEAD')).toBe(head);
    expect(existsSync(f.editor.root)).toBe(false);
    const saved = f.reopen().state.maintenance!.runs[0].publication!.candidates[0];
    const rows = saved.editor!.settlements!;
    expect(rows.map(row => [row.window, row.coverage, row.settled])).toEqual([
        ['whole', 'complete', true], ['partial', 'incomplete', true], ['partial', 'incomplete', true],
    ]);
    expect(rows[0]).toEqual(f.whole);
    expect(new Set(rows.map(row => row.sampledWatch!.journalSha256)).size).toBe(3);
    expect(saved.acceptance!.attempts[0].validation?.sampledWatchSha256).toBe(f.whole.sampledWatch!.journalSha256);
    expect(saved.editor!.imported).toBe(head);
});

test('restart after the original checkpoint independently samples before recovery, CAS and cleanup', async () => {
    const f = await prepared();
    checkpointVerification(f.store, f.candidate, f.attempt, f.whole);
    f.store.close();
    const reopened = f.reopen(), run = reopened.state.maintenance!.runs[0], candidate = run.publication!.candidates[0];
    expect(await settleEditorHandbacks(reopened, run, f.execute, () => {})).toEqual([]);
    expect(f.state.swaps).toBe(1);
    expect(f.git(candidate.candidate!.worktree, 'rev-parse', 'HEAD')).toBe(f.head);
    expect(existsSync(f.editor.root)).toBe(false);
    const rows = candidate.editor!.settlements!;
    expect(rows[0]).toEqual(f.whole);
    expect(rows.slice(1).map(row => [row.window, row.coverage, row.settled])).toEqual(Array(3).fill(['partial', 'incomplete', true]));
    expect(new Set(rows.map(row => row.sampledWatch!.journalSha256)).size).toBe(4);
    const reads = f.state.reads;
    expect(await settleEditorHandbacks(reopened, run, f.execute, () => {})).toEqual([]);
    expect(f.state).toMatchObject({ swaps: 1, reads });
});

test.each(['before swap', 'after durable import'] as const)('a fresh unknown %s holds the exact clone through a second restart', async boundary => {
    const f = await prepared();
    if (boundary === 'before swap') checkpointVerification(f.store, f.candidate, f.attempt, f.whole);
    else {
        await expect(importEditorHead(f.store, f.execute, f.candidate, f.head, () => {
            if (f.editor.imported) throw new Error('fixture stopped after durable import');
        }, { run: f.run, position: f.step, settlement: f.whole })).rejects.toThrow('fixture stopped after durable import');
    }
    f.store.close();
    const expectedRef = boundary === 'before swap' ? f.base : f.head;
    const swaps = f.state.swaps;
    expect(swaps).toBe(boundary === 'before swap' ? 0 : 1);
    f.state.cwd = f.editor.worktree;
    const reopened = f.reopen(), run = reopened.state.maintenance!.runs[0], candidate = run.publication!.candidates[0];
    expect(await settleEditorHandbacks(reopened, run, f.execute, () => {})).toHaveLength(1);
    const rows = candidate.editor!.settlements!;
    expect(rows[0]).toEqual(f.whole);
    const last = rows.at(-1)!;
    expect(last).toMatchObject({ settled: false, window: 'partial', coverage: 'incomplete', unrecognizedHolders: 1 });
    expect(readSampledJournal(f.editor.root, f.editor.sampledWatch!, last.sampledWatch!.journalSha256).unknown).toBe(true);
    const reads = f.state.reads;
    reopened.close();
    f.state.cwd = '/';
    const again = f.reopen(), saved = again.state.maintenance!.runs[0];
    expect(await settleEditorHandbacks(again, saved, f.execute, () => {})).toHaveLength(1);
    expect(saved.publication!.candidates[0].editor!.settlements).toEqual(rows);
    expect(f.state).toMatchObject({ reads, swaps });
    expect(f.git(candidate.candidate!.worktree, 'rev-parse', 'HEAD')).toBe(expectedRef);
    expect(existsSync(f.editor.root)).toBe(true);
});

test('a legacy attempt still imports under its own policy and a settled replay leaves the missing clone alone', async () => {
    const f = handbackFixture(clean), proposal = await f.proposal('fix: legacy');
    const editor = f.candidate.editor!, proof = await fixtureVerification({ ...f, ...proposal, editor });
    seams.gate.mockReturnValue({});
    seams.verify.mockResolvedValue(proof);
    seams.receipt.mockReturnValue(proof);
    const observed = observedGit(f.execute);
    await importEditorHead(f.store, observed.execute, f.candidate, proposal.head, () => {}, {
        run: f.run, position: proposal.step, settlement: { settled: true, window: 'whole', coverage: 'complete', outcome: 'not-observed',
            observations: [], payloads: [], scans: 2, holdersAtEnd: 0, failedScans: 0, unrecognizedHolders: 0, reasons: [],
            startedAt: '', returnedAt: '', endedAt: '' },
    });
    const reopened = f.reopen(), run = reopened.state.maintenance!.runs[0];
    expect(await settleEditorHandbacks(reopened, run, observed.execute, () => {})).toEqual([]);
    expect(run.publication!.candidates[0].editor?.imported).toBe(proposal.head);
    expect(existsSync(editor.root)).toBe(false);
    expect(observed.state).toMatchObject({ swaps: 1, reads: 0 });
    expect(seams.witness).not.toHaveBeenCalled();
});
