import type { ActionInputs } from './action-inputs';
import { mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import { pinnedPnpm, pnpmVersion } from './pinned-pnpm';
import { dirname, resolve } from 'node:path';
import { gitReads, offlineGit } from './offline-git';
import { proposalRuntime } from './proposal-runtime';
import { writeProposal, type Proposal } from './supplemental-files';
import { isDeepStrictEqual } from 'node:util';
import { readArtifact } from '../../../store/readback-evidence';
import { withPairedWork } from './qa-process';
import { qaCommand } from './qa-command';
import { saveQACommand } from './qa-diagnostics';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { TicketJob } from '../../../../src/shared';
import type { Candidate } from './candidate';
import type { Selection } from './paired-selection';
import { testInputs } from './paired-receipt';
import { prepareReporter, testCommand } from './paired-reporter';
import { observedCases } from './case-results';

/** Only the dependency installer may use the network. Tests get a private HOME, no inherited environment and no outside writes. */
export function testSandbox(directory: string, tools: string[], install: boolean, protectedPaths: string[] = []) {
    const read = ['/System', '/usr', '/bin', '/Library/Apple', '/private/etc/ssl', '/private/var/db/timezone', ...tools, directory];
    const literal = (path: string) => '(literal ' + JSON.stringify(path) + ')';
    const parents = new Set<string>();
    for (const path of protectedPaths)
        for (let dir = dirname(path); dir === directory || dir.startsWith(directory + '/'); dir = dirname(dir)) parents.add(dir);
    return ['(version 1)', '(deny default)', '(allow signal (target self))', '(allow file-map-executable)', '(allow process-fork process-exec sysctl-read mach-lookup file-read-metadata)',
        '(allow file-read* ' + read.map(path => '(subpath ' + JSON.stringify(path) + ')').join(' ') + ')',
        '(allow file-read* file-write* (literal "/dev/null") (subpath ' + JSON.stringify(directory) + '))',
        '(allow file-read* (literal "/") (literal "/dev/urandom") (literal "/dev/random"))',
        install ? '(allow network-outbound)(allow file-read* file-write* (subpath "/private/tmp/pnpm-store-operation-locks-' + process.getuid!() + '"))' : '',
        ...protectedPaths.map(path => '(deny file-write* ' + literal(path) + ')'),
        // Prevent replacement via an ancestor while still allowing writes to unrelated entries.
        ...[...parents].map(path => '(deny file-write-create file-write-unlink ' + literal(path) + ')'),
    ].join('\n');
}

/** Each command and receipt belongs to the harness. Models select test files and judge coverage only. */
export async function pairedTests(delivery: Pick<GitHubDelivery, 'execute' | 'store' | 'engine'>,
    job: Pick<TicketJob, 'id' | 'key'>, scratch: string, root: string, input: Candidate, selection: Selection,
    guard: () => void, proposal?: Proposal, remember?: (name: string, bytes: string) => void, actions?: ActionInputs) {
    const { cases, runner, files } = selection;
    const node = realpathSync(process.execPath), inputs = proposal?.inputs ?? testInputs(resolve(scratch, 'before'), files);
    const checkInputs = (cwd: string) => {
        if (!isDeepStrictEqual(inputs, testInputs(cwd, inputs.map(i => i.file)))) throw Error('Regression inputs changed between revisions or during execution');
    };
    if (!proposal) checkInputs(resolve(scratch, 'after'));
    for (const [side, sha] of [['before', input.base], ['after', input.after]] as const) {
        const cwd = resolve(scratch, side), home = resolve(cwd, '.test-home');
        const install = ['install', '--frozen-lockfile', '--ignore-scripts', '--ignore-pnpmfile'];
        const check = { ...input, cases, side, executable: node, packageManager: '' };
        let pnpm = '';
        guard();
        try {
            const manifest = readArtifact({ dataRoot: cwd }, resolve(cwd, 'package.json'));
            const pin = JSON.parse(manifest.bytes.toString()).packageManager;
            pnpmVersion(pin);
            check.packageManager = pin;
            pnpm = pinnedPnpm(pin);
        } catch {
            return saveQACommand(root, { ...check, command: ['pnpm', ...install], step: 'install', outcome: 'unavailable',
                exit: null, signal: null, group: null, terminated: true, stdout: '',
                stderr: check.packageManager ? 'Pinned pnpm executable unavailable' : 'A pinned pnpm version is required for paired tests' }, remember);
        }
        const tools = [dirname(node), dirname(dirname(dirname(pnpm)))];
        mkdirSync(home);
        const replaceEnv = { HOME: home, TMPDIR: home, PATH: dirname(node) + ':/usr/bin:/bin', CI: 'true', HUSKY: '0' };
        await withPairedWork(delivery, job, side, 'install', control =>
            qaCommand(delivery.execute, control, root, { ...check, command: [pnpm, ...install], step: 'install' },
                { profile: testSandbox(cwd, tools, true), cwd, replaceEnv }, undefined, remember));
        guard();
        if (proposal) writeProposal(cwd, proposal);
        checkInputs(cwd);
        const report = prepareReporter(cwd, selection);
        let test;
        try { test = proposalRuntime(proposal?.body.node); }
        catch {
            return saveQACommand(root, { ...check, command: testCommand(selection), step: 'test', outcome: 'unavailable',
                exit: null, signal: null, group: null, terminated: true, stdout: '', stderr: 'Pinned test runtime unavailable' }, remember);
        }
        const action = proposal && actions?.[side];
        const verifyAction = () => {
            if (action && action.evidence.inputs.some(({ path, sha256 }) =>
                readArtifact({ dataRoot: action.directory }, resolve(action.directory, path)).file.sha256 !== sha256))
                throw Error('Action inputs changed during paired QA');
        };
        verifyAction();
        const testEnv = proposal ? { ...replaceEnv, ...(action && { OFFICE_QA_ACTION: action.directory }), ...offlineGit(dirname(test.executable) + ':/usr/bin:/bin') } : replaceEnv;
        const reads = proposal ? [...tools, ...gitReads, test.executable, ...(action ? [action.directory] : [])] : tools;
        const profile = testSandbox(cwd, reads, false, [...inputs.map(({ file }) => resolve(cwd, file)), ...report.protectedPaths]);
        await withPairedWork(delivery, job, side, 'test', async control => {
            const { output, observed } = await qaCommand(delivery.execute, control, root,
                { ...check, ...test, command: testCommand(selection, cwd), step: 'test' },
                { profile, cwd, replaceEnv: testEnv }, { onOutput: report.onOutput, readCases: () => observedCases(cwd, selection, report.read()) }, remember);
            checkInputs(cwd);
            verifyAction();
            const command = testCommand(selection);
            const receipt = JSON.stringify({ version: 2, candidate: input.candidate, head: input.head, side, sha, inputs, runner, cases, command, observed, exit: 0, output,
                ...(action && { action: action.evidence }), ...(proposal && { runtime: test.runtime, packageManager: check.packageManager }) });
            const name = side + '.json';
            writeFileSync(resolve(root, name), receipt, { flag: 'wx', mode: 0o600 });
            remember?.(name, receipt);
        });
    }
}
