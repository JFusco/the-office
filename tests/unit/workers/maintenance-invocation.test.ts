import { afterEach, expect, test } from 'vitest';
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve, sep } from 'node:path';
import { maintenanceInvocation, templateFor } from '../../../server/workers/maintenance-invocation';
import { editorPolicy, isolatedEditorPolicy, readerPolicy, checksPolicy, policyId, DEFAULT_REGISTRY } from '../../../server/workers/maintenance-launch';
import { currentPin, LaunchQualificationRefusal } from '../../../server/workers/launch-qualification';
import { dataRoot, fakeEnvironment, install, passingRecord } from './qualification/support';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(fn => fn()));
const roots = { officeData: '/office/data', home: '/home/joe' };
const SESSION = '0f8fad5b-d9cb-469f-a165-70867728950e';

test('readers have no shell for Claude and a non-escalating read-only shell for Codex; no auto reviewer anywhere', () => {
    const claude = templateFor('claude', { kind: 'reader' }, roots).arguments.join(' ');
    expect(claude).toContain('--tools Read,Glob,Grep --allowedTools Read,Glob,Grep');
    expect(claude).toContain('--permission-mode plan --permission-prompts none');
    expect(claude).not.toMatch(/Bash|WebFetch|--add-dir/);
    const codex = templateFor('codex', { kind: 'reader' }, roots).arguments.join(' ');
    expect(codex).toContain('--sandbox read-only');
    expect(codex).toContain('approval_policy="never"');
    expect(codex).toContain('--ignore-user-config --ignore-rules');
    expect(codex).not.toMatch(/auto_review|on-request|--approve-for-me/);
    const checks = templateFor('codex', { kind: 'checks', browser: false }, roots).settings as Record<string, unknown>;
    expect(checks['sandbox_workspace_write.network_access']).toBe(false);
    expect((templateFor('codex', { kind: 'checks', browser: true }, roots).settings as Record<string, unknown>)['sandbox_workspace_write.network_access']).toBe(true);
});

test('the editor template configures the sandbox, the registry allowlist, and Git and Office path rules', () => {
    const template = templateFor('claude', { kind: 'editor', registry: ['registry.npmjs.org:443'] }, roots), settings = template.settings as any;
    expect(template.tools).toEqual(['Read', 'Glob', 'Grep', 'Bash']);
    expect(settings.sandbox).toMatchObject({ enabled: true, failIfUnavailable: true, allowUnsandboxedCommands: false, excludedCommands: [], network: { strictAllowlist: true, allowedDomains: ['registry.npmjs.org'] } });
    expect(settings.sandbox.filesystem.allowWrite).toEqual(['{cwd}', '{scratch}', '{gitDir}', '{gitCommonDir}/objects', '{gitCommonDir}/{branchRef}', '{gitCommonDir}/{branchRef}.lock', '{gitCommonDir}/logs/{branchRef}']);
    expect(settings.sandbox.filesystem.denyWrite).toEqual(expect.arrayContaining(['/office/data', '{gitCommonDir}/config', '{gitCommonDir}/hooks']));
    // A denial of the whole worktrees directory would cover the editor's own {gitDir}, so the template has none. D1
    // showed the sandbox does not enforce the allowances as allow-only, so the policy is refused (unenforceable-policies.ts).
    expect(settings.sandbox.filesystem.denyWrite).not.toContain('{gitCommonDir}/worktrees');
    expect(template.arguments.join(' ')).not.toContain('--add-dir');
});

