import { createHash } from 'node:crypto';
import { readFileSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { resolve } from 'node:path';

// The optional Apple Silicon runtime is staged by the operator outside all project trees.
// Only the bin/node bytes from the official node-v26.13.0-darwin-arm64 archive qualify.
export const alternateNode = '26.13.0';
export function proposalRuntime(version?: string) {
    if (!version) return { executable: realpathSync(process.execPath), runtime: process.version };
    if (version !== alternateNode) throw Error('Unsupported QA runtime');
    const path = resolve(homedir(), 'Library/Application Support/The Office/qa/node/v' + version + '/bin/node');
    if (realpathSync(path) !== path || createHash('sha256').update(readFileSync(path)).digest('hex') !==
        '533bd644c5ae0e0ea3a80e433aad16b817447ccba1e1eea701875eac80cb75d4') throw Error('Unexpected QA runtime');
    return { executable: path, runtime: 'v' + version };
}

// macOS /usr/bin/git is an xcrun shim. Use the local command line tools directly inside the offline test.
const git = '/Library/Developer/CommandLineTools/usr';
export const gitReads = [git + '/bin/git', git + '/libexec/git-core', git + '/share/git-core'];
export function offlineGit(path: string) {
    return { PATH: git + '/bin:' + path, GIT_CONFIG_NOSYSTEM: '1', GIT_EXEC_PATH: git + '/libexec/git-core',
        GIT_ALLOW_PROTOCOL: 'file', GIT_TERMINAL_PROMPT: '0' };
}
