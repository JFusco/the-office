import { expect, test } from 'vitest';
import { packetImage } from '../../../../../server/overseer/guest/packet-image';

/**
 * The guest supervisor rebuilds each packet header exactly and compares (`reader_init.py`
 * `packet_members`). Its unit test builds these three members and expects this digest, so the two
 * builders cannot drift apart unnoticed (`test_reader_init.py` `PACKET_SHA256`).
 */
test('the host packet for the shared fixture has the digest the guest reader expects', () => {
    const image = packetImage([
        { name: 'evidence.json', bytes: Buffer.from('{"evidence":true}') },
        { name: 'provider-schema.json', bytes: Buffer.from('{"type":"object"}') },
        { name: 'prompt.txt', bytes: Buffer.from('Read the evidence. '.repeat(40)) },
    ]);
    expect(image.bytes.length).toBe(4608);
    expect(image.sha256).toBe('37127ebfa3daf4ba6978dee7f2c4a2a50ab31de0d6912b1285096df6162ad97d');
});