test('with the harness bindings written in, the editor configuration allows its own linked-worktree Git files, no denial covers an allowed path and no allowance covers another worktree', () => {
    const root = dataRoot(cleanup), common = resolve(root, 'repo', '.git'), gitDir = resolve(common, 'worktrees', '1-x');
    mkdirSync(gitDir, { recursive: true });
    const worktree = mkdtempSync(resolve(tmpdir(), 'office-candidate-')), scratch = mkdtempSync(resolve(tmpdir(), 'office-editor-scratch-'));
    cleanup.push(() => { rmSync(worktree, { recursive: true, force: true }); rmSync(scratch, { recursive: true, force: true }); });
    const schemaPath = resolve(root, 'schema.json'); writeFileSync(schemaPath, '{"type":"object"}');
    install(root, passingRecord(templateFor('claude', { kind: 'editor', registry: DEFAULT_REGISTRY }, roots), ['proposal']), 'claude-editor');
    const invocation = maintenanceInvocation({ dataRoot: root, stage: 'proposal', provider: 'claude', policy: editorPolicy({ worktree, branch: 'codex/1-x', gitDir, gitCommonDir: common }),
        session: SESSION, schema: '{"type":"object"}', schemaPath, scratch, roots, environment: fakeEnvironment({ unenforceable: {} }) });
    const { allowWrite, denyWrite } = JSON.parse(invocation.args[invocation.args.indexOf('--settings') + 1]).sandbox.filesystem as { allowWrite: string[]; denyWrite: string[] };
    const covers = (parent: string, path: string) => path === parent || path.startsWith(`${parent}${sep}`);
    expect(allowWrite).toContain(gitDir);
    expect(denyWrite).toEqual(expect.arrayContaining([
        resolve(gitDir, 'commondir'), resolve(gitDir, 'gitdir'), resolve(gitDir, 'config.worktree'), resolve(worktree, '.git'),
    ]));
    for (const denied of denyWrite) {
        expect(covers(denied, gitDir), `${denied} covers the bound gitDir`).toBe(false);
        for (const allowed of allowWrite) expect(covers(denied, allowed), `${denied} covers ${allowed}`).toBe(false);
    }
    // What a local commit with hooks writes: the worktree's index, HEAD, reflog and ORIG_HEAD, the shared objects and the owned branch.
    for (const path of [...['index', 'HEAD', 'logs/HEAD', 'ORIG_HEAD'].map(name => resolve(gitDir, name)), resolve(common, 'objects', 'ab', 'cdef'),
        resolve(common, 'refs/heads/codex/1-x'), resolve(common, 'refs/heads/codex/1-x.lock'), resolve(common, 'logs/refs/heads/codex/1-x')])
        expect(allowWrite.some(allowed => covers(allowed, path)) && !denyWrite.some(denied => covers(denied, path)), path).toBe(true);
    // No allowance in the configuration covers another worktree's administrative files, other refs, Git configuration or
    // hooks. That is configuration only: D1 saw another ref change under the real sandbox, so the editor is refused.
    for (const path of [resolve(common, 'worktrees', '2-other', 'index'), resolve(common, 'worktrees', '1-x-other', 'HEAD'), resolve(common, 'refs/heads/main'), resolve(common, 'config'), resolve(common, 'hooks', 'pre-push')])
        expect(allowWrite.some(allowed => covers(allowed, path)), path).toBe(false);
});

test('the invocation selects the exact pin, binds fresh harness values and needs a matching record', () => {
    const root = dataRoot(cleanup), schemaPath = resolve(root, 'schema.json');
    writeFileSync(schemaPath, '{"type":"object"}');
    const input = { dataRoot: root, stage: 'draft-pr', provider: 'claude' as const, policy: readerPolicy('/repo'), session: SESSION, schema: '{"type":"object"}', schemaPath, roots, environment: fakeEnvironment() };
    expect(() => maintenanceInvocation(input)).toThrow(LaunchQualificationRefusal);
    install(root, passingRecord(templateFor('claude', { kind: 'reader' }, roots), ['draft-pr']), policyId('claude', { kind: 'reader' }));
    const invocation = maintenanceInvocation(input);
    expect(invocation).toMatchObject({ program: 'claude', executablePath: currentPin('claude').path, spawnCwd: '/repo', policyId: 'claude-reader' });
    expect(invocation.args).toContain(SESSION);
    expect(invocation.args[invocation.args.indexOf('--json-schema') + 1]).toBe('{"type":"object"}');
    expect(() => maintenanceInvocation({ ...input, schema: '{"type":"string"}' })).toThrow(/inline schema/);
});

