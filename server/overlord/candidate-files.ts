import { createHash } from 'node:crypto';
import { lstatSync, mkdirSync, readdirSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { readBoundedBytesNoFollowSync } from '../store/owned-artifact';
import type { Candidate } from './reviewed-repair';

export type ProposedFile = { path: string; text: string };
type Git = (args: string[]) => Promise<string>;
const display = /^src\/(health|timing|people)\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.(tsx?|css)$/;
// The Office's unit project collects .test.ts. Never accept a file its CI will skip.
const testFile = /^tests\/unit\/ui\/(?:[a-zA-Z0-9_-]+\/)*[a-zA-Z0-9_-]+\.test\.ts$/;
const limit = 128 * 1024;
export function proposedFiles(bundle: ProposedFile[], test: string) {
    const files = z.array(z.object({ path: z.string().min(1).max(256), text: z.string().min(1).max(limit) }).strict()).min(2).max(12)
        .parse(bundle).sort((a, b) => a.path < b.path ? -1 : a.path > b.path ? 1 : 0);
    if (!testFile.test(test) || !files.some(f => f.path === test) ||
        new Set(files.map(f => f.path.toLowerCase())).size !== files.length ||
        files.some(f => f.path !== test && !display.test(f.path) || !f.text.trim() || f.text.includes('\0') ||
            Buffer.byteLength(f.text) > limit || Buffer.from(f.text).toString() !== f.text) ||
        files.reduce((n, f) => n + Buffer.byteLength(f.text), 0) > 256 * 1024)
        throw Error('Expected a bounded display change and one UI regression');
    return files;
}

function location(cwd: string, file: string, create: boolean) {
    const parts = file.split('/');
    let dir = cwd;
    for (const [index, name] of parts.entries()) {
        const entries = readdirSync(dir).filter(n => n.toLowerCase() === name.toLowerCase());
        if (entries.length && (entries.length !== 1 || entries[0] !== name)) throw Error('Ambiguous candidate path');
        dir = join(dir, name);
        if (index === parts.length - 1) break;
        if (create && !entries.length) mkdirSync(dir, { mode: 0o755 });
        if (!lstatSync(dir).isDirectory()) throw Error('Not a candidate directory');
    }
    return dir;
}

/** A fresh test is added first. No stream is opened for writing through an existing name. */
export async function stageFiles(cwd: string, git: Git, files: ProposedFile[], test: string) {
    for (const file of files) {
        const path = location(cwd, file.path, true);
        const stat = lstatSync(path, { throwIfNoEntry: false });
        if (stat && (test === file.path || !stat.isFile() || stat.nlink !== 1 || stat.mode & 0o111))
            throw Error('Expected a new test or a plain display file');
        const tmp = join(cwd, '.git', 'office-proposed');
        writeFileSync(tmp, file.text, { flag: 'wx', mode: 0o644 });
        renameSync(tmp, path);
    }
    await git(['add', '--', ...files.map(f => f.path)]);
}

/** Prove the full source-to-index or source-to-commit delta, including file modes and exact Git bytes. */
export async function checkedFiles(cwd: string, git: Git, source: string, files: ProposedFile[], head?: string) {
    const delta = await git(['diff', '--raw', '--no-abbrev', '--no-renames', '-z', ...(head ? [source, head] : ['--cached', source]), '--']);
    const entries = delta.split('\0');
    if (entries.pop() !== '' || entries.length !== files.length * 2) throw Error('Unexpected candidate tree changes');
    const changes = files.map(({ path, text }, i): Candidate['files'][number] => {
        const name = location(cwd, path, false);
        const actual = readBoundedBytesNoFollowSync(name, limit);
        const blob = createHash('sha1').update('blob ' + Buffer.byteLength(text) + '\0').update(text).digest('hex');
        const match = /^:(000000|100644) 100644 ([0-9a-f]{40}) ([0-9a-f]{40}) ([AM])$/.exec(entries[i * 2]);
        if (!match || entries[i * 2 + 1] !== path || (match[1] === '000000') !== (match[4] === 'A') ||
            (match[2] === '0'.repeat(40)) !== (match[4] === 'A') || match[3] !== blob ||
            !('bytes' in actual) || !actual.bytes.equals(Buffer.from(text)) || lstatSync(name).mode & 0o111)
            throw Error('Candidate file or mode changed');
        return { path, mode: '100644', change: match[4] === 'A' ? 'add' : 'modify' };
    });
    const status = await git(['status', '--porcelain=v1', '-z', '--no-renames', '--untracked-files=all']);
    const expected = head ? [] : changes.map(c => (c.change === 'add' ? 'A  ' : 'M  ') + c.path);
    if (!isDeepStrictEqual(status.split('\0'), [...expected, ''])) throw Error('Unexpected local edit outside the approved index');
    return changes;
}
