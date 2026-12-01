import { join } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import type { MaintenanceRun } from '../../../../src/shared';
import { cleanupFakes, fakeMaintenanceGitHub } from './support/fake-maintenance-github';
import { versionedWorkerDirectories } from '../../../../server/maintenance/publication/versioned-readback';
import { policyTemplate } from '../../../../server/workers/qualification/policy-templates';
import { passingRecord } from '../../workers/qualification/support';
import { substitute } from '../../../../server/workers/launch-qualification';
import { digest, sha } from '../../../../server/store/readback-evidence';
afterEach(cleanupFakes);

const launchRecord = (workerId: string, stage: string, policy: string, cwd: string) => ({
    workerId, stage, policy, cwd, executable: { path: '/cli', realpath: '/cli', version: '1', sha256: 'a'.repeat(64) },
    recordSha256: 'b'.repeat(64), args: ['exec'], at: '2026-11-28T00:00:00Z',
});

test("a spawned reader's retained launch must bind its worker, stage, policy and cwd", () => {
    const f = fakeMaintenanceGitHub(), run = { steps: [] };
    const assignment = { id: 'w1', stage: 'vendor-review', role: 'pm' as const, maintenancePolicy: { version: 1 as const, kind: 'reader' as const, id: 'codex-reader', cwd: f.store.project.repo } };
    const launch = launchRecord(assignment.id, assignment.stage, assignment.maintenancePolicy.id, f.store.project.repo);
    const directories = (record: unknown, spawned = true) => versionedWorkerDirectories(f.store, run, assignment, record, spawned);
    const expected = { worktree: f.store.project.repo, process: f.store.project.repo };
    expect(directories(launch)).toEqual(expected);
    expect(directories(undefined, false)).toEqual(expected);
    for (const record of [undefined, { cwd: launch.cwd }]) expect(() => directories(record)).toThrow(/missing or malformed/);
    for (const mismatch of [{ workerId: 'other' }, { stage: 'other' }, { policy: 'claude-reader' }])
        expect(() => directories({ ...launch, ...mismatch })).toThrow(/another worker, stage or policy/);
    expect(() => directories({ ...launch, cwd: '/other' })).toThrow(/another cwd/);
});

test('a checks worker is bound to its candidate and ran in its recorded scratch; substituting either fails', () => {
    const f = fakeMaintenanceGitHub();
    const run: any = { steps: [], publication: { version: 1, evidence: [], candidates: [{ index: 0, key: 'k', candidate: { worktree: '/owned/w' } }] } };
    const assignment = { id: 'qa', stage: 'package-verification', role: 'qa' as const, maintenancePolicy: { version: 1 as const, kind: 'checks' as const, id: 'codex-checks', cwd: '/owned/w', scratch: '/scratch/assignment-1' } };
    const launch = launchRecord(assignment.id, assignment.stage, assignment.maintenancePolicy.id, assignment.maintenancePolicy.scratch);
    const directories = (change: { cwd?: string; scratch?: string | null } = {}) =>
        versionedWorkerDirectories(f.store, run, { ...assignment, maintenancePolicy: { ...assignment.maintenancePolicy, ...change } }, launch, true);
    expect(directories()).toEqual({ worktree: '/owned/w', process: '/scratch/assignment-1' });
    expect(() => directories({ scratch: '/scratch/assignment-2' })).toThrow(/another cwd/);
    expect(() => directories({ cwd: '/elsewhere' })).toThrow(/outside its harness-bound cwd/);
    expect(() => directories({ scratch: null })).toThrow(/no harness-bound scratch/);
});

test('an isolated editor is bound to the clone recorded for its own candidate, and later workers never to a clone', () => {
    const f = fakeMaintenanceGitHub();
    const editor = (key: string, branch: string) => ({ root: `/c/${key}`, identity: key, worktree: `/c/${key}/repo`, gitDir: `/c/${key}/repo/.git`, branch, base: 'b'.repeat(40),
        source: { gitCommonDir: `/r/.git`, worktree: `/w/${key}` }, configSha256: '', hooksSha256: '', verified: true, at: '' });
    const run: any = { steps: [], publication: { version: 1, evidence: [], candidates: [
        { index: 0, key: 'a', candidate: { worktree: '/w/a', branch: 'codex/1-a' }, editor: editor('a', 'codex/1-a') },
        { index: 1, key: 'b', candidate: { worktree: '/w/b', branch: 'codex/2-b' }, editor: editor('b', 'codex/2-b') }] } };
    const policy = (cwd: string, branch: string, source: string) => ({ version: 1 as const, kind: 'editor' as const, isolation: 'private' as const, id: 'claude-editor-isolated', cwd,
        candidate: { worktree: cwd, branch, gitDir: `${cwd}/.git`, gitCommonDir: `${cwd}/.git` }, source: { gitCommonDir: '/r/.git', worktree: source }, scratch: '/scratch/e' });
    const directories = (maintenancePolicy: ReturnType<typeof policy>, launch?: ReturnType<typeof launchRecord>) =>
        versionedWorkerDirectories(f.store, run, { id: 'e', stage: 'proposal', role: 'developer', maintenancePolicy }, launch, !!launch);
    expect(directories(policy('/c/a/repo', 'codex/1-a', '/w/a'))).toEqual({ worktree: '/c/a/repo', process: '/c/a/repo' });
    // Candidate b's clone under candidate a's branch or source, and a real candidate as an isolated editor's cwd, are refused.
    expect(() => directories(policy('/c/b/repo', 'codex/1-a', '/w/a'))).toThrow(/outside its harness-bound cwd/);
    expect(() => directories(policy('/c/b/repo', 'codex/2-b', '/w/a'))).toThrow(/outside its harness-bound cwd/);
    expect(() => directories(policy('/w/a', 'codex/1-a', '/w/a'))).toThrow(/outside its harness-bound cwd/);
    const own = policy('/c/a/repo', 'codex/1-a', '/w/a'), other = policy('/c/b/repo', 'codex/2-b', '/w/b');
    const launch = launchRecord('e', 'proposal', own.id, own.cwd);
    expect(directories(own, launch)).toEqual({ worktree: own.cwd, process: own.cwd });
    for (const field of ['worktree', 'gitDir', 'gitCommonDir'] as const) {
        const candidate = { ...own.candidate, [field]: other.candidate[field] };
        expect(() => directories({ ...own, candidate }, launch)).toThrow(/outside its harness-bound cwd/);
    }
    expect(() => directories(other, launch)).toThrow(/another cwd/);
    // A reader or checks worker never runs in a clone.
    const reader = { version: 1 as const, kind: 'reader' as const, id: 'codex-reader', cwd: '/c/a/repo' };
    expect(() => versionedWorkerDirectories(f.store, run, { id: 'r', stage: 'proposal-review', role: 'lead', maintenancePolicy: reader }, undefined, false)).toThrow(/outside its harness-bound cwd/);
});