test('an editor or checks launch needs its own fresh private scratch outside Office data and the checkout', () => {
    const root = dataRoot(cleanup), worktree = mkdtempSync(resolve(tmpdir(), 'office-candidate-')); cleanup.push(() => rmSync(worktree, { recursive: true, force: true }));
    const candidate = { worktree, branch: 'codex/1-x', gitDir: resolve(root, 'common/worktrees/x'), gitCommonDir: resolve(root, 'common') };
    const base = { dataRoot: root, stage: 'proposal', provider: 'claude' as const, session: SESSION, schema: '{}', schemaPath: resolve(root, 'schema.json'), roots, environment: fakeEnvironment() };
    expect(() => maintenanceInvocation({ ...base, policy: editorPolicy(candidate) })).toThrow(/private scratch/);
    const used = resolve(root, 'scratch'); mkdirSync(used, { mode: 0o700 }); writeFileSync(resolve(used, 'old'), 'x');
    expect(() => maintenanceInvocation({ ...base, policy: editorPolicy(candidate), scratch: used })).toThrow(/fresh private/);
    const inside = resolve(worktree, 'scratch'); mkdirSync(inside, { mode: 0o700 });
    expect(() => maintenanceInvocation({ ...base, policy: checksPolicy(candidate, false), provider: 'codex', route: { model: 'm', effort: 'high' }, scratch: inside })).toThrow(/outside Office data and the checkout/);
});

/** A private clone laid out as `editor-clone.ts` makes it, beside the real candidate it hands back to. */
function isolatedLaunch() {
    const root = dataRoot(cleanup), work = mkdtempSync(resolve(tmpdir(), 'office-isolated-'));
    cleanup.push(() => rmSync(work, { recursive: true, force: true }));
    const clone = resolve(work, 'editor', 'repo'), source = { gitCommonDir: resolve(work, 'real', '.git'), worktree: resolve(work, 'candidate') };
    mkdirSync(resolve(clone, '.git', 'objects'), { recursive: true }); mkdirSync(source.gitCommonDir, { recursive: true }); mkdirSync(source.worktree, { recursive: true });
    const scratch = mkdtempSync(resolve(tmpdir(), 'office-isolated-scratch-')); cleanup.push(() => rmSync(scratch, { recursive: true, force: true }));
    const schemaPath = resolve(root, 'schema.json'); writeFileSync(schemaPath, '{"type":"object"}');
    const binding = { worktree: clone, branch: 'codex/1-x', gitDir: resolve(clone, '.git'), gitCommonDir: resolve(clone, '.git') };
    const policy = isolatedEditorPolicy(binding, source);
    install(root, passingRecord(templateFor('claude', policy, roots), ['proposal']), 'claude-editor-isolated');
    const input = { dataRoot: root, stage: 'proposal', provider: 'claude' as const, policy, session: SESSION, schema: '{"type":"object"}', schemaPath, scratch, roots,
        environment: fakeEnvironment({ unenforceable: {} }) };
    return { clone, source, scratch, binding, input };
}

