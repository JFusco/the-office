import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { lstatSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { CLONE_REDIRECTS } from '../../workers/maintenance-launch';
import { verificationEnvironment, verificationProfile } from './confinement';
import { ProposalVerificationRejected } from './disposition';
import { digest, objectId, plainPath, type MaintenanceVerificationPolicy } from './policy';

export interface ProposalObject { base: string; head: string; tree: string; messageSha256: string }
export interface GitScope { cwd: string; reads: string[]; writes: string[]; home: string; scratch: string; fileTransport?: boolean }
export type GitRunner = (policy: MaintenanceVerificationPolicy, scope: GitScope, args: string[]) => Promise<Buffer>;
const MAX_GIT_OUTPUT = 16 * 1024 * 1024;
const FIXED_GIT_OPTIONS = ['-c', 'core.hooksPath=/dev/null', '-c', 'core.autocrlf=false', '-c', 'core.filemode=true',
    '-c', 'gc.auto=0', '-c', 'maintenance.auto=false', '-c', 'core.fsmonitor=false'];

/** Keep object and NUL-delimited path bytes intact. Even source-repository transport uses the same no-network profile. */
export const runVerificationGit: GitRunner = (policy, scope, args) => new Promise((done, fail) => {
    const profile = verificationProfile(policy, [...scope.reads, scope.cwd], [scope.home, scope.scratch, ...scope.writes], [], [], [], [], undefined, { entrypoint: policy.git.path, dependencyRoot: resolve(scope.cwd, 'node_modules') });
    execFile(policy.sandbox.path, ['-p', profile, policy.git.path, ...FIXED_GIT_OPTIONS, ...args], {
        cwd: scope.cwd, env: verificationEnvironment(policy, scope, scope.fileTransport),
        encoding: 'buffer', maxBuffer: MAX_GIT_OUTPUT, timeout: 90_000,
    }, (error, stdout) => {
        if (error) fail(new Error('Confined maintenance Git operation could not finish'));
        else done(stdout);
    });
});

export const text = (data: Buffer) => new TextDecoder('utf-8', { fatal: true }).decode(data);
export const gitDigest = (kind: 'commit' | 'blob', bytes: Buffer) => createHash('sha1')
    .update(`${kind} ${bytes.length}\0`).update(bytes).digest('hex');

export function parseProposalCommit(raw: Buffer, base: string, head: string): ProposalObject & { message: Buffer } {
    objectId.parse(base);
    objectId.parse(head);
    if (gitDigest('commit', raw) !== head) throw new Error('Maintenance proposal bytes do not match their object ID');
    const divider = raw.indexOf('\n\n');
    if (divider <= 0) throw new Error('Maintenance proposal has a malformed commit object');
    const header = raw.subarray(0, divider).toString('ascii').split('\n');
    const parents = header.filter(line => line.startsWith('parent '));
    const trees = header.filter(line => line.startsWith('tree '));
    if (parents.length !== 1 || parents[0] !== `parent ${base}` || trees.length !== 1 || !/^tree [a-f0-9]{40}$/.test(trees[0]))
        throw new ProposalVerificationRejected('Maintenance v2 proposal must be one direct child of the admitted base');
    const message = raw.subarray(divider + 2);
    if (!message.length || message.includes(0)) throw new Error('Maintenance proposal has an unsupported commit message');
    text(message);
    return { base, head, tree: trees[0].slice(5), messageSha256: digest(message), message };
}

function assertSource(source: string): void {
    if (!plainPath(source) || basename(source) !== '.git' || !lstatSync(source).isDirectory() ||
        CLONE_REDIRECTS.some(path => lstatSync(resolve(source, path), { throwIfNoEntry: false })))
        throw new Error('Maintenance verification source is not the plain owned editor Git directory');
}

export async function captureProposal(git: GitRunner, policy: MaintenanceVerificationPolicy, scope: GitScope,
    source: string, branch: string, base: string, head: string): Promise<ProposalObject & { message: Buffer }> {
    assertSource(source);
    objectId.parse(head);
    if (!/^[\w./-]+$/.test(branch) || branch.includes('..')) throw new Error('Maintenance verification has an invalid owned ref');
    const ref = `refs/heads/${branch}`;
    const sourceScope = { ...scope, reads: [...scope.reads, source] };
    const run = (args: string[]) => git(policy, scope, args);
    const editor = (args: string[]) => git(policy, sourceScope, ['--git-dir', source, ...args]);
    const verifySourceRef = async () => {
        if (text(await editor(['symbolic-ref', '--no-recurse', 'HEAD'])).trim() !== ref ||
            text(await editor(['show-ref', '--verify', '--hash', ref])).trim() !== head ||
            text(await editor(['for-each-ref', '--format=%(symref)', ref])).trim())
            throw new Error('Maintenance proposal no longer matches the editor’s exact owned ref');
    };
    await run(['check-ref-format', ref]);
    await run(['init', '--quiet', '--bare', '--template=', '--object-format=sha1']);
    await verifySourceRef();
    await git(policy, { ...sourceScope, fileTransport: true }, ['fetch', '--quiet', '--no-tags', '--no-write-fetch-head',
        '--no-recurse-submodules', '--no-auto-maintenance', '--no-write-commit-graph', pathToFileURL(source).href, head]);
    const proposal = parseProposalCommit(await run(['cat-file', 'commit', head]), base, head);
    await verifySourceRef();
    await run(['update-ref', '--no-deref', 'refs/maintenance/proposal', head, '0'.repeat(40)]);
    return proposal;
}

export async function prepareVerificationCheckout(git: GitRunner, policy: MaintenanceVerificationPolicy,
    scope: GitScope, quarantineRepo: string, head: string): Promise<void> {
    const run = (args: string[]) => git(policy, scope, args);
    await run(['init', '--quiet', '--template=', '--object-format=sha1']);
    await git(policy, { ...scope, reads: [...scope.reads, quarantineRepo], fileTransport: true },
        ['fetch', '--quiet', '--no-tags', '--no-write-fetch-head', '--no-recurse-submodules', '--no-auto-maintenance',
            '--no-write-commit-graph', pathToFileURL(quarantineRepo).href, head]);
    await run(['checkout', '--quiet', '--detach', head]);
}
