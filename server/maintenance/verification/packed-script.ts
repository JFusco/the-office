import assert from 'node:assert/strict';
import { closeSync, constants, fstatSync, lstatSync, mkdirSync, mkdtempSync, openSync, readSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { compileFunction, createContext } from 'node:vm';
import { contains, digest, plainPath } from './policy';

export const cmsPackedScriptDigest = '0950526010f74c784a43f117b73d3e429fe7f6cd5551864ccdeea36d5769229f';
const maxFile = 64 * 1024 * 1024;
export const packedPackage = 'cms-field-vocabulary';
export const packedProfiles = ['ai-orchestration', 'cos', 'generic'] as const;
export type PackedProfile = typeof packedProfiles[number];
export interface PackedCommand { command: string; args: string[]; cwd: string; capture: boolean; offline: boolean; cache: string }

/** Every intermediate component must be ordinary. No symlink is opened to inspect a generated output. */
export function packedPath(root: string, path: string, missingLeaf = false): string {
    if (!contains(root, path) || resolve(path) !== path || !plainPath(root) || !lstatSync(root).isDirectory())
        throw new Error('Packed consumer accessed outside its bound private path');
    if (root === path) return path;
    const parts = relative(root, path).split(sep);
    let current = root;
    for (const [index, part] of parts.entries()) {
        current = resolve(current, part);
        const entry = lstatSync(current, { throwIfNoEntry: false });
        if (!entry && missingLeaf && index === parts.length - 1) return path;
        if (!entry || entry.isSymbolicLink() || (index < parts.length - 1 && !entry.isDirectory()))
            throw new Error('Packed consumer path is missing or aliased');
    }
    return path;
}

export function readPackedFile(root: string, path: string, limit = maxFile): Buffer {
    packedPath(root, path);
    const file = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
    try {
        const stat = fstatSync(file);
        if (!stat.isFile() || stat.nlink !== 1 || stat.size > limit) throw new Error('Packed consumer file is not private and bounded');
        const bytes = Buffer.alloc(stat.size);
        for (let offset = 0; offset < bytes.length;) {
            const count = readSync(file, bytes, offset, bytes.length - offset, offset);
            if (count === 0) throw new Error('Packed consumer file changed while being read');
            offset += count;
        }
        const after = fstatSync(file);
        if (after.size !== stat.size || after.mtimeMs !== stat.mtimeMs || after.ctimeMs !== stat.ctimeMs)
            throw new Error('Packed consumer file changed while being read');
        return bytes;
    } finally { closeSync(file); }
}

/** The exact authored script remains the source of assertions. Only its I/O and synchronous child boundary are adapted. */
export async function runPinnedPackedScript(source: Buffer, project: string, scratch: string,
    execute: (request: PackedCommand) => Promise<string>): Promise<string> {
    if (digest(source) !== cmsPackedScriptDigest) throw new Error('CMS packed-consumer source differs from its reviewed bytes');
    const script = source.toString('utf8');
    const start = script.indexOf('const PACKAGE_NAME'), beforeRun = script.indexOf('function run('), afterRun = script.indexOf('async function jsonFilesBelow(');
    const header = script.slice(start, beforeRun).replace('process.cwd()', 'project');
    const assertions = script.slice(afterRun).replace(/\brun\(/g, 'await run(').replace('process.stdout.write(', 'writeOutput(');
    const run = 'function run(command, args, cwd, options = {}) { return approved(command, args, cwd, options, isolatedNpmCache); }';
    const body = `return (async () => {\n${header}${run}\n${assertions}\n})();`;
    const invoke = compileFunction(body, ['assert', 'join', 'project', 'tmpdir', 'mkdir', 'mkdtemp', 'readFile', 'readdir', 'rm', 'writeFile', 'approved', 'writeOutput'], {
        filename: 'approved-cms-packed-consumer.mjs', parsingContext: createContext(Object.create(null), { codeGeneration: { strings: false, wasm: false } }),
    });
    const workspace = mkdtempSync(join(scratch, 'cms-field-vocabulary-packed-'));
    const exactTemporary = join(scratch, 'cms-field-vocabulary-packed-');
    const knownDirectories = [join(workspace, 'pack'), join(workspace, 'consumer'), ...packedProfiles.map(profile => join(workspace, 'consumer', profile))];
    const generatedNames = ['package.json', 'cms-field-vocabulary.config.json', 'typecheck.mts'];
    let output = '', allocated = false;
    const tmpdir = () => scratch;
    const mkdtemp = (prefix: string) => {
        if (prefix !== exactTemporary || allocated) throw new Error('CMS packed consumer requested a different workspace');
        allocated = true;
        return workspace;
    };
    const mkdir = (path: string) => {
        if (!knownDirectories.includes(path)) throw new Error('CMS packed consumer requested an unbound directory');
        mkdirSync(packedPath(workspace, path, true), { mode: 0o700 });
    };
    const readFile = (path: string, encoding: string) => {
        if (encoding !== 'utf8') throw new Error('CMS packed consumer requested an unsupported file read');
        return readPackedFile(path === join(project, 'package.json') ? project : workspace, path, 8 * 1024 * 1024).toString('utf8');
    };
    const readdir = (path: string) => {
        const entries = readdirSync(packedPath(workspace, path), { withFileTypes: true });
        if (entries.length > 10_000 || entries.some(entry => !entry.isDirectory() && !entry.isFile()))
            throw new Error('CMS packed consumer produced unsupported directory entries');
        return entries;
    };
    const rm = (path: string) => {
        if (path !== workspace) throw new Error('CMS packed consumer requested cleanup outside its workspace');
        rmSync(path, { recursive: true, force: true });
    };
    const writeFile = (path: string, bytes: string) => {
        const profileRoots = knownDirectories.slice(2);
        if (!profileRoots.includes(dirname(path)) || !generatedNames.some(name => join(dirname(path), name) === path) || Buffer.byteLength(bytes) > 64 * 1024)
            throw new Error('CMS packed consumer requested an unexpected file write');
        writeFileSync(packedPath(workspace, path, true), bytes, { flag: 'wx', mode: 0o600 });
    };
    const approved = (command: string, args: string[], cwd: string, options: { capture?: boolean; offline?: boolean }, cache: string) => {
        if (!allocated || !Array.isArray(args) || !args.every(arg => typeof arg === 'string') || cache !== join(workspace, 'npm-cache'))
            throw new Error('CMS packed consumer produced an unsupported command binding');
        return execute({ command, args, cwd, cache, capture: options.capture === true, offline: options.offline === true });
    };
    const writeOutput = (bytes: string) => { output += bytes; };
    try { await invoke(assert, join, project, tmpdir, mkdir, mkdtemp, readFile, readdir, rm, writeFile, approved, writeOutput); }
    finally { rm(workspace); }
    return output;
}
