import { createHash } from 'node:crypto';
import { closeSync, constants, fstatSync, openSync, readSync } from 'node:fs';
import { join } from 'node:path';
import type { ImageInput } from './image-inputs';

/**
 * The recorded inputs found in a content-addressed folder (#803): each must be the regular file
 * `<folder>/<sha256>`, opened without following a link, with exactly its recorded length and digest.
 * This is measured on every build, so nothing fetched later or edited in place is used.
 */

export interface AdmittedInput { readonly input: ImageInput; readonly path: string }

export class InputAdmissionError extends Error {
    constructor(readonly role: string, readonly reason: string) {
        super(`input ${role} ${reason}`);
        this.name = 'InputAdmissionError';
    }
}

/** The whole file through one held descriptor, with its digest; refused if it is not the recorded object. */
export function readAdmitted(path: string, input: ImageInput): Buffer {
    let fd: number;
    try { fd = openSync(path, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK); }
    catch (cause) { throw Object.assign(new InputAdmissionError(input.role, `is not at ${path}`), { cause }); }
    try {
        const stat = fstatSync(fd);
        if (!stat.isFile()) throw new InputAdmissionError(input.role, 'is not a regular file');
        if (stat.size !== input.length) throw new InputAdmissionError(input.role, `is ${stat.size} bytes, not ${input.length}`);
        const bytes = Buffer.alloc(input.length);
        let filled = 0;
        while (filled < bytes.length) {
            const count = readSync(fd, bytes, filled, bytes.length - filled, filled);
            if (count === 0) throw new InputAdmissionError(input.role, 'ended early');
            filled += count;
        }
        if (readSync(fd, Buffer.alloc(1), 0, 1, filled) !== 0) throw new InputAdmissionError(input.role, 'grew while it was read');
        const sha256 = createHash('sha256').update(bytes).digest('hex');
        if (sha256 !== input.sha256) throw new InputAdmissionError(input.role, `has sha256 ${sha256}, not ${input.sha256}`);
        return bytes;
    } finally { closeSync(fd); }
}

export function admitInputs(folder: string, inputs: readonly ImageInput[]): Map<string, AdmittedInput> {
    const admitted = new Map<string, AdmittedInput>();
    for (const input of inputs) {
        if (admitted.has(input.role)) throw new InputAdmissionError(input.role, 'is listed twice');
        const path = join(folder, input.sha256);
        readAdmitted(path, input);
        admitted.set(input.role, Object.freeze({ input, path }));
    }
    return admitted;
}
