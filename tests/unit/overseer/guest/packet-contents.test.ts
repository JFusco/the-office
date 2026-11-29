import { createHash } from 'node:crypto';
import { expect, test } from 'vitest';
import { readerPacketEntries } from '../../../../server/overseer/guest/packet-contents';
import { PACKET_LIMITS } from '../../../../server/overseer/guest/packet-image';
import { opinionPrompt, VERDICT_SCHEMA } from '../../../../server/overseer/stages/triage';
import { frozen, packetFor, sourcesFor, subjectRecord } from '../triage-world';

const text = (bytes: Uint8Array) => Buffer.from(bytes).toString('utf8');

test('the packet holds the identified evidence, the verdict schema and this input’s own prompt, byte for byte', () => {
    const input = frozen();
    const entries = readerPacketEntries(input, opinionPrompt(input));
    expect(entries.map(entry => entry.name)).toEqual(['evidence.json', 'provider-schema.json', 'prompt.txt']);
    expect(Buffer.from(entries[0].bytes).equals(Buffer.from(input.serialized, 'utf8'))).toBe(true);
    expect(text(entries[1].bytes)).toBe(VERDICT_SCHEMA);
    expect(text(entries[2].bytes)).toBe(opinionPrompt(input));
});

test("another input's prompt, or a prompt one byte different, is refused", () => {
    const a = frozen(), b = frozen(sourcesFor(packetFor([subjectRecord()], { revision: 2 })));
    expect(a.identity).not.toBe(b.identity);
    expect(() => readerPacketEntries(a, opinionPrompt(b))).toThrow("is not this input's opinion prompt");
    expect(() => readerPacketEntries(b, opinionPrompt(a))).toThrow("is not this input's opinion prompt");
    expect(() => readerPacketEntries(a, `${opinionPrompt(a)} `)).toThrow("is not this input's opinion prompt");
    expect(() => readerPacketEntries(a, 7 as unknown as string)).toThrow('must be text');
});

test('evidence that does not match its identity is refused', () => {
    const input = frozen();
    expect(() => readerPacketEntries({ ...input, identity: 'f'.repeat(64) }, opinionPrompt(input))).toThrow('does not match its identity');
    expect(() => readerPacketEntries({ ...input, serialized: `${input.serialized} ` }, opinionPrompt(input))).toThrow('does not match its identity');
    expect(() => readerPacketEntries({ ...input, serialized: 7 as unknown as string }, opinionPrompt(input))).toThrow('does not match its identity');
});

test('evidence exactly at the member cap is packaged; its prompt is then the only thing refused', () => {
    const serialized = 'a'.repeat(PACKET_LIMITS.entryMaxBytes);
    const identity = createHash('sha256').update(serialized, 'utf8').digest('hex');
    expect(() => readerPacketEntries({ serialized, identity }, 'prompt')).toThrow("is not this input's opinion prompt");
});

test('the cap is on UTF-8 bytes, not characters', () => {
    // Two bytes per character: fewer characters than the cap, more bytes.
    const serialized = 'é'.repeat(PACKET_LIMITS.entryMaxBytes / 2 + 1);
    expect(serialized.length).toBeLessThan(PACKET_LIMITS.entryMaxBytes);
    const identity = createHash('sha256').update(serialized, 'utf8').digest('hex');
    expect(() => readerPacketEntries({ serialized, identity }, 'prompt')).toThrow('evidence.json is over');
});
