import { execFileSync } from 'node:child_process';
import { lstatSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export type Snapshot = Map<string, string>;
type Git = (args: string[], input?: string) => Buffer;
const roots = ['server', 'src', 'scripts', 'tests/unit', 'tsconfig.json', 'package.json', '.github/workflows/quality.yml'];
const relevant = (path: string) => ['tsconfig.json', 'package.json', '.github/workflows/quality.yml',
    'scripts/architecture/exceptions.json', 'scripts/wiki/reconcile-merges.test.cjs'].includes(path)
    || (!path.startsWith('scripts/wiki/lib/vendor/') && !path.endsWith('.test.cjs')
        && (path.startsWith('tests/') ? path.endsWith('.test.ts') : /\.[cm]?[jt]sx?$/.test(path)));

export function repositoryGit(cwd: string): Git {
    return (args, input) => execFileSync('git', args, { cwd, input, maxBuffer: 128 * 1024 * 1024 });
}

export function workingFiles(cwd: string, git: Git): Snapshot {
    const paths = git(['ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', ...roots]);
    const files: Snapshot = new Map();
    for (const path of paths.toString().split('\0').filter(relevant)) {
        const file = join(cwd, path);
        const stat = lstatSync(file, { throwIfNoEntry: false });
        if (!stat) continue; // Unstaged deletion.
        if (!stat.isFile()) throw new Error('Expected a regular source file at ' + path);
        files.set(path, readFileSync(file, 'utf8'));
    }
    return files;
}

// Read blobs by object ID. Never check out or execute code from a comparison revision.
export function committedFiles(git: Git, revision: string): Snapshot {
    const tree = git(['ls-tree', '-rz', revision, '--', ...roots]).toString().split('\0').filter(Boolean);
    const entries = tree.map(row => {
        const tab = row.indexOf('\t');
        const [mode, kind, id] = row.slice(0, tab).split(' ');
        return { mode, kind, id, path: row.slice(tab + 1) };
    }).filter(entry => relevant(entry.path));
    const raw = git(['cat-file', '--batch'], entries.map(entry => entry.id + '\n').join(''));
    const files: Snapshot = new Map();
    let offset = 0;
    for (const { mode, kind, id, path } of entries) {
        const end = raw.indexOf(10, offset);
        const [oid, type, bytes] = raw.toString('utf8', offset, end).split(' ');
        const next = end + 1 + Number(bytes);
        if (!mode.startsWith('100') || kind !== 'blob' || end < 0 || id !== oid || type !== 'blob' || raw[next] !== 10)
            throw new Error('Cannot read baseline file ' + path);
        files.set(path, raw.toString('utf8', end + 1, next));
        offset = next + 1;
    }
    if (!files.has('tsconfig.json')) throw new Error('Missing baseline tsconfig.json');
    return files;
}

export function comparisonBase(git: Git, ref: string): string {
    const base = git(['rev-parse', '--verify', '--end-of-options', ref + '^{commit}']).toString().trim();
    const revisions = git(['merge-base', '--all', base, 'HEAD']).toString().trim().split('\n');
    if (revisions.length !== 1 || !/^[a-f0-9]{40}$/.test(revisions[0]))
        throw new Error('Expected one merge base with ' + ref);
    return revisions[0];
}

// Git records staged and committed moves. Unstaged moves into untracked paths count as new.
export function renames(git: Git, base: string) {
    const fields = git(['diff', '--name-status', '--diff-filter=R', '--find-renames', '-z',
        '--no-ext-diff', base, '--', ...roots]).toString().split('\0');
    const original = new Map<string, string>();
    for (let i = 0; i + 2 < fields.length; i += 3) original.set(fields[i + 2], fields[i + 1]);
    return original;
}
