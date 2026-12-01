import { lstatSync, mkdirSync, mkdtempSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { runVerificationCommand, verificationProfile } from '../../../../server/maintenance/verification/confinement';
import { gitDigest, parseProposalCommit } from '../../../../server/maintenance/verification/git';
import { type MaintenanceVerificationPolicy } from '../../../../server/maintenance/verification/policy';
import { parseProposalTree, proposalDelta, verifyBaselineLinks, verifyProposalFiles } from '../../../../server/maintenance/verification/proposal-tree';

const base = '1'.repeat(40), tree = '2'.repeat(40);
const newCommit = (parents: string[], message: Buffer) => Buffer.concat([
    Buffer.from(`tree ${tree}\n${parents.map(parent => `parent ${parent}\n`).join('')}author Inert <inert@example.invalid> 0 +0000\ncommitter Inert <inert@example.invalid> 0 +0000\n\n`),
    message,
]);

test('byte-preserving object read binds one direct parent, the actual message and immutable object ID', () => {
    const good = newCommit([base], Buffer.from('test(qa): vérifier\n\n'));
    const differentMessage = newCommit([base], Buffer.from('different\n'));
    const id = gitDigest('commit', good);
    expect(parseProposalCommit(good, base, id)).toMatchObject({ base, head: id, tree, message: Buffer.from('test(qa): vérifier\n\n') });
    expect(() => parseProposalCommit(differentMessage, base, id)).toThrow(/object ID/);
    for (const parents of [[], ['3'.repeat(40)], [base, '4'.repeat(40)]]) {
        const unsupported = newCommit(parents, Buffer.from('inert\n'));
        expect(() => parseProposalCommit(unsupported, base, gitDigest('commit', unsupported))).toThrow(/one direct child/);
    }
    const nonText = newCommit([base], Buffer.from([0xff, 0x0a]));
    expect(() => parseProposalCommit(nonText, base, gitDigest('commit', nonText))).toThrow();
});

test('the tree comparison uses raw bytes and refuses unsupported entries, symlinks and stale content', () => {
    const root = mkdtempSync(resolve(realpathSync(tmpdir()), 'verification-tree-'));
    try {
        const old = Buffer.from('old\n'), actual = Buffer.from('new\n');
        const entry = (path: string, bytes: Buffer) => `100644 blob ${gitDigest('blob', bytes)}\t${path}\0`;
        const before = parseProposalTree(Buffer.from(entry('a.txt', old) + entry('removed.txt', old)));
        const after = parseProposalTree(Buffer.from(entry('a.txt', actual)));
        expect(proposalDelta(before, after)).toEqual(['a.txt', 'removed.txt']);
        const file = resolve(root, 'a.txt');
        writeFileSync(file, actual);
        expect(() => verifyProposalFiles(root, after)).not.toThrow();
        writeFileSync(file, 'new\r\n');
        expect(() => verifyProposalFiles(root, after)).toThrow(/changed proposed file/);
        expect(() => parseProposalTree(Buffer.from(`120000 blob ${tree}\ta.txt\0`))).toThrow(/unsupported/);
        expect(() => parseProposalTree(Buffer.from(entry('../a.txt', actual)))).toThrow(/unsupported/);
        rmSync(file);
        writeFileSync(resolve(root, 'target'), actual);
        symlinkSync(resolve(root, 'target'), file);
        expect(() => verifyProposalFiles(root, after)).toThrow(/changed proposed file/);
        expect(lstatSync(file).isSymbolicLink()).toBe(true);
    } finally { rmSync(root, { recursive: true, force: true }); }
});

const pin = (path: string) => ({ path, sha256: 'a'.repeat(64) });
const validation = { id: 'lint', program: '/tool/bin/validator', args: [], timeoutMs: 1000 };
const policy: MaintenanceVerificationPolicy = { version: 1, base: 'a'.repeat(40), baselineFiles: [], dependencyExecutables: [],
    lintStaged: validation, commitMessage: { ...validation, id: 'message' }, checks: [], git: pin('/tool/bin/git'), sandbox: pin('/tool/sandbox'),
    executables: [pin('/tool/bin/validator')], trustedFiles: [pin('/sealed/config.cjs')], readRoots: ['/runtime']
};

test('QA uses default-deny network and filesystem rules, separate empty config paths and no ambient environment', async () => {
    const paths = { project: '/private/proposal', scratch: '/private/scratch', home: '/private/home',
        message: '/control/bound-message', npmUserConfig: '/control/npm-user', npmGlobalConfig: '/control/npm-global' };
    const profile = verificationProfile(policy, [], [paths.project, paths.scratch, paths.home], [paths.message]);
    expect(profile).toContain('(deny default)');
    expect(profile).toContain('(deny network*)');
    expect(profile).not.toContain('(allow default)');
    expect(profile).not.toContain('mach-lookup');
    expect(profile).toContain('(literal "/control/bound-message")');
    expect(profile).not.toContain('(subpath "/control/bound-message")');
    expect(profile).not.toContain('(subpath "/private")');
    const step = { id: 'message', program: '/tool/bin/validator', args: ['--edit', '{message}'], timeoutMs: 1000 };
    await expect(runVerificationCommand(async (program, args, options) => {
        expect(program).toBe(step.program);
        expect(args.slice(2)).toEqual([step.program, '--edit', paths.message]);
        const writes = /\(allow file-write\* (.*?) \(literal "\/dev\/null"\)\)/u.exec(args[1]);
        expect(writes?.[1]).toContain('(subpath "/private/scratch")');
        expect(writes?.[1]).not.toContain('/private/proposal');
        expect(options).toMatchObject({ executablePath: '/tool/sandbox', cwd: paths.project, replaceEnv: {
            HOME: paths.home, GIT_ALLOW_PROTOCOL: '', npm_config_offline: 'true', npm_config_userconfig: paths.npmUserConfig,
            npm_config_globalconfig: paths.npmGlobalConfig,
        } });
        expect(options?.replaceEnv).not.toHaveProperty('CODEX_HOME');
        expect(options?.replaceEnv).not.toHaveProperty('SSH_AUTH_SOCK');
        options?.onOutput?.('stderr', 'inert diagnostic');
        return 'inert check output';
    }, policy, step, paths)).resolves.toEqual({ stdout: 'inert check output', stderr: 'inert diagnostic' });
});


test('the reviewed CMS link pins Git and physical bytes without following the target', async () => {
    const root = mkdtempSync(resolve(realpathSync(tmpdir()), 'verification-baseline-link-'));
    try {
        const path = '.claude/skills/graphify';
        const target = '../../.agents/skills/graphify';
        const object = gitDigest('blob', Buffer.from(target));
        expect(object).toBe('539e27a56c92fe99acc9268046f10fce6d56a0e1');
        const pin = { path, object, target };
        const entry = `120000 blob ${object}\t${path}\0`;
        const member = `100644 blob ${gitDigest('blob', Buffer.from('fixture'))}\t.agents/skills/graphify/SKILL.md\0`;
        const baseline = parseProposalTree(Buffer.from(entry + member), [pin]);
        expect(proposalDelta(baseline, baseline)).toEqual([]);
        await expect(verifyBaselineLinks(baseline, baseline, [pin], async sha => {
            expect(sha).toBe(object);
            return Buffer.from(target);
        })).resolves.toBeUndefined();
        mkdirSync(resolve(root, '.claude/skills'), { recursive: true });
        const file = resolve(root, path);
        symlinkSync(target, file);
        // Deliberately leave this isolated link target absent. Reading the link bytes needs no resolution.
        expect(() => verifyProposalFiles(root, [baseline[0]])).not.toThrow();
        rmSync(file);
        symlinkSync('../../other-internal', file);
        expect(() => verifyProposalFiles(root, [baseline[0]])).toThrow(/changed a proposed symlink/);
        expect(() => parseProposalTree(Buffer.from(entry + member), [{ ...pin, target: '../../../../outside' }])).toThrow(/unsupported tracked symlink/);
        expect(() => parseProposalTree(Buffer.from(entry + member), [{ ...pin, target: '../../opaque/../.agents/skills/graphify' }])).toThrow(/unsupported tracked symlink/);
        expect(() => parseProposalTree(Buffer.from(entry.replace(object, tree) + member), [pin])).toThrow(/unsupported tracked symlink/);
        await expect(verifyBaselineLinks(baseline, baseline.slice(1), [pin], async () => Buffer.from(target))).rejects.toThrow(/changed/);
        await expect(verifyBaselineLinks(baseline, baseline, [pin], async () => Buffer.from('different'))).rejects.toThrow(/differs/);
    } finally { rmSync(root, { recursive: true, force: true }); }
});

test('private packed-consumer scratch is writable and exact pinned tools remain the only executable inputs', async () => {
    const paths = { project: '/private/proposal', scratch: '/private/scratch', home: '/private/home',
        message: '/control/bound-message', npmUserConfig: '/control/npm-user', npmGlobalConfig: '/control/npm-global' };
    const compiler = '/private/proposal/node_modules/.pnpm/compiler/bin/tsc';
    const consumable = '/private/scratch/cms-field-vocabulary-packed-inert/consumer/generic/node_modules/.bin/cms-field-vocabulary';
    const step = { id: 'packed-consumer', program: '/tool/bin/validator', args: ['{project}'], timeoutMs: 1000 };
    await expect(runVerificationCommand(async (_program, args, options) => {
        const profile = args[1];
        const exec = /\(allow process-exec (.*?)\)\(allow file-read-metadata/u.exec(profile)?.[1];
        expect(exec).toContain(`(literal ${JSON.stringify(compiler)})`);
        expect(exec).not.toContain('/private/scratch');
        expect(profile).not.toContain(consumable);
        expect(profile).toContain('(allow file-write* (subpath "/private/scratch")');
        expect(options?.replaceEnv).toMatchObject({ TMPDIR: paths.scratch, npm_config_offline: 'true' });
        // The ordinary transient CLI is unqualified. An unavailable stage must not turn into positive credit.
        throw new Error('inert generated-CLI execution is unavailable');
    }, policy, step, paths, [compiler])).rejects.toThrow(/unavailable/);
});
