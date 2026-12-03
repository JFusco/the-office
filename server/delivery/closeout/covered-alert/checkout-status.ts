import { lstatSync } from 'node:fs';
import { dirname, isAbsolute } from 'node:path';
import { AS_COMMITTED } from '../../../release/release-floor';
import type { Execute } from '../../publication/original-git';
import { assertCompleteStatusTrace } from './checkout-status-trace';
import { HistoryRefusal } from './history-budget';

export const candidateStatusSandbox = '/usr/bin/sandbox-exec';
// /usr/bin/git is a developer-tool dispatcher on macOS. Use the reviewed tool directly.
export const candidateStatusGit = '/Library/Developer/CommandLineTools/usr/bin/git';
export const candidateStatusProfile = `(version 1)
(deny default)
(allow process-exec (literal "${candidateStatusGit}"))
(deny process-fork)
(allow signal (target self))
(allow sysctl-read)
(allow file-read*)
(deny file-write*)
(allow file-write-data (literal "/dev/null"))
(deny network*)`;

const statusForms = [
    ['status', '--porcelain'],
    ['--no-optional-locks', 'status', '--porcelain=v2', '-z', '--branch', '--untracked-files=all', '--ignore-submodules=none'],
];
const traceLimit = 128 * 1024;
const statusLimit = 128 * 1024;

function trustedInstallation(path: string) {
    for (let entry = path; ; entry = dirname(entry)) {
        const stat = lstatSync(entry);
        if (stat.uid !== 0 || (stat.mode & 0o022) ||
            (entry === path ? !stat.isFile() || !(stat.mode & 0o100) : !stat.isDirectory())) return false;
        if (entry === '/') return true;
    }
}

export function candidateStatusAvailable() {
    try {
        return process.platform === 'darwin' && trustedInstallation(candidateStatusSandbox) &&
            trustedInstallation(candidateStatusGit);
    } catch { return false; }
}

export async function protectedCheckoutStatus(execute: Execute, args: string[], options: NonNullable<Parameters<Execute>[2]>) {
    if (!statusForms.some(form => form.length === args.length && form.every((value, i) => value === args[i])) ||
        !options.cwd || !isAbsolute(options.cwd)) throw new HistoryRefusal('Candidate status was outside its supported inspection scope.');
    const git = [candidateStatusGit, '-c', 'core.fsmonitor=false', '-c', 'advice.graftFileDeprecated=false', ...args];
    let stderr = '', bytes = 0;
    let output: string;
    try {
        output = await execute(candidateStatusSandbox, ['-p', candidateStatusProfile, ...git], {
            cwd: options.cwd, timeout: options.timeout, stdoutLimit: statusLimit, readOnly: true,
            replaceEnv: {
                ...AS_COMMITTED, PATH: '/usr/bin:/bin', HOME: '/var/empty', XDG_CONFIG_HOME: '/var/empty', LC_ALL: 'C',
                GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_ATTR_NOSYSTEM: '1',
                GIT_OPTIONAL_LOCKS: '0', GIT_TRACE2_EVENT: '2', GIT_TRACE2_EVENT_NESTING: '0',
            },
            checkLaunch() {
                // The real runner invokes this at its no-shell launch boundary. Injected fixtures can supply native-shaped traces.
                if (!candidateStatusAvailable())
                    throw new Error('Required developer-tool installation is unavailable.');
            },
            onOutput(stream, chunk) {
                if (stream === 'stderr' && bytes <= traceLimit) {
                    bytes += Buffer.byteLength(chunk);
                    if (bytes <= traceLimit) stderr += chunk;
                }
            },
        });
    } catch {
        // Launch/command errors can contain private paths or repository-configured text.
        throw new HistoryRefusal('Protected candidate status was unavailable. Checkout cleanliness is unverified.');
    }
    if (bytes > traceLimit || Buffer.byteLength(output) > statusLimit)
        throw new HistoryRefusal('Protected candidate status exceeded its inspection limit.');
    assertCompleteStatusTrace(stderr, git);
    return output;
}
