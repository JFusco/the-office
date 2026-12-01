import { lstatSync, readFileSync, readlinkSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { ProposalVerificationRejected } from './disposition';
import { gitDigest, text } from './git';
import { digest, internalLinkDestination, pathInTree, plainPath, type BaselineVerificationLink } from './policy';

export interface TrackedFile { path: string; mode: string; object: string; link?: BaselineVerificationLink }
const FILE_LIMIT = 64 * 1024 * 1024;

export function parseProposalTree(output: Buffer, allowedLinks: readonly BaselineVerificationLink[] = []): TrackedFile[] {
    const approved = new Map(allowedLinks.map(link => [link.path, link]));
    const encoded = text(output);
    if (!encoded.endsWith('\0')) throw new Error('Maintenance proposal has an empty or incomplete tree');
    const entries = encoded.slice(0, -1).split('\0').map(row => {
        const match = /^(100644|100755|120000) blob ([a-f0-9]{40})\t(.+)$/u.exec(row);
        if (!match || !pathInTree(match[3])) throw new Error('Maintenance proposal has an unsupported tracked path or object');
        const [, mode, object, path] = match;
        if (mode !== '120000') return { mode, object, path };
        const link = approved.get(path);
        if (!link || link.object !== object || !internalLinkDestination(path, link.target))
            throw new Error('Maintenance proposal has an unsupported tracked symlink');
        return { mode, object, path, link };
    });
    if (new Set(entries.map(entry => entry.path)).size !== entries.length || entries.length > 40_000)
        throw new Error('Maintenance proposal tree exceeds the supported tracked file set');
    return entries;
}

/** Verify the admitted link blob in Git, and its destination's membership in both trees without following it. */
export async function verifyBaselineLinks(base: TrackedFile[], proposed: TrackedFile[], allowed: readonly BaselineVerificationLink[],
    readBlob: (object: string) => Promise<Buffer>): Promise<void> {
    for (const link of allowed) {
        const destination = internalLinkDestination(link.path, link.target);
        if (!destination) throw new Error('Maintenance baseline link target is outside its tree');
        for (const entries of [base, proposed]) {
            const entry = entries.find(file => file.path === link.path);
            if (entry?.mode !== '120000' || entry.object !== link.object ||
                entries.some(file => file.link && (destination === file.path || destination.startsWith(`${file.path}/`))) ||
                !entries.some(file => !file.link && (file.path === destination || file.path.startsWith(`${destination}/`))))
                throw new Error('Maintenance baseline symlink changed or lacks a tracked internal destination');
        }
        const target = await readBlob(link.object);
        if (!target.equals(Buffer.from(link.target)) || gitDigest('blob', target) !== link.object)
            throw new Error('Maintenance baseline symlink blob differs from its approved bytes');
    }
}

export function proposalDelta(base: TrackedFile[], target: TrackedFile[]): string[] {
    const old = new Map(base.map(entry => [entry.path, `${entry.mode}:${entry.object}`]));
    const changed = target.filter(entry => {
        const prior = old.get(entry.path);
        old.delete(entry.path);
        return prior !== `${entry.mode}:${entry.object}`;
    }).map(entry => entry.path);
    return [...changed, ...old.keys()].sort();
}

/** Compare real file bytes, including modes, without Git's attribute and line-ending normalization. */
export function verifyProposalFiles(project: string, entries: TrackedFile[]): void {
    for (const entry of entries) {
        const path = resolve(project, entry.path);
        const stat = lstatSync(path, { throwIfNoEntry: false });
        if (!stat) throw new ProposalVerificationRejected(`Independent maintenance checks removed a proposed file: ${entry.path}`);
        if (entry.link) {
            if (!plainPath(dirname(path)) || !stat.isSymbolicLink() || stat.nlink !== 1)
                throw new ProposalVerificationRejected(`Independent maintenance checks changed a proposed symlink: ${entry.path}`);
            const target = readlinkSync(path, { encoding: 'buffer' });
            if (!target.equals(Buffer.from(entry.link.target)) || gitDigest('blob', target) !== entry.object)
                throw new ProposalVerificationRejected(`Independent maintenance checks changed a proposed symlink: ${entry.path}`);
            continue;
        }
        const mode = stat.mode & 0o111 ? '100755' : '100644';
        if (!plainPath(path) || !stat.isFile() || stat.nlink !== 1 || stat.size > FILE_LIMIT || entry.mode !== mode ||
            gitDigest('blob', readFileSync(path)) !== entry.object)
            throw new ProposalVerificationRejected(`Independent maintenance checks found a changed proposed file: ${entry.path}`);
    }
}

export async function verifyBaselineControls(project: string, expected: { path: string; sha256: string }[],
    readBase: (path: string) => Promise<Buffer>): Promise<void> {
    for (const entry of expected) {
        const file = resolve(project, entry.path);
        if (!pathInTree(entry.path) || !plainPath(file) || !lstatSync(file).isFile() || lstatSync(file).size > FILE_LIMIT ||
            digest(await readBase(entry.path)) !== entry.sha256 || digest(readFileSync(file)) !== entry.sha256)
            throw new Error(`Maintenance baseline check rule changed: ${entry.path}`);
    }
}
