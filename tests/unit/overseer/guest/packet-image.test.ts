import { createHash } from 'node:crypto';
import { expect, test } from 'vitest';
import { PACKET_ENTRY_NAMES, PACKET_LIMITS, PacketImageError, packetImage, packetImageSize, type PacketEntry } from '../../../../server/overseer/guest/packet-image';

const sha = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');
const padded = (size: number) => 512 * Math.ceil(size / 512);
const entries = (evidence = 'evidence', schema = 'schema', prompt = 'prompt'): PacketEntry[] => [
    { name: 'evidence.json', bytes: Buffer.from(evidence) },
    { name: 'provider-schema.json', bytes: Buffer.from(schema) },
    { name: 'prompt.txt', bytes: Buffer.from(prompt) },
];

/** An independent ustar reader over standard field offsets; it checks every fixed field and the end of the archive. */
function readUstar(image: Uint8Array) {
    expect(image.length % 512).toBe(0);
    const text = (block: Uint8Array, from: number, to: number) => Buffer.from(block.subarray(from, to)).toString('latin1');
    const members: { name: string; bytes: Uint8Array }[] = [];
    let offset = 0;
    for (;;) {
        const header = image.subarray(offset, offset + 512);
        if (header.every(byte => byte === 0)) {
            expect(image.subarray(offset, offset + 1024).every(byte => byte === 0)).toBe(true);
            expect(offset + 1024).toBe(image.length);
            return members;
        }
        const field = (from: number, to: number) => text(header, from, to).replace(/\0+$/, '');
        expect(text(header, 257, 263)).toBe('ustar\0');
        expect(text(header, 263, 265)).toBe('00');
        expect(text(header, 100, 108)).toBe('0000444\0');
        expect(text(header, 108, 116)).toBe('0000000\0');
        expect(text(header, 116, 124)).toBe('0000000\0');
        expect(text(header, 136, 148)).toBe('00000000000\0');
        expect(text(header, 156, 157)).toBe('0');
        expect(text(header, 329, 337)).toBe('0000000\0');
        expect(text(header, 337, 345)).toBe('0000000\0');
        for (const [from, to] of [[157, 257], [265, 297], [297, 329], [345, 512]]) expect(header.subarray(from, to).every(byte => byte === 0)).toBe(true);
        const sizeText = text(header, 124, 135);
        expect(sizeText).toMatch(/^[0-7]{11}$/);
        expect(text(header, 135, 136)).toBe('\0');
        const size = parseInt(sizeText, 8);
        let sum = 0;
        header.forEach((byte, index) => { sum += index >= 148 && index < 156 ? 0x20 : byte; });
        expect(text(header, 148, 156)).toBe(`${sum.toString(8).padStart(6, '0')}\0 `);
        const data = image.subarray(offset + 512, offset + 512 + size);
        expect(image.subarray(offset + 512 + size, offset + 512 + padded(size)).every(byte => byte === 0)).toBe(true);
        members.push({ name: field(0, 100), bytes: data });
        offset += 512 + padded(size);
    }
}

function refusal(input: unknown): PacketImageError {
    try { packetImage(input as PacketEntry[]); }
    catch (error) { expect(error).toBeInstanceOf(PacketImageError); return error as PacketImageError; }
    throw new Error('expected a refusal');
}

test('the image is the three members in fixed order with fixed ustar metadata, whatever the input order', () => {
    const forward = packetImage(entries());
    const reversed = packetImage([...entries()].reverse());
    expect(Buffer.from(reversed.bytes).equals(Buffer.from(forward.bytes))).toBe(true);
    const members = readUstar(forward.bytes);
    expect(members.map(member => member.name)).toEqual([...PACKET_ENTRY_NAMES]);
    expect(members.map(member => Buffer.from(member.bytes).toString())).toEqual(['evidence', 'schema', 'prompt']);
    expect(forward.bytes.length).toBe(packetImageSize([8, 6, 6]));
    expect(forward.bytes.length).toBe(2560 + 3 * 512);
});

