import { resumeVerifiedSupplyWait } from '../../../../server/maintenance/acceptance/resume-verification';
import { CandidateGroup } from '../../../../server/maintenance/publication/candidate-group';
import { implementationChecked } from '../../../../server/maintenance/publication/evidence-gates';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { importEditorHead, settleEditorHandbacks } from '../../../../server/maintenance/publication/editor-clone';
import { parseProposalCommit } from '../../../../server/maintenance/verification/git';
import { type BoundMaintenanceVerification, type BoundMaintenanceProposalInput, ProposalVerificationHold, ProposalVerificationRejected } from '../../../../server/maintenance/verification/verify-proposal';
import { handbackProof, v2CandidateRefusal } from '../../../../server/maintenance/acceptance/handback';
import { handbackFixture } from './support/handback-fixture';
import type { MaintenanceEditorSettlement } from '../../../../src/shared';

const seams = vi.hoisted(() => ({ policy: vi.fn(), fence: vi.fn(), supplyFence: vi.fn(), supply: vi.fn(), verify: vi.fn(), receipt: vi.fn() }));
vi.mock('../../../../server/maintenance/acceptance/policy', () => ({ assertAcceptancePolicy: seams.policy, assertDispatchPolicy: seams.fence }));
vi.mock('../../../../server/maintenance/dependencies/proposal-supply', () => ({ assertSupplyCurrent: seams.supply, assertSupplyDispatchCurrent: seams.supplyFence }));
vi.mock('../../../../server/maintenance/publication/maintenance-effect', () => ({ ownershipRefusal: () => undefined }));
vi.mock('../../../../server/maintenance/publication/reconcile-authority', () => ({ assertReconcileAuthority: () => {} }));
vi.mock('../../../../server/maintenance/verification/verify-proposal', async original => ({
    ...await original<object>(), verifyBoundMaintenanceProposal: seams.verify,
    readBoundVerification: seams.receipt, readBoundVerificationReceipt: seams.receipt,
}));
vi.mock('../../../../server/maintenance/publication/editor-settlement', async original => ({
    ...await original<object>(), settleEditorClone: () => quiet, assertQuietForRemoval: () => {},
}));

const cleanup: (() => void)[] = [];
const quiet: MaintenanceEditorSettlement = { outcome: 'not-observed', settled: true, window: 'whole', coverage: 'complete', payloads: [], observations: [],
    scans: 2, failedScans: 0, unrecognizedHolders: 0, holdersAtEnd: 0, startedAt: '', returnedAt: '', endedAt: '', reasons: [] };
const sha = (text: string | Buffer) => createHash('sha256').update(text).digest('hex');
const proofs = new Map<string, BoundMaintenanceVerification>();
afterEach(() => cleanup.splice(0).reverse().forEach(fn => fn()));

