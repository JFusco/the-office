import { createHash } from 'node:crypto';
import { expect, test } from 'vitest';
import { FRAME_RUN_ID, VERDICT_FRAME_LIMITS, VerdictFrameReader, type FrameRefusal, type FrameResult } from '../../../../server/overseer/guest/verdict-frame';
import { LAST_MESSAGE_MAX_BYTES } from '../../../../server/overseer/reader-result';
import { RUN_ID } from '../../../../server/overseer/run-directories';

const RUN = '0b6a9f3e-4c1d-4e2a-9b7f-1a2b3c4d5e6f', OTHER = '7c1e2d3f-5a6b-4c7d-8e9f-0a1b2c3d4e5f';
const sha = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');

/** A frame, with any header field replaceable. */
function frame(payload: Uint8Array | string, fields: Partial<{ magic: string; version: string; run: string; length: string; digest: string; terminator: string }> = {}): Buffer {
    const body = typeof payload === 'string' ? Buffer.from(payload) : Buffer.from(payload);
    const header = [fields.magic ?? 'overseer-guest-result', fields.version ?? '1', fields.run ?? RUN, fields.length ?? String(body.length), fields.digest ?? sha(body)].join(' ');
    return Buffer.concat([Buffer.from(`${header}\n`, 'latin1'), body, Buffer.from(fields.terminator ?? '\n', 'latin1')]);
}

/** The result of one stream delivered as one push, at every single split, and byte by byte. */
function everyWay(stream: Uint8Array): FrameResult[] {
    const results: FrameResult[] = [];
    const once = new VerdictFrameReader(RUN);
    once.push(stream);
    results.push(once.end());
    for (let split = 0; split <= stream.length; split++) {
        const reader = new VerdictFrameReader(RUN);
        reader.push(stream.subarray(0, split));
        reader.push(stream.subarray(split));
        results.push(reader.end());
    }
    const bytewise = new VerdictFrameReader(RUN);
    for (const byte of stream) bytewise.push(Uint8Array.of(byte));
    results.push(bytewise.end());
    return results;
}
const refusedEveryWay = (stream: Uint8Array, reason: FrameRefusal) => {
    for (const result of everyWay(stream)) expect(result).toEqual({ ok: false, reason });
};

function refusedOnByte(stream: Uint8Array, offset: number, reason: FrameRefusal) {
    const reader = new VerdictFrameReader(RUN);
    expect(reader.push(stream.subarray(0, offset))).toBeNull();
    expect(reader.push(stream.subarray(offset, offset + 1))).toBe(reason);
    expect(reader.push(stream.subarray(offset + 1))).toBe(reason);
    expect(reader.end()).toEqual({ ok: false, reason });
    refusedEveryWay(stream, reason);
}

test('the local run-ID pattern is the allocator’s, and the payload bound is the last-message bound', () => {
    expect(FRAME_RUN_ID.source).toBe(RUN_ID.source);
    expect(FRAME_RUN_ID.flags).toBe(RUN_ID.flags);
    expect(VERDICT_FRAME_LIMITS.payloadMaxBytes).toBe(LAST_MESSAGE_MAX_BYTES);
    for (const bad of ['', 'RUN', RUN.toUpperCase(), `${RUN} `, 7]) expect(() => new VerdictFrameReader(bad as string)).toThrow(TypeError);
});

test('one well-formed frame is accepted the same way however it arrives, including an empty payload', () => {
    for (const payload of ['{"run":"x"}', '']) {
        for (const result of everyWay(frame(payload))) expect(result).toEqual({ ok: true, payload: new Uint8Array(Buffer.from(payload)) });
    }
});

test('the largest payload is accepted and a declared length one byte over is a malformed header', () => {
    const largest = new Uint8Array(VERDICT_FRAME_LIMITS.payloadMaxBytes).fill(0x61);
    const reader = new VerdictFrameReader(RUN);
    expect(reader.push(frame(largest))).toBeNull();
    const result = reader.end();
    expect(result.ok && result.payload.length).toBe(VERDICT_FRAME_LIMITS.payloadMaxBytes);
    refusedEveryWay(frame('x', { length: String(VERDICT_FRAME_LIMITS.payloadMaxBytes + 1) }), 'malformed-header');
});

test('anything before the frame is not a frame', () => {
    refusedEveryWay(Buffer.concat([Buffer.from('[    0.000000] Booting Linux\n'), frame('x')]), 'not-a-frame');
    refusedEveryWay(Buffer.concat([Buffer.from(' '), frame('x')]), 'not-a-frame');
    refusedEveryWay(frame('x', { magic: 'overseer-guest-reslut' }), 'not-a-frame');
});

test('the header is at most 256 bytes including its newline, refused at the 257th', () => {
    const long = Buffer.from(`overseer-guest-result ${'a'.repeat(300)}`);
    const reader = new VerdictFrameReader(RUN);
    expect(reader.push(long.subarray(0, 256))).toBeNull();
    expect(reader.push(long.subarray(256, 257))).toBe('header-too-long');
    refusedEveryWay(long, 'header-too-long');
    // A newline in the 256th byte is validated, not refused for length.
    const exact = Buffer.from(`overseer-guest-result 1 ${RUN} 1 ${'a'.repeat(255 - 'overseer-guest-result 1  1 '.length - RUN.length)}\n`);
    expect(exact.length).toBe(256);
    refusedEveryWay(exact, 'malformed-header');
});