test('digests are of the image and of each member as stored, recomputed independently', () => {
    const image = packetImage(entries('a'.repeat(511), 'b'.repeat(512), 'c'.repeat(513)));
    expect(image.sha256).toBe(sha(image.bytes));
    const members = readUstar(image.bytes);
    expect(image.entries).toEqual(members.map(member => ({ name: member.name, size: member.bytes.length, sha256: sha(member.bytes) })));
    expect(image.entries.map(entry => entry.size)).toEqual([511, 512, 513]);
    expect(image.bytes.length).toBe(2560 + 512 + 512 + 1024);
});

test('only each byte view is copied, and the result is frozen and detached from its input', () => {
    const backing = Buffer.from('XXXevidenceYYY');
    const view = backing.subarray(3, 11);
    const input = entries();
    input[0] = { name: 'evidence.json', bytes: view };
    const image = packetImage(input);
    expect(Buffer.from(readUstar(image.bytes)[0].bytes).toString()).toBe('evidence');
    backing.fill(0x21);
    expect(Buffer.from(readUstar(image.bytes)[0].bytes).toString()).toBe('evidence');
    expect(Object.isFrozen(image)).toBe(true);
    expect(Object.isFrozen(image.entries)).toBe(true);
    expect(Object.isFrozen(image.entries[0])).toBe(true);
    expect(packetImage([{ name: 'evidence.json', bytes: new Uint8Array(0) }, ...entries().slice(1)]).entries[0].size).toBe(0);
});

test('the member set is exactly the three names, each once, each bytes', () => {
    expect(refusal('evidence').at).toBe('entries');
    expect(refusal({ length: 3 }).at).toBe('entries');
    expect(refusal(entries().slice(0, 2)).message).toMatch(/has no prompt.txt/);
    expect(refusal([...entries(), entries()[0]]).at).toBe('evidence.json');
    expect(refusal([...entries().slice(0, 2), { name: 'policy.json', bytes: Buffer.from('x') }]).at).toBe('entries[2]');
    expect(refusal([...entries().slice(0, 2), { name: Object.create(null), bytes: Buffer.from('x') }]).at).toBe('entries[2]');
    expect(refusal([null, ...entries().slice(1)]).at).toBe('entries[0]');
    for (const bytes of ['text', [1, 2, 3], new ArrayBuffer(3), null])
        expect(refusal([{ name: 'evidence.json', bytes }, ...entries().slice(1)]).at, String(bytes)).toBe('evidence.json');
});

test('a member at its cap is accepted and one byte more is refused', () => {
    const atCap = new Uint8Array(PACKET_LIMITS.entryMaxBytes);
    expect(packetImage([{ name: 'evidence.json', bytes: atCap }, ...entries().slice(1)]).entries[0].size).toBe(PACKET_LIMITS.entryMaxBytes);
    const over = refusal([{ name: 'evidence.json', bytes: new Uint8Array(PACKET_LIMITS.entryMaxBytes + 1) }, ...entries().slice(1)]);
    expect(over.at).toBe('evidence.json');
});

test('an image at its cap is accepted, and one block over is refused while every member stays legal', () => {
    const big = new Uint8Array(PACKET_LIMITS.entryMaxBytes), second = new Uint8Array(PACKET_LIMITS.entryMaxBytes - 3072);
    const atCap = packetImage([{ name: 'evidence.json', bytes: big }, { name: 'provider-schema.json', bytes: second }, { name: 'prompt.txt', bytes: new Uint8Array(512) }]);
    expect(atCap.bytes.length).toBe(PACKET_LIMITS.imageMaxBytes);
    const over = refusal([{ name: 'evidence.json', bytes: big }, { name: 'provider-schema.json', bytes: second }, { name: 'prompt.txt', bytes: new Uint8Array(513) }]);
    expect(over.at).toBe('image');
    expect(over.message).toMatch(new RegExp(`would be ${PACKET_LIMITS.imageMaxBytes + 512} bytes`));
});
