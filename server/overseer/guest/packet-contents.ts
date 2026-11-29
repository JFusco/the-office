import { createHash } from 'node:crypto';
import { opinionPrompt, VERDICT_SCHEMA, type FrozenInput } from '../stages/triage';
import { PACKET_LIMITS, type PacketEntry } from './packet-image';

/**
 * What a reader's packet holds (#789): the frozen evidence, checked against its identity exactly as
 * `prepareReaderInput` checks it, the verdict schema, and the prompt the reader is given, which must be
 * this input's own opinion prompt. A guest has no host stdin, so the prompt travels in the packet.
 */
export function readerPacketEntries(input: FrozenInput, prompt: string): PacketEntry[] {
    const serialized = input.serialized, identity = input.identity;
    if (typeof serialized !== 'string' || typeof identity !== 'string'
        || createHash('sha256').update(serialized, 'utf8').digest('hex') !== identity)
        throw new Error('The frozen evidence does not match its identity; refusing to package it');
    if (typeof prompt !== 'string') throw new Error('The reader prompt must be text');
    const texts: [PacketEntry['name'], string][] = [['evidence.json', serialized], ['provider-schema.json', VERDICT_SCHEMA], ['prompt.txt', prompt]];
    for (const [name, text] of texts)
        if (Buffer.byteLength(text, 'utf8') > PACKET_LIMITS.entryMaxBytes)
            throw new Error(`${name} is over the ${PACKET_LIMITS.entryMaxBytes}-byte packet member cap; refusing to package it`);
    if (prompt !== opinionPrompt({ serialized, identity })) throw new Error("The prompt is not this input's opinion prompt; refusing to package it");
    return texts.map(([name, text]) => ({ name, bytes: Buffer.from(text, 'utf8') }));
}
