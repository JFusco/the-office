import { lstatSync } from 'node:fs';
import { dirname } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { readBoundedBytesNoFollowSync } from '../store/owned-artifact';
import { ownedPath } from '../store/readback-evidence';

const maxBytes = 8 * 1024 * 1024;

export function vendorReadbackFiles() {
    const snapshots: { root: string; path: string; identity: unknown; sha256: string | null }[] = [];
    const read = (root: string, path: string, missing: boolean) => {
        if (missing) {
            const identity = ownedPath({ dataRoot: root }, dirname(path));
            try { lstatSync(path); } catch (error) {
                if ((error as NodeJS.ErrnoException).code === 'ENOENT') return { root, path, identity, sha256: null, bytes: null };
                throw error;
            }
            throw new Error('Contradictory original worker output exists');
        }
        const ownership = ownedPath({ dataRoot: root }, path);
        const file = readBoundedBytesNoFollowSync(path, maxBytes);
        if (!('bytes' in file) || !isDeepStrictEqual(ownedPath({ dataRoot: root }, path), ownership)) {
            throw new Error('Original worker evidence is missing or unstable');
        }
        return { root, path, identity: { ownership, file: file.identity }, sha256: file.sha256, bytes: file.bytes };
    };
    const capture = (root: string, path: string, missing = false) => {
        const { bytes, ...snapshot } = read(root, path, missing);
        snapshots.push(snapshot);
        return { bytes: bytes!, sha256: snapshot.sha256! };
    };
    return {
        snapshots,
        capture,
        json(root: string, path: string) {
            const file = capture(root, path);
            return { value: JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(file.bytes)), sha256: file.sha256 };
        },
        absent(root: string, path: string) { capture(root, path, true); },
        assertCurrent() {
            for (const prior of snapshots) {
                const { bytes: _, ...current } = read(prior.root, prior.path, prior.sha256 === null);
                if (!isDeepStrictEqual(current, prior)) throw new Error('Original worker evidence changed during verification');
            }
        },
    };
}

export type VendorReadbackFiles = ReturnType<typeof vendorReadbackFiles>;
