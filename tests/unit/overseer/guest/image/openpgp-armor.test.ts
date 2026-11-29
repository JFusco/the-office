import { expect, test } from 'vitest';
import { ArmorError, dearmorPublicKey } from '../../../../../server/overseer/guest/image/openpgp-armor';

/** An independent CRC-24 (RFC 9580 §6.1), bit by bit from the polynomial. */
function crc24(bytes: Uint8Array): number {
    let crc = 0xb704ce;
    for (const byte of bytes) for (let bit = 7; bit >= 0; bit--) {
        const top = ((crc >> 23) & 1) ^ ((byte >> bit) & 1);
        crc = (crc << 1) & 0xffffff;
        if (top) crc ^= 0x864cfb;
    }
    return crc;
}

const PACKETS = Buffer.concat([Buffer.from([0x99, 0x00, 0x05]), Buffer.from('hello'), Buffer.from([0xb4, 0x03]), Buffer.from('uid')]);
function armor(bytes: Buffer, { checksum = true, headers = ['Comment: synthetic'], lineLength = 64 } = {}): string {
    const base64 = bytes.toString('base64');
    const lines = base64.match(new RegExp(`.{1,${lineLength}}`, 'g')) ?? [];
    const crc = Buffer.alloc(3);
    crc.writeUIntBE(crc24(bytes), 0, 3);
    return ['-----BEGIN PGP PUBLIC KEY BLOCK-----', ...headers, '', ...lines, ...(checksum ? [`=${crc.toString('base64')}`] : []), '-----END PGP PUBLIC KEY BLOCK-----', ''].join('\n');
}

test('one armored key block decodes to its packets, with or without a matching checksum', () => {
    expect(dearmorPublicKey(armor(PACKETS))).toEqual(PACKETS);
    expect(dearmorPublicKey(armor(PACKETS, { checksum: false, headers: [] }))).toEqual(PACKETS);
    expect(dearmorPublicKey(armor(PACKETS, { lineLength: 4 }).replace(/\n/g, '\r\n'))).toEqual(PACKETS);
    const long = Buffer.concat([Buffer.from([0x99, 0x01, 0x00]), Buffer.alloc(256, 0x41)]);
    expect(dearmorPublicKey(armor(long))).toEqual(long);
});

test('anything else is refused', () => {
    const refused = (text: string, reason: RegExp) => {
        expect(() => dearmorPublicKey(text)).toThrow(ArmorError);
        expect(() => dearmorPublicKey(text)).toThrow(reason);
    };
    const good = armor(PACKETS);
    refused(good.replace('PUBLIC KEY BLOCK-----\n', 'SIGNATURE-----\n'), /exactly one public key block/);
    refused(`${good}${good}`, /exactly one public key block/);
    refused(`junk\n${good}`, /exactly one public key block/);
    refused(good.replace('\n\n', '\n'), /has no blank line after its headers/);
    refused(good.replace('Comment: synthetic', 'not a header'), /malformed header/);
    refused(good.replace(/\n=.{4}\n/, '\n=AAAA\n'), /checksum does not match/);
    refused(good.replace(/\n=.{4}\n/, '\n=AA\n'), /malformed checksum/);
    refused(armor(PACKETS).replace(PACKETS.toString('base64').slice(0, 4), '!!!!'), /malformed base64/);
    refused(armor(Buffer.from('plain text bytes')), /does not decode to an OpenPGP packet/);
    refused(armor(Buffer.alloc(0), { checksum: false }), /malformed base64/);
});
