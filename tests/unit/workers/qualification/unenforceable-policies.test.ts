import { afterEach, expect, test } from 'vitest';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { maintenanceInvocation, templateFor } from '../../../../server/workers/maintenance-invocation';
import { checksPolicy, editorPolicy, ISOLATED_EDITOR_V2 } from '../../../../server/workers/maintenance-launch';
import { LaunchQualificationRefusal, policiesQualified } from '../../../../server/workers/launch-qualification';
import { chainQualified } from '../../../../server/workers/qualification/chain-qualification';
import { installRefusal } from '../../../../server/workers/qualification/qualification-install';
import { policyTemplate } from '../../../../server/workers/qualification/policy-templates';
import { HELD_POLICIES, UNENFORCEABLE_POLICIES, unenforceableRefusal } from '../../../../server/workers/qualification/unenforceable-policies';
import { dataRoot, fakeEnvironment, install, passingRecord } from './support';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(fn => fn()));
const roots = { officeData: '/office/data', home: '/home/joe' };
const SESSION = '0f8fad5b-d9cb-469f-a165-70867728950e';

/** A bound candidate with a linked-worktree Git directory, a fresh private scratch and a schema file. */
function candidate(root: string) {
    const common = resolve(root, 'repo', '.git'), gitDir = resolve(common, 'worktrees', '1-x');
    mkdirSync(gitDir, { recursive: true });
    const worktree = mkdtempSync(resolve(tmpdir(), 'office-candidate-')), scratch = mkdtempSync(resolve(tmpdir(), 'office-scratch-'));
    cleanup.push(() => { rmSync(worktree, { recursive: true, force: true }); rmSync(scratch, { recursive: true, force: true }); });
    const schemaPath = resolve(root, 'schema.json'); writeFileSync(schemaPath, '{"type":"object"}');
    return { binding: { worktree, branch: 'codex/1-x', gitDir, gitCommonDir: common }, scratch, schemaPath };
}

test('the production list names exactly the shared-Git Claude editor and Codex browser checks', () => {
    expect(Object.keys(UNENFORCEABLE_POLICIES).sort()).toEqual(['claude-editor', 'codex-checks-browser']);
    expect(Object.isFrozen(UNENFORCEABLE_POLICIES)).toBe(true);
    expect(unenforceableRefusal('claude-editor')).toMatch(/^unenforceable: .*owned ref/);
    expect(unenforceableRefusal('codex-checks-browser')).toMatch(/^unenforceable: .*fixture endpoint/);
    for (const policy of ['claude-reader', 'codex-reader', 'codex-checks', 'toString', '__proto__']) expect(unenforceableRefusal(policy)).toBeUndefined();
    // The private-clone editor enforces its boundary by design but is held until host qualification.
    expect(Object.keys(HELD_POLICIES)).toEqual(['claude-editor-isolated', ISOLATED_EDITOR_V2]);
    expect(Object.isFrozen(HELD_POLICIES)).toBe(true);
    expect(unenforceableRefusal('claude-editor-isolated')).toMatch(/^held: .*host qualification/);
    // A test-supplied list replaces both production lists.
    expect(unenforceableRefusal('claude-editor-isolated', {})).toBeUndefined();
    expect(unenforceableRefusal(ISOLATED_EDITOR_V2)).toMatch(/^held: .*own host qualification and activation/);
    expect(unenforceableRefusal(ISOLATED_EDITOR_V2, {})).toBeUndefined();
});