test('every header fault is a malformed header, and only a valid header can name the wrong run', () => {
    const faults: Parameters<typeof frame>[1][] = [
        { version: '2' }, { version: '01' }, { run: RUN.toUpperCase() }, { run: 'not-a-run' },
        { length: '01' }, { length: '-1' }, { length: '1.0' }, { length: '' }, { length: '99999999' },
        { digest: 'A'.repeat(64) }, { digest: 'a'.repeat(63) },
    ];
    for (const fields of faults) refusedEveryWay(frame('x', fields), 'malformed-header');
    refusedEveryWay(Buffer.from(`overseer-guest-result 1  ${RUN} 1 ${sha(Buffer.from('x'))}\nx\n`), 'malformed-header');
    refusedEveryWay(Buffer.from(`overseer-guest-result 1 ${RUN} 1 ${sha(Buffer.from('x'))} \nx\n`), 'malformed-header');
    refusedEveryWay(Buffer.concat([Buffer.from(`overseer-guest-result 1 ${RUN.slice(0, -1)}`), Buffer.of(0xe6), Buffer.from(` 1 ${sha(Buffer.from('x'))}\nx\n`)]), 'malformed-header');
    refusedEveryWay(frame('x', { run: OTHER }), 'wrong-run');
    // A foreign run with an excessive length is malformed first.
    const foreignOversized = frame('x', { run: OTHER, length: String(VERDICT_FRAME_LIMITS.payloadMaxBytes + 1) });
    refusedOnByte(foreignOversized, foreignOversized.indexOf(0x0a), 'malformed-header');
});

test('the terminator, the digest and any further byte are checked in that order', () => {
    refusedEveryWay(frame('x', { terminator: 'y' }), 'missing-terminator');
    const badTerminator = frame('x', { terminator: 'y', digest: 'b'.repeat(64) });
    refusedOnByte(badTerminator, badTerminator.length - 1, 'missing-terminator');
    const badDigest = frame('x', { digest: 'b'.repeat(64) });
    refusedOnByte(Buffer.concat([badDigest, Buffer.from('trailing')]), badDigest.length - 1, 'digest-mismatch');
    refusedEveryWay(Buffer.concat([frame('x'), frame('y')]), 'over-bound');
    refusedEveryWay(Buffer.concat([frame('x'), Buffer.from('\n')]), 'over-bound');
});

test('a stream that ends early is truncated, at every phase', () => {
    const whole = frame('{"a":1}');
    const header = whole.indexOf(0x0a) + 1;
    for (const cut of [0, 5, 'overseer-guest-result '.length + 3, header - 1, header, header + 3, whole.length - 1]) {
        const reader = new VerdictFrameReader(RUN);
        expect(reader.push(whole.subarray(0, cut))).toBeNull();
        expect(reader.end()).toEqual({ ok: false, reason: 'truncated' });
    }
});

test('the refusal comes on the deciding push, and later pushes and ends keep it', () => {
    const reader = new VerdictFrameReader(RUN);
    expect(reader.push(frame('x'))).toBeNull();
    expect(reader.push(Buffer.from('!'))).toBe('over-bound');
    expect(reader.push(Buffer.from('more'))).toBe('over-bound');
    expect(reader.end()).toEqual({ ok: false, reason: 'over-bound' });
    expect(reader.end()).toEqual({ ok: false, reason: 'over-bound' });

    const ended = new VerdictFrameReader(RUN);
    ended.push(frame('x'));
    expect(ended.end().ok).toBe(true);
    expect(ended.push(Buffer.from('late'))).toBeNull();
    expect(ended.end().ok).toBe(true);
});

test('a chunk that is not bytes is refused by phase, and an internal fault is contained', () => {
    const before = new VerdictFrameReader(RUN);
    expect(before.push('overseer-guest-result' as unknown as Uint8Array)).toBe('malformed-header');
    const after = new VerdictFrameReader(RUN);
    const whole = frame('xyz');
    after.push(whole.subarray(0, whole.indexOf(0x0a) + 1));
    expect(after.push([0x78] as unknown as Uint8Array)).toBe('over-bound');
    const faulty = new VerdictFrameReader(RUN);
    const trap = new Proxy(new Uint8Array(3), { get: (target, key, receiver) => { if (key === 'length') throw new Error('boom'); return Reflect.get(target, key, receiver); } });
    expect(faulty.push(trap)).toBe('reader-fault');
    expect(faulty.end()).toEqual({ ok: false, reason: 'reader-fault' });
});

test('the payload is the reader’s own copy: changing a pushed chunk or an earlier result changes nothing', () => {
    const stream = frame('payload');
    const reader = new VerdictFrameReader(RUN);
    reader.push(stream);
    stream.fill(0x21);
    const first = reader.end();
    expect(first.ok && Buffer.from(first.payload).toString()).toBe('payload');
    if (first.ok) first.payload.fill(0x23);
    const second = reader.end();
    expect(second.ok && Buffer.from(second.payload).toString()).toBe('payload');
    expect(second.ok && first.ok && second.payload.buffer !== first.payload.buffer && second.payload.buffer !== stream.buffer).toBe(true);
});
