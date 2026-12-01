import { execFileSync } from 'node:child_process';
import { chmodSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { expect, test } from 'vitest';
import type { Store } from '../../../../server/store/store';
import type { SupplyEvidence } from '../../../../server/maintenance/dependencies/proposal-supply';
import { DependencySupplyWait } from '../../../../server/maintenance/dependencies/dependency-policy';
import type { GitRunner } from '../../../../server/maintenance/verification/git';
import { digest } from '../../../../server/maintenance/verification/policy';
import { verificationPaths } from '../../../../server/maintenance/verification/receipt';
import { readBoundVerification, readBoundVerificationReceipt, verifyMaintenanceProposal } from '../../../../server/maintenance/verification/verify-proposal';

function fixture(options: { invalidMessage?: boolean; fix?: boolean; stageFix?: boolean; supplyMiss?: boolean; changeBaseline?: boolean; invalidOutput?: boolean; cmsLink?: boolean; changedLink?: boolean } = {}) {
    const root = mkdtempSync(resolve(realpathSync(tmpdir()), 'bound-maintenance-'));
    const storage = resolve(root, 'office-data'), project = resolve(root, 'project'), editor = resolve(root, 'editor'), tools = resolve(root, 'tools');
    for (const path of [storage, project, editor, tools]) mkdirSync(path, { mode: 0o700 });
    const gitTool = realpathSync('/usr/bin/git');
    const env = { PATH: '/usr/bin:/bin', HOME: tools, GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null',
        GIT_OPTIONAL_LOCKS: '0', GIT_TERMINAL_PROMPT: '0', GIT_ALLOW_PROTOCOL: 'file', LC_ALL: 'C' };
    const git = (cwd: string, ...args: string[]) => execFileSync(gitTool, ['-c', 'core.hooksPath=/dev/null', ...args], { cwd, env });
    const gitRead = (cwd: string, ...args: string[]) => git(cwd, ...args).toString('utf8').trim();
    const gitRunner: GitRunner = async (_policy, scope, args) => git(scope.cwd, ...args);
    git(editor, 'init', '--quiet', '--template=', '-b', 'fixture-only');
    git(editor, 'config', 'user.name', 'Inert Fixture');
    git(editor, 'config', 'user.email', 'fixture@example.invalid');
    const content = (path: string, value: string) => writeFileSync(resolve(editor, path), value);
    const initialRules = 'pinned local rules\n';
    content('lint.config', initialRules);
    content('source.txt', 'before\n');
    content('pnpm-lock.yaml', 'before-lock\n');
    const linkPath = '.claude/skills/graphify', linkTarget = '../../.agents/skills/graphify';
    if (options.cmsLink) {
        mkdirSync(resolve(editor, '.claude/skills'), { recursive: true });
        mkdirSync(resolve(editor, '.agents/skills/graphify'), { recursive: true });
        content('.agents/skills/graphify/SKILL.md', 'inert skill\n');
        symlinkSync(linkTarget, resolve(editor, linkPath));
    }
    git(editor, 'add', '.');
    git(editor, 'commit', '--quiet', '-m', 'test(fixtures): base');
    const base = gitRead(editor, 'rev-parse', 'HEAD');
    content('source.txt', 'after\n');
    content('pnpm-lock.yaml', 'after-lock\n');
    if (options.changeBaseline) content('lint.config', 'candidate changes verified rules\n');
    if (options.changedLink) {
        rmSync(resolve(editor, linkPath));
        symlinkSync('../../.agents/skills', resolve(editor, linkPath));
    }
    git(editor, 'add', '.');
    git(editor, 'commit', '--quiet', '-m', options.invalidMessage ? 'bad subject' : 'test(fixtures): accepted subject');
    const head = gitRead(editor, 'rev-parse', 'HEAD');
    const tree = gitRead(editor, 'rev-parse', 'HEAD^{tree}');
    const rule = resolve(tools, 'sealed-config');
    const program = resolve(tools, 'inert-runner');
    const sandbox = resolve(tools, 'inert-sandbox');
    for (const path of [rule, program, sandbox]) { writeFileSync(path, 'inert test input\n'); chmodSync(path, 0o700); }
    const pin = (path: string) => ({ path, sha256: digest(readFileSync(path)) });
    const step = (id: string, args: string[]) => ({ id, program, args: [id, ...args], timeoutMs: 1000 });
    const policy = { version: 1, base, git: pin(gitTool), sandbox: pin(sandbox), executables: [pin(program)], trustedFiles: [pin(rule)],
        readRoots: [dirname(gitTool), tools], baselineFiles: [{ path: 'lint.config', sha256: digest(initialRules) }],
        baselineSymlinks: options.cmsLink ? [{ path: linkPath, target: linkTarget, object: '539e27a56c92fe99acc9268046f10fce6d56a0e1' }] : [],
        lintStaged: step('lint-staged', ['--config', rule]),
        commitMessage: { ...step('message', ['--config', rule, '--edit', '{message}']), rejection: { exitCode: 1, diagnostic: 'inert message refused' } },
        checks: [{ ...step('baseline', ['{project}']), writablePaths: [options.invalidOutput ? 'lint.config' : 'dist'] }] };
    const manifest = Buffer.from(JSON.stringify(policy));
    const policyDigest = digest(manifest);
    const policyRoot = resolve(storage, 'maintenance-v2/verification');
    mkdirSync(policyRoot, { recursive: true, mode: 0o700 });
    writeFileSync(resolve(policyRoot, `${policyDigest}.json`), manifest, { mode: 0o600 });
    const store = { dataRoot: storage, project: { repo: project } } as Store;
    const input = { store, run: { id: 'inert-run' }, attemptId: 'inert-attempt', branch: 'fixture-only',
        editorGitDir: resolve(editor, '.git'), base, head, policyDigest };
    const evidence: SupplyEvidence = { acceptancePolicyDigest: policyDigest, policyDigest: '1'.repeat(64),
        inputsDigest: '2'.repeat(64), bundleDigest: '3'.repeat(64), indexDigest: '4'.repeat(64), metadataDigest: '5'.repeat(64),
        contentDigest: '6'.repeat(64), expiresAt: '2099-01-01T00:00:00.000Z', materializationPolicyDigest: '7'.repeat(64),
        materializationProof: { modulesDigest: '8'.repeat(64), outputDigest: '9'.repeat(64), isolationDigest: 'a'.repeat(64) } };
    const calls: string[] = [];
    let miss = options.supplyMiss;
    const verify = () => verifyMaintenanceProposal(input, {
        git: gitRunner,
        supply: async (_store, supplied, accepted) => {
            calls.push('supply');
            expect(supplied).toMatchObject({ base, head, tree });
            expect(accepted).toBe(policyDigest);
            expect(readFileSync(resolve(supplied.projectRoot, 'pnpm-lock.yaml'), 'utf8')).toBe('after-lock\n');
            expect(gitRead(supplied.projectRoot, 'rev-parse', 'HEAD')).toBe(head);
            if (miss) { miss = false; throw new DependencySupplyWait('miss', 'inert bundle missing'); }
            mkdirSync(resolve(supplied.projectRoot, 'node_modules'));
            return evidence;
        },
        execute: async (_program, args, command) => {
            const id = args[3], cwd = command!.cwd!;
            calls.push(id);
            if (id === 'message') {
                const message = readFileSync(args.at(-1)!, 'utf8');
                expect(message).toBe(options.invalidMessage ? 'bad subject\n' : 'test(fixtures): accepted subject\n');
                if (options.invalidMessage) {
                    command?.onOutput?.('stdout', 'inert message refused');
                    command?.onLifecycle?.({ version: 1, processGroup: 2, providerTerminalObserved: false, outcome: 'failed',
                        probeCount: 1, omittedEvents: 0, snapshots: [], events: [{ at: '2026-01-01T00:00:00.000Z', phase: 'close', code: 1, signal: null }] });
                    throw new Error('inert validator returned a nonzero exit');
                }
            }
            const writes = /\(allow file-write\* (.*?) \(literal "\/dev\/null"\)\)/u.exec(args[1])?.[1] || '';
            expect(writes).not.toContain(`(subpath ${JSON.stringify(cwd)})`);
            expect(writes).not.toContain(`${cwd}/lint.config`);
            if (id === 'lint-staged') {
                expect(writes).toContain(`(subpath ${JSON.stringify(resolve(cwd, '.git'))})`);
                expect(writes).toContain(`(literal ${JSON.stringify(resolve(cwd, 'source.txt'))})`);
                expect(writes).toContain(`(literal ${JSON.stringify(resolve(cwd, 'pnpm-lock.yaml'))})`);
                expect(gitRead(cwd, 'rev-parse', 'HEAD')).toBe(base);
                expect(gitRead(cwd, 'diff', '--cached', '--name-only').split('\n')).toEqual(['pnpm-lock.yaml', 'source.txt']);
                if (options.fix || options.stageFix) writeFileSync(resolve(cwd, 'source.txt'), 'fix required\n');
                if (options.stageFix) git(cwd, 'add', 'source.txt');
            }
            if (id === 'baseline') {
                expect(writes).toContain(`(subpath ${JSON.stringify(resolve(cwd, 'dist'))})`);
                expect(writes).not.toContain(`${cwd}/.git`);
                expect(writes).not.toContain(`${cwd}/source.txt`);
                expect(gitRead(cwd, 'rev-parse', 'HEAD')).toBe(head);
            }
            return `${id}: independently completed`;
        },
    });
    return { input, evidence, tree, calls, verify, gitRunner, gitRead, editor, clean: () => rmSync(root, { recursive: true, force: true }) };
}

test('seals actual commit, tree, message, staged delta and exact supply; replays a completed receipt without running checks again', async () => {
    const f = fixture();
    try {
        const receipt = await f.verify();
        expect(receipt).toMatchObject({ attemptId: f.input.attemptId, base: f.input.base, head: f.input.head, tree: f.tree,
            policyDigest: f.input.policyDigest, runId: f.input.run.id, supply: f.evidence,
            messageSha256: digest('test(fixtures): accepted subject\n'), outcome: 'passed' });
        expect(f.calls).toEqual(['supply', 'message', 'lint-staged', 'baseline']);
        await expect(f.verify()).resolves.toEqual(receipt);
        expect(f.calls).toHaveLength(4);
        const expected = { ...f.input, artifactSha256: receipt.artifactSha256, runId: f.input.run.id };
        await expect(readBoundVerification(f.input.store, expected, f.gitRunner)).resolves.toEqual(receipt);
        expect(() => readBoundVerificationReceipt(f.input.store, { ...expected, runId: 'other-run' })).toThrow(/another attempt|different attempt/);
        const layout = verificationPaths(f.input.store, expected);
        writeFileSync(resolve(layout.checks, 'baseline.json'), 'tampered evidence');
        expect(() => readBoundVerificationReceipt(f.input.store, expected)).toThrow(/evidence changed/);
        expect(readdirSync(resolve(f.input.store.dataRoot, 'maintenance-v2')).filter(name => name.startsWith('verification-work-'))).toEqual([]);
        expect(f.gitRead(f.editor, 'rev-parse', 'HEAD')).toBe(f.input.head);
    } finally { f.clean(); }
});

test('failed ordinary validation and required staged fixes refuse, while a missing bundle holds and resumes on the exact quarantine', async () => {
    for (const [options, message] of [[{ invalidMessage: true }, /check rejected/], [{ fix: true }, /changed proposed file/],
        [{ stageFix: true }, /changed the proposed index/]] as const) {
        const f = fixture(options);
        try {
            await expect(f.verify()).rejects.toMatchObject({ name: 'ProposalVerificationRejected', message: expect.stringMatching(message) });
            await expect(f.verify()).rejects.toMatchObject({ name: 'ProposalVerificationRejected', message: expect.stringMatching(message) });
            expect(f.calls.filter(call => call === 'supply')).toHaveLength(1);
        } finally { f.clean(); }
    }
    const f = fixture({ supplyMiss: true });
    try {
        await expect(f.verify()).rejects.toMatchObject({ name: 'ProposalVerificationHold', code: 'supply' });
        expect(f.calls).toEqual(['supply']);
        await expect(f.verify()).resolves.toMatchObject({ head: f.input.head, outcome: 'passed', supply: f.evidence });
        expect(f.calls).toEqual(['supply', 'supply', 'message', 'lint-staged', 'baseline']);
    } finally { f.clean(); }
});

test('an incomplete quarantine is held, and candidate edits cannot silently redefine the approved baseline', async () => {
    const f = fixture({ changeBaseline: true });
    try {
        await expect(f.verify()).rejects.toMatchObject({ name: 'ProposalVerificationHold', code: 'reconcile' });
        await expect(f.verify()).rejects.toMatchObject({ name: 'ProposalVerificationHold', code: 'reconcile', message: expect.stringMatching(/incomplete/) });
        expect(f.calls).toEqual([]);
    } finally { f.clean(); }
});


test('declared private output roots cannot overlap pinned baseline controls', async () => {
    const f = fixture({ invalidOutput: true });
    try {
        await expect(f.verify()).rejects.toThrow(/trusted check graph/);
        expect(f.calls).toEqual([]);
    } finally { f.clean(); }
});


test('the exact unchanged CMS symlink can pass verification but a new target never reaches supply or checks', async () => {
    const unchanged = fixture({ cmsLink: true });
    try {
        const receipt = await unchanged.verify();
        await expect(readBoundVerification(unchanged.input.store, { ...unchanged.input, artifactSha256: receipt.artifactSha256 }, unchanged.gitRunner)).resolves.toEqual(receipt);
        expect(unchanged.calls).toEqual(['supply', 'message', 'lint-staged', 'baseline']);
    } finally { unchanged.clean(); }
    const changed = fixture({ cmsLink: true, changedLink: true });
    try {
        await expect(changed.verify()).rejects.toMatchObject({ name: 'ProposalVerificationHold', code: 'reconcile' });
        expect(changed.calls).toEqual([]);
    } finally { changed.clean(); }
});