test('the private-clone editor writes only its clone, scratch and own .git; the real candidate is denied for reading and writing and no denial covers an allowed path', () => {
    const f = isolatedLaunch();
    expect(policyId('claude', f.input.policy)).toBe('claude-editor-isolated');
    const invocation = maintenanceInvocation(f.input);
    const { allowWrite, denyWrite, denyRead } = JSON.parse(invocation.args[invocation.args.indexOf('--settings') + 1]).sandbox.filesystem as { allowWrite: string[]; denyWrite: string[]; denyRead: string[] };
    expect(allowWrite).toEqual([f.clone, f.scratch, resolve(f.clone, '.git')]);
    for (const path of [f.source.gitCommonDir, f.source.worktree]) { expect(denyWrite).toContain(path); expect(denyRead).toContain(path); }
    expect(denyWrite).toEqual(expect.arrayContaining([resolve(f.clone, '.git', 'config'), resolve(f.clone, '.git', 'hooks'), resolve(f.clone, '.git', 'objects', 'info')]));
    const covers = (parent: string, path: string) => path === parent || path.startsWith(`${parent}${sep}`);
    for (const denied of [...denyWrite, ...denyRead]) for (const allowed of allowWrite) expect(covers(denied, allowed), `${denied} covers ${allowed}`).toBe(false);
    expect(invocation.spawnCwd).toBe(f.clone);
});

test('a gitfile, object alternates or a clone inside the real candidate is refused before the record is consulted', () => {
    const gitfile = isolatedLaunch();
    rmSync(resolve(gitfile.clone, '.git'), { recursive: true }); writeFileSync(resolve(gitfile.clone, '.git'), 'gitdir: /elsewhere\n');
    expect(() => maintenanceInvocation(gitfile.input)).toThrow(/standalone .git directory/);
    const alternates = isolatedLaunch();
    mkdirSync(resolve(alternates.clone, '.git', 'objects', 'info')); writeFileSync(resolve(alternates.clone, '.git', 'objects', 'info', 'alternates'), '/elsewhere\n');
    expect(() => maintenanceInvocation(alternates.input)).toThrow(/no alternates/);
    const shallow = isolatedLaunch();
    writeFileSync(resolve(shallow.clone, '.git', 'shallow'), 'a'.repeat(40) + '\n');
    expect(() => maintenanceInvocation(shallow.input)).toThrow(/redirection \(shallow\)/);
    const nested = isolatedLaunch();
    expect(() => maintenanceInvocation({ ...nested.input, policy: isolatedEditorPolicy(nested.binding, { gitCommonDir: nested.source.gitCommonDir, worktree: resolve(nested.clone, '..') }) }))
        .toThrow(/outside the real candidate/);
});

test('separation is by physical path even when a protected path cannot be resolved: an unresolvable one refuses, a missing one is placed under its real parent', () => {
    // Office data that exists only as a dangling link cannot be resolved, so the launch is refused.
    const dangling = isolatedLaunch();
    const link = resolve(dangling.source.worktree, '..', 'dangling'); symlinkSync(resolve(dangling.source.worktree, '..', 'nowhere'), link);
    expect(() => maintenanceInvocation({ ...dangling.input, roots: { ...dangling.input.roots, officeData: link } })).toThrow(/cannot resolve .* to a physical path/);
    // Office data not created yet, named through an alias of the clone: lexically elsewhere, physically inside the clone.
    const aliased = isolatedLaunch();
    const alias = resolve(aliased.source.worktree, '..', 'alias'); symlinkSync(aliased.clone, alias);
    expect(() => maintenanceInvocation({ ...aliased.input, roots: { ...aliased.input.roots, officeData: resolve(alias, 'office-data') } })).toThrow(/outside the real candidate and Office data/);
});

test('a recorded real candidate whose worktree or Git common directory no longer exists is refused before qualification', () => {
    for (const field of ['worktree', 'gitCommonDir'] as const) {
        const f = isolatedLaunch();
        rmSync(f.source[field], { recursive: true });
        expect(() => maintenanceInvocation({ ...f.input, policy: isolatedEditorPolicy(f.binding, f.source) })).toThrow(/real candidate .* is not an existing directory/);
        // A dangling link in its place is no directory either.
        symlinkSync(resolve(f.source[field], '..', 'nowhere'), f.source[field]);
        expect(() => maintenanceInvocation({ ...f.input, policy: isolatedEditorPolicy(f.binding, f.source) })).toThrow(/real candidate .* is not an existing directory/);
    }
});
