import { createHash } from 'node:crypto';
import { fstatSync, lstatSync } from 'node:fs';
import { readBoundedBytesNoFollowSync } from '../store/owned-artifact';

export type BinaryFileIdentity = { dev: number; ino: number; size: number };
export type WriteObservation = {
    invocation: string; officePid: number; childPid?: number;
    initial: BinaryFileIdentity; final?: BinaryFileIdentity;
    named?: { identity: BinaryFileIdentity; sha256?: string };
    accepted: number; sha256: string;
    result: 'matched' | 'conflicting-identity' | 'conflicting-bytes' | 'incomplete' | 'close-failed' | 'partial-write' | 'command-failed';
};
export interface ObserveBinaryWrite {
    invocation: string;
    checkDestination: () => void;
    checkArchive?: (identity: BinaryFileIdentity) => void;
    completed: (result: WriteObservation) => void;
}
const identity = ({ dev, ino, size }: BinaryFileIdentity) => ({ dev, ino, size });

/** The hash covers only bytes accepted by this descriptor. Another writer can leave indistinguishable bytes. */
export function observeBinaryWrite(fd: number, path: string, limit: number, hooks: ObserveBinaryWrite) {
    const first = fstatSync(fd), uid = process.getuid!(), hash = createHash('sha256');
    const valid = first.isFile() && first.uid === uid && first.nlink === 1 && (first.mode & 0o777) === 0o600 && first.size === 0;
    hooks.checkArchive?.(first);
    let accepted = 0, final: BinaryFileIdentity | undefined, result: WriteObservation['result'] = 'incomplete';
    let named: WriteObservation['named'];
    return {
        wrote(slice: Buffer) { hash.update(slice); accepted += slice.length; },
        compare() {
            try {
                hooks.checkDestination();
                const held = fstatSync(fd);
                final = identity(held);
                const entry = lstatSync(path, { throwIfNoEntry: false });
                if (!entry) return;
                named = { identity: identity(entry) };
                if (!valid || !held.isFile() || (held.mode & 0o777) !== 0o600) return;
                if (held.dev !== entry.dev || held.ino !== entry.ino || held.nlink !== 1) { result = 'conflicting-identity'; return; }
                const read = readBoundedBytesNoFollowSync(path, limit, uid);
                if (!('bytes' in read)) { if (read.reason === 'changed' || read.reason === 'too-large') result = 'conflicting-bytes'; return; }
                hooks.checkDestination();
                hooks.checkArchive?.(read.identity);
                named = { identity: identity(read.identity), sha256: read.sha256 };
                if (read.identity.dev !== first.dev || read.identity.ino !== first.ino) result = 'conflicting-identity';
                else if (held.size !== accepted || read.bytes.length !== accepted || read.sha256 !== hash.copy().digest('hex')) result = 'conflicting-bytes';
                else result = 'matched';
            } catch { result = 'incomplete'; }
        },
        finish(childPid: number | undefined, closed: boolean, success: boolean, partial: boolean) {
            if (!closed) result = 'close-failed';
            else if (partial) result = 'partial-write';
            else if (!success && result === 'matched') result = 'command-failed';
            hooks.completed({ invocation: hooks.invocation, officePid: process.pid, childPid, initial: identity(first),
                final, named, accepted, sha256: hash.digest('hex'), result });
        },
    };
}