test('a reader accepts a legacy proposal worktree and requires harness records for versioned proposals', () => {
    const f = fakeMaintenanceGitHub();
    const cwd = join(f.store.project.repo, 'proposal-worktree');
    const proposal: MaintenanceRun['steps'][number] = {
        role: 'developer', stage: 'proposal', at: '2026-11-28T00:00:00Z',
        result: {
            outcome: 'passed', summary: '', ledger: '', receipts: [], blocker: '',
            candidates: [{ issue: 12, worktree: cwd, branch: 'codex/12-proposal', head: 'a'.repeat(40), summary: '' }],
        },
    };
    const assignment = {
        id: 'reader', stage: 'proposal-review', role: 'lead' as const,
        maintenancePolicy: { version: 1 as const, kind: 'reader' as const, id: 'codex-reader', cwd },
    };
    const directories = (step: MaintenanceRun['steps'][number]) =>
        versionedWorkerDirectories(f.store, { steps: [step] }, assignment, undefined, false);
    expect(directories(proposal)).toEqual({ worktree: cwd, process: cwd });
    expect(() => directories({ ...proposal, publicationVersion: 1 })).toThrow(/outside its harness-bound cwd/);
});

test('v2 reads a spawned QA assignment only with its original same-stage policy, route and archived invocation', () => {
    const candidate = { worktree: '/owned/w', branch: 'work', gitDir: '/owned/.git/worktrees/w', gitCommonDir: '/owned/.git' };
    const f = fakeMaintenanceGitHub(), run: MaintenanceRun = { id: 'original', requestedAt: '', startedAt: '', endedAt: '', status: 'interrupted', weekly: true,
        stage: 'package-verification', error: '', acceptancePolicy: 'd'.repeat(64), publicationVersion: 2, steps: [],
        publication: { version: 1, evidence: [], candidates: [{ index: 0, key: 'k', candidate: { ...candidate, at: '', base: 'b'.repeat(40),
            createdBy: 'maintenance', hooks: { chain: '', hooksPath: '', destinations: [] } } }] } };
    const stage = 'package-verification', id = 'original-worker', schema = '{}', schemaPath = '/private/sessions/original-worker/schema.json';
    const policy = { version: 2 as const, kind: 'checks' as const, browser: false, cwd: '/owned/w', id: 'codex-checks', scratch: '/scratch/checks', candidate,
        enrollment: { projectId: f.store.project.id, runId: run.id, policySha256: run.acceptancePolicy! } };
    const assignment = { id, stage, role: 'qa' as const, maintenancePolicy: policy };
    const archived = passingRecord(policyTemplate(policy.id), [stage]), qualification = JSON.stringify(archived);
    const route = { model: 'fixture-model', effort: 'medium' };
    const work = { id, stage, requestId: run.id, role: 'qa' as const, provider: 'codex', requestedModel: route.model, requestedEffort: route.effort };
    const args = archived.arguments.map(arg => substitute(arg, { ...route, session: id, schemaPath, cwd: policy.cwd, scratch: policy.scratch }));
    const record = { ...launchRecord(id, stage, policy.id, policy.scratch), recordSha256: sha(qualification), args, executable: archived.executable,
        v2: { policySha256: digest(policy), schemaSha256: sha(schema), build: 'a'.repeat(64), route } };
    const original = { work, schemaPath, read: (file: string) => file === 'schema.json' ? schema : qualification };
    const read = (launch: unknown = record, context = original) => versionedWorkerDirectories(f.store, run, assignment, launch, true, context);
    expect(read()).toEqual({ worktree: policy.cwd, process: policy.scratch });
    expect(() => read({ ...record, v2: undefined })).toThrow(/launch proof/);
    expect(() => read(record, { ...original, work: { ...work, requestedEffort: 'low' } })).toThrow(/launch proof/);
    expect(() => read({ ...record, stage: 'browser-verification' })).toThrow(/another worker, stage or policy/);
    expect(() => versionedWorkerDirectories(f.store, run, { ...assignment, maintenancePolicy: { ...policy, version: 1 } }, record, true, original))
        .toThrow(/policy version or enrollment/);
    expect(() => versionedWorkerDirectories(f.store, { ...run, publicationVersion: undefined }, assignment, record, true, original))
        .toThrow(/policy version or enrollment/);
});