function injectedQA(input: BoundMaintenanceProposalInput): BoundMaintenanceVerification {
    const { store, run, editorGitDir, attemptId, base, head, branch, policyDigest } = input;
    const env = { PATH: process.env.PATH, HOME: store.dataRoot, GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1', GIT_NO_REPLACE_OBJECTS: '1' };
    const git = (...args: string[]) => execFileSync('git', ['--git-dir', editorGitDir, ...args], { env });
    const object = parseProposalCommit(git('cat-file', 'commit', head), base, head);
    if (!object.message.toString().startsWith('fix: ')) throw new ProposalVerificationRejected('fixture commit message');
    const inputsDigest = sha(git('show', head + ':pnpm-lock.yaml'));
    const proof: BoundMaintenanceVerification = {
        version: 1, outcome: 'passed', runId: run.id, base, head, branch, tree: object.tree, messageSha256: object.messageSha256,
        policyDigest, attemptId, artifactSha256: sha(attemptId + head), deltaSha256: sha(object.tree), quarantineGitDir: editorGitDir,
        supply: { acceptancePolicyDigest: policyDigest, policyDigest: sha('supply-policy'), materializationPolicyDigest: sha('materialize'),
            inputsDigest, bundleDigest: sha(inputsDigest + 'verified-metadata'), indexDigest: sha('index'), metadataDigest: sha('verified-metadata'),
            contentDigest: sha('content'), materializationProof: { modulesDigest: sha('modules'), outputDigest: sha('install-output'), isolationDigest: sha('isolation') }, expiresAt: '2030-01-01T00:00:00.000Z' }, checks: [],
    };
    proofs.set(attemptId, proof);
    return proof;
}
beforeEach(() => {
    proofs.clear(); vi.resetAllMocks(); seams.verify.mockImplementation(injectedQA);
    seams.policy.mockReturnValue({});
    seams.receipt.mockImplementation((_store, binding) => {
        const result = proofs.get(binding.attemptId);
        if (result?.artifactSha256 !== binding.artifactSha256) throw new Error('Missing acceptance proof');
        return result;
    });
});

test.each(['invalid-first', 'valid-first', 'valid-stale'] as const)('equal trees and different messages keep distinct verdicts and one CAS (%s)', async order => {
    const f = handbackFixture(cleanup);
    const earlier = await f.proposal(order === 'valid-stale' ? 'fix: earlier' : 'invalid message');
    let resume!: () => void;
    const ready = new Promise<void>(resolve => { resume = resolve; });
    seams.verify.mockImplementationOnce(async input => { await ready; return injectedQA(input); });
    const old = handbackProof(f.store, f.run, f.candidate, earlier.step, earlier.head, f.execute, false);
    // Observe the refusal immediately even if the later fixture is still being prepared.
    const refused = expect(old).rejects.toThrow(order === 'valid-stale' ? /superseded/ : /commit message/);
    const later = await f.proposal('fix: accepted');
    expect(later.head).not.toBe(earlier.head);
    expect(f.git(later.clone.worktree, 'rev-parse', 'HEAD^{tree}')).toBe(f.git(earlier.clone.worktree, 'rev-parse', 'HEAD^{tree}'));
    if (order === 'invalid-first') {
        resume(); await refused;
        expect(f.git(f.candidate.candidate!.worktree, 'rev-parse', 'HEAD')).toBe(f.base);
    }
    let swaps = 0;
    const execute: typeof f.execute = (program, args, options) => {
        if (args.includes('maintenance editor handback')) swaps++;
        return f.execute(program, args, options);
    };
    const record = { run: f.run, position: later.step, settlement: quiet, accept: () => { f.candidate.proposalStep = later.step; } };
    await importEditorHead(f.store, execute, f.candidate, later.head, () => {}, record);
    if (order !== 'invalid-first') { resume(); await refused; }
    await importEditorHead(f.store, execute, f.candidate, later.head, () => {}, record);
    expect(swaps).toBe(1);
    expect(f.git(f.candidate.candidate!.worktree, 'rev-parse', 'HEAD')).toBe(later.head);
    const saved = f.reopen().state.maintenance!.runs[0].publication!.candidates[0].acceptance!;
    expect(saved.attempts.map(a => [a.head, a.verdict?.outcome, a.admitted?.head]))
        .toEqual([[earlier.head, order === 'valid-stale' ? 'passed' : 'rejected', undefined], [later.head, 'passed', later.head]]);
    expect(v2CandidateRefusal(f.store, f.run, f.candidate.key, 21)).toBeUndefined();
});

test('lost save after CAS followed by withdrawal reports the actual ref and index without another mutation', async () => {
    const f = handbackFixture(cleanup), proposal = await f.proposal('fix: accepted');
    const owned = f.candidate.candidate!;
    let swapped = false;
    const interrupted: typeof f.execute = async (program, args, opts) => {
        if (swapped) throw new Error('synthetic process interruption');
        const result = await f.execute(program, args, opts);
        if (args.includes('maintenance editor handback')) swapped = true;
        return result;
    };
    await expect(importEditorHead(f.store, interrupted, f.candidate, proposal.head, () => {}, {
        run: f.run, position: 0, settlement: quiet, accept: () => { f.candidate.proposalStep = 0; },
    })).rejects.toThrow(/interruption/);
    expect(f.git(owned.worktree, 'rev-parse', 'HEAD')).toBe(proposal.head);
    seams.policy.mockImplementation(() => { throw new Error('policy withdrawn'); });
    const reopened = f.reopen(), run = reopened.state.maintenance!.runs[0], candidate = run.publication!.candidates[0];
    const operations: string[][] = [];
    const readback: typeof f.execute = (program, args, opts) => { operations.push(args); return f.execute(program, args, opts); };
    expect(await settleEditorHandbacks(reopened, run, readback, () => {})).toEqual([expect.stringMatching(/withdrawn/)]);
    const attempt = candidate.acceptance!.attempts[0];
    expect(attempt.observations?.at(-1)).toMatchObject({ ref: proposal.head, index: 'differs', worktree: 'changed' });
    expect(attempt.admitted?.head).toBe(proposal.head);
    expect(operations.flat()).not.toContain('update-ref');
    expect(operations.flat()).not.toContain('read-tree');
    expect(existsSync(proposal.clone.worktree)).toBe(true);
    expect(f.git(owned.worktree, 'rev-parse', 'HEAD')).toBe(proposal.head);
});

test('a withdrawal between verified fetch and ref dispatch holds the old branch and retains its intent', async () => {
    const f = handbackFixture(cleanup), proposal = await f.proposal('fix: accepted'), owned = f.candidate.candidate!;
    const commands: string[][] = [];
    const withdraw: typeof f.execute = async (program, args, opts) => {
        const result = await f.execute(program, args, opts);
        commands.push(args);
        if (args.includes('cat-file') && args.includes('commit') && args.includes(proposal.head) && opts?.cwd === owned.worktree)
            seams.supply.mockImplementation(() => { throw new Error('dependency policy withdrawn'); });
        return result;
    };
    await expect(importEditorHead(f.store, withdraw, f.candidate, proposal.head, () => {}, {
        run: f.run, position: 0, settlement: quiet, accept: () => { f.candidate.proposalStep = 0; },
    })).rejects.toThrow(/withdrawn/);
    expect(commands.flat()).not.toContain('maintenance editor handback');
    expect(f.candidate.acceptance!.attempts[0].holds?.at(-1)).toMatchObject({ stage: 'ref-dispatch', detail: expect.stringMatching(/withdrawn/) });
    expect(f.git(owned.worktree, 'rev-parse', 'HEAD')).toBe(f.base);
    expect(f.reopen().state.maintenance!.runs[0].publication!.candidates[0].editor?.importing).toBe(proposal.head);
    expect(existsSync(proposal.clone.worktree)).toBe(true);
});

test('an imported flag with no proof or with withdrawn authority cannot remove the clone', async () => {
    const f = handbackFixture(cleanup), proposal = await f.proposal('fix: accepted'), candidate = f.candidate;
    // Interrupt after the durable imported save but immediately before physical clone removal.
    const original = f.store.save.bind(f.store);
    vi.spyOn(f.store, 'save').mockImplementation((...args) => {
        const result = original(...args);
        if (candidate.editor?.imported) {
            const withdrawn = () => { throw new Error('withdrawn'); };
            seams.fence.mockImplementation(withdrawn); seams.policy.mockImplementation(withdrawn);
        }
        return result;
    });
    await expect(importEditorHead(f.store, f.execute, candidate, proposal.head, () => {}, {
        run: f.run, position: 0, settlement: quiet, accept: () => { candidate.proposalStep = 0; },
    })).rejects.toThrow(/withdrawn/);
    const reopened = f.reopen(), run = reopened.state.maintenance!.runs[0], saved = run.publication!.candidates[0];
    expect(saved.editor?.imported).toBe(proposal.head);
    expect(await settleEditorHandbacks(reopened, run, f.execute, () => {})).toEqual([expect.stringMatching(/withdrawn/)]);
    expect(saved.acceptance?.attempts[0].observations?.at(-1)).toMatchObject({ ref: proposal.head, index: 'matches', worktree: 'clean' });
    seams.policy.mockReset().mockReturnValue({}); seams.fence.mockReset(); proofs.clear();
    expect(await settleEditorHandbacks(reopened, run, f.execute, () => {})).toEqual([expect.stringMatching(/Missing acceptance proof/)]);
    expect(existsSync(proposal.clone.worktree)).toBe(true);
    expect(v2CandidateRefusal(reopened, run, saved.key, 21)).toMatch(/Missing acceptance proof/);
});

test('a changed-lock supply wait resumes exact deterministic QA from disk without a new editor or early CAS', async () => {
    const f = handbackFixture(cleanup), p = await f.proposal('fix: changed lock'), owned = f.candidate.candidate!;
    const proposal = f.run.steps[0].result;
    // Exercise the actual group bind/handback with empty worker-supplied diagnostics.
    const ctx = { store: f.store, run: f.run, execute: f.execute, root: f.root, at: () => 1 } as CandidateGroup['ctx'];
    const group = new CandidateGroup(ctx, 0, p.built, '');
    f.candidate.editor!.settlements = [quiet];
    await group.settleEditor();
    const bound = group.bind(proposal);
    seams.verify.mockImplementationOnce(() => { throw new ProposalVerificationHold('supply', 'exact changed lock needs supply'); });
    await expect(group.importEditor(bound)).rejects.toThrow(/needs supply/);
    expect(f.git(owned.worktree, 'rev-parse', 'HEAD')).toBe(f.base);
    const resumedStore = f.reopen(), run = resumedStore.state.maintenance!.runs[0], progress = run.publication!.candidates[0];
    run.status = 'blocked';
    const original = progress.acceptance!.attempts[0];
    expect(original.validation).toMatchObject({ phase: 'supply-wait', head: p.head, workerId: 'worker-0' });
    expect(original.admitted).toBeUndefined(); expect(progress.proposalStep).toBeUndefined();
    // Delivery of the verified supply precedes the explicit scheduler-owned reconciliation.
    expect(await settleEditorHandbacks(resumedStore, run, f.execute, () => {})).toEqual([]);
    expect(f.git(owned.worktree, 'rev-parse', 'HEAD')).toBe(p.head);
    expect(progress.proposalStep).toBe(0);
    expect(resumeVerifiedSupplyWait(resumedStore, run)).toBe(true);
    expect(run.status).toBe('queued');
    expect(resumeVerifiedSupplyWait(resumedStore, run)).toBe(false);
    const replay = new CandidateGroup({ ...ctx, store: resumedStore, run }, 0, p.built, '');
    const restored = replay.bind(run.steps[0].result);
    expect(implementationChecked(replay, run.steps[0].result, restored, f.root)).toBe(true);
    expect(run.publication!.evidence[0].checks).toEqual([]);
    expect(run.publication!.candidates[0].acceptance!.attempts).toHaveLength(1);
});
test('loss of authority at the final clock sample after content scans cannot dispatch a ref CAS', async () => {
    const f = handbackFixture(cleanup), p = await f.proposal('fix: accepted');
    let ready = false;
    const calls: string[][] = [];
    const execute: typeof f.execute = async (program, args, opts) => {
        const out = await f.execute(program, args, opts);
        calls.push(args);
        if (opts?.cwd === f.candidate.candidate!.worktree && args.includes('cat-file') && args.includes('commit')) ready = true;
        return out;
    };
    let now = 1;
    seams.supply.mockImplementation(() => { if (ready) now = 3; });
    seams.fence.mockImplementation(() => { if (now >= 2) throw new Error('expired at final sample'); });
    await expect(importEditorHead(f.store, execute, f.candidate, p.head, () => {}, {
        run: f.run, position: 0, settlement: quiet,
    })).rejects.toThrow(/expired at final sample/);
    expect(calls.flat()).not.toContain('maintenance editor handback');
    expect(f.git(f.candidate.candidate!.worktree, 'rev-parse', 'HEAD')).toBe(f.base);
});