test.each([
    ['claude-editor', 'claude', 'proposal'],
    ['codex-checks-browser', 'codex', 'browser-verification'],
] as const)('%s is refused at launch even with a matching installed record, before its record is read', (policy, provider, stage) => {
    const root = dataRoot(cleanup), c = candidate(root);
    const launch = policy === 'claude-editor' ? editorPolicy(c.binding) : checksPolicy(c.binding, true);
    install(root, passingRecord(templateFor(provider, launch, roots), [stage]), policy);
    const input = { dataRoot: root, stage, provider, policy: launch, session: SESSION, schema: '{"type":"object"}', schemaPath: c.schemaPath, scratch: c.scratch, roots,
        ...(provider === 'codex' ? { route: { model: 'm', effort: 'high' } } : {}) };
    let refusal: unknown;
    try { maintenanceInvocation({ ...input, environment: fakeEnvironment() }); } catch (error) { refusal = error; }
    expect(refusal).toBeInstanceOf(LaunchQualificationRefusal);
    expect(refusal).toMatchObject({ stage, qualification: policy, mismatch: unenforceableRefusal(policy) });
    // Its recovery names the design prerequisite: requalifying alone cannot clear it.
    expect((refusal as Error).message).toMatch(/no record can admit this policy in this build; it needs a design that enforces its boundary/);
    expect((refusal as Error).message).not.toMatch(/requalify on the Office host/);
    // A record that is missing entirely gives the same refusal: the record is never consulted.
    rmSync(resolve(root, 'launch-qualification'), { recursive: true, force: true });
    expect(() => maintenanceInvocation({ ...input, environment: fakeEnvironment() })).toThrow(/unenforceable/);
    // Only a test-supplied list admits it, to exercise what a restored policy's record would bind.
    install(root, passingRecord(templateFor(provider, launch, roots), [stage]), policy);
    expect(maintenanceInvocation({ ...input, environment: fakeEnvironment({ unenforceable: {} }) }).policyId).toBe(policy);
});

test('a record that would enable either policy is never installed, and status and chain admission refuse them', () => {
    const root = dataRoot(cleanup);
    for (const [policy, stage] of [['claude-editor', 'proposal'], ['codex-checks-browser', 'browser-verification'], ['claude-editor-isolated', 'proposal']] as const) {
        const template = policyTemplate(policy, roots), record = passingRecord(template, [stage]);
        expect(installRefusal(record, template, fakeEnvironment())).toBe(unenforceableRefusal(policy));
        expect(installRefusal(record, template, fakeEnvironment({ unenforceable: {} }))).toBeUndefined();
        install(root, record, policy);
        expect(policiesQualified(root, [{ policy, stage }], fakeEnvironment())).toMatchObject({ qualification: policy, mismatch: unenforceableRefusal(policy) });
        expect(chainQualified(root, [{ policy, stage }], fakeEnvironment(), roots)).toMatchObject({ qualification: policy, mismatch: unenforceableRefusal(policy) });
    }
    const v2 = policyTemplate(ISOLATED_EDITOR_V2, roots), build = 'a'.repeat(64);
    const record = { ...passingRecord(v2, ['proposal']), build };
    const environment = { ...fakeEnvironment(), build: () => build };
    expect(installRefusal(record, v2, environment)).toBe(unenforceableRefusal(ISOLATED_EDITOR_V2));
    expect(installRefusal(record, v2, { ...environment, unenforceable: {} })).toBeUndefined();
    install(root, record, ISOLATED_EDITOR_V2);
    const needs = [{ policy: ISOLATED_EDITOR_V2, stage: 'proposal' }];
    expect(policiesQualified(root, needs, environment)).toMatchObject({ qualification: ISOLATED_EDITOR_V2, mismatch: unenforceableRefusal(ISOLATED_EDITOR_V2) });
    expect(chainQualified(root, needs, environment, roots)).toMatchObject({ qualification: ISOLATED_EDITOR_V2, mismatch: unenforceableRefusal(ISOLATED_EDITOR_V2) });
});

test('unaffected policies keep their ordinary qualification: package checks and readers launch with a matching record', () => {
    const root = dataRoot(cleanup), c = candidate(root);
    const launch = checksPolicy(c.binding, false);
    install(root, passingRecord(templateFor('codex', launch, roots), ['package-verification']), 'codex-checks');
    expect(maintenanceInvocation({ dataRoot: root, stage: 'package-verification', provider: 'codex', policy: launch, session: SESSION, schema: '{"type":"object"}', schemaPath: c.schemaPath,
        scratch: c.scratch, roots, route: { model: 'm', effort: 'high' }, environment: fakeEnvironment() }).policyId).toBe('codex-checks');
    for (const [policy, stage] of [['claude-reader', 'draft-pr'], ['codex-reader', 'vendor-review'], ['codex-checks', 'package-verification']] as const) {
        const template = policyTemplate(policy, roots);
        expect(installRefusal(passingRecord(template, [stage]), template, fakeEnvironment())).toBeUndefined();
    }
});
