import { createHash } from 'node:crypto';

/**
 * The one record a reader's guest writes on its guest-to-host verdict port (#789), read by the host
 * as it arrives:
 *
 *     overseer-guest-result 1 <run-id> <length> <sha256>\n<payload: exactly length bytes>\n
 *
 * Every other stream is refused, with one of a closed set of reasons, as soon as the deciding byte
 * arrives, and in the same way whatever the chunk boundaries. The reader keeps at most one bounded
 * frame and never a view into a chunk. Only `end()`, called after the caller has drained the port to an
 * orderly end of file, ever yields a payload.
 */

export const VERDICT_FRAME_LIMITS = Object.freeze({ headerMaxBytes: 256, payloadMaxBytes: 1_048_576 });

export const FRAME_REFUSALS = ['not-a-frame', 'header-too-long', 'malformed-header', 'wrong-run', 'missing-terminator', 'digest-mismatch', 'over-bound', 'truncated', 'reader-fault'] as const;
export type FrameRefusal = typeof FRAME_REFUSALS[number];
export type FrameResult = { readonly ok: true; readonly payload: Uint8Array } | { readonly ok: false; readonly reason: FrameRefusal };

/** A run ID as the runner allocates it (`run-directories.ts` `RUN_ID`), kept local so this module loads no filesystem code. */
export const FRAME_RUN_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

const PREFIX = 'overseer-guest-result ';
const LF = 0x0a;
const LENGTH = /^(0|[1-9][0-9]{0,6})$/, DIGEST = /^[0-9a-f]{64}$/;

type Phase = 'header' | 'payload' | 'terminator' | 'complete';

export class VerdictFrameReader {
    readonly #run: string;
    #phase: Phase = 'header';
    #refusal: FrameRefusal | null = null;
    #ended = false;
    #header: Uint8Array | null = new Uint8Array(VERDICT_FRAME_LIMITS.headerMaxBytes);
    #headerLength = 0;
    #payload: Uint8Array | null = null;
    #filled = 0;
    #digest = '';

    constructor(expectedRun: string) {
        if (typeof expectedRun !== 'string' || !FRAME_RUN_ID.test(expectedRun)) throw new TypeError('A verdict frame reader needs the run ID it expects');
        this.#run = expectedRun;
    }

    /** Takes the next bytes; returns the refusal on the push that decides it, otherwise null. Never throws. */
    push(chunk: Uint8Array): FrameRefusal | null {
        if (this.#refusal || this.#ended) return this.#refusal;
        try {
            if (!(chunk instanceof Uint8Array)) return this.#refuse(this.#phase === 'header' ? 'malformed-header' : 'over-bound');
            for (let index = 0; index < chunk.length; index++) {
                const refusal = this.#take(chunk[index]);
                if (refusal) return refusal;
            }
            return null;
        } catch {
            return this.#refuse('reader-fault');
        }
    }

    /** The outcome at an orderly end of file. Idempotent; a success yields a fresh copy each time. */
    end(): FrameResult {
        this.#ended = true;
        if (!this.#refusal && this.#phase !== 'complete') this.#refuse('truncated');
        if (this.#refusal) return Object.freeze({ ok: false, reason: this.#refusal });
        return Object.freeze({ ok: true, payload: new Uint8Array(this.#payload!) });
    }

    #refuse(reason: FrameRefusal): FrameRefusal {
        this.#refusal = reason;
        this.#header = null;
        this.#payload = null;
        return reason;
    }

    #take(byte: number): FrameRefusal | null {
        switch (this.#phase) {
            case 'header': {
                if (this.#headerLength < PREFIX.length && byte !== PREFIX.charCodeAt(this.#headerLength)) return this.#refuse('not-a-frame');
                if (this.#headerLength >= VERDICT_FRAME_LIMITS.headerMaxBytes) return this.#refuse('header-too-long');
                this.#header![this.#headerLength++] = byte;
                return byte === LF ? this.#beginPayload() : null;
            }
            case 'payload':
                this.#payload![this.#filled++] = byte;
                if (this.#filled === this.#payload!.length) this.#phase = 'terminator';
                return null;
            case 'terminator': {
                if (byte !== LF) return this.#refuse('missing-terminator');
                if (createHash('sha256').update(this.#payload!).digest('hex') !== this.#digest) return this.#refuse('digest-mismatch');
                this.#phase = 'complete';
                return null;
            }
            case 'complete':
                return this.#refuse('over-bound');
        }
    }

    /** The header line is complete: validate its raw bytes, then its fields, before allocating the payload. */
    #beginPayload(): FrameRefusal | null {
        const body = this.#header!.subarray(0, this.#headerLength - 1);
        for (const byte of body) if (byte < 0x20 || byte > 0x7e) return this.#refuse('malformed-header');
        const fields = String.fromCharCode(...body).split(' ');
        if (fields.length !== 5) return this.#refuse('malformed-header');
        const [magic, version, run, length, digest] = fields;
        if (`${magic} ` !== PREFIX || version !== '1' || !FRAME_RUN_ID.test(run) || !LENGTH.test(length) || !DIGEST.test(digest)) return this.#refuse('malformed-header');
        const size = Number(length);
        if (size > VERDICT_FRAME_LIMITS.payloadMaxBytes) return this.#refuse('malformed-header');
        if (run !== this.#run) return this.#refuse('wrong-run');
        this.#digest = digest;
        this.#payload = new Uint8Array(size);
        this.#filled = 0;
        this.#header = null;
        this.#phase = size === 0 ? 'terminator' : 'payload';
        return null;
    }
}
