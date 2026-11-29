/**
 * The binary packets inside one ASCII-armored OpenPGP public key block (RFC 9580 §6), for `gpgv`'s
 * dedicated keyring, which must be binary (#803). The armor checksum, when present, must match the
 * CRC-24 of the decoded bytes.
 */

export class ArmorError extends Error {
    constructor(readonly reason: string) {
        super(`OpenPGP armor ${reason}`);
        this.name = 'ArmorError';
    }
}

const BEGIN = '-----BEGIN PGP PUBLIC KEY BLOCK-----', END = '-----END PGP PUBLIC KEY BLOCK-----';

function crc24(bytes: Uint8Array): number {
    let crc = 0xb704ce;
    for (const byte of bytes) {
        crc ^= byte << 16;
        for (let bit = 0; bit < 8; bit++) {
            crc <<= 1;
            if (crc & 0x1000000) crc ^= 0x1864cfb;
        }
    }
    return crc & 0xffffff;
}

export function dearmorPublicKey(text: string): Buffer {
    const lines = text.replace(/\r\n/g, '\n').split('\n');
    const begin = lines.indexOf(BEGIN), end = lines.indexOf(END);
    if (begin < 0 || end < begin || lines.slice(end + 1).some(line => line.trim()) || lines.slice(0, begin).some(line => line.trim()))
        throw new ArmorError('must be exactly one public key block');
    const body = lines.slice(begin + 1, end);
    const blank = body.indexOf('');
    if (blank < 0) throw new ArmorError('has no blank line after its headers');
    if (body.slice(0, blank).some(line => !/^[A-Za-z]+: /.test(line))) throw new ArmorError('has a malformed header');
    let data = body.slice(blank + 1);
    let checksum: string | null = null;
    if (data.length && data[data.length - 1].startsWith('=')) { checksum = data[data.length - 1].slice(1); data = data.slice(0, -1); }
    const base64 = data.join('');
    if (!base64 || !/^[A-Za-z0-9+/]+={0,2}$/.test(base64) || base64.length % 4) throw new ArmorError('has malformed base64');
    const bytes = Buffer.from(base64, 'base64');
    if (checksum !== null) {
        if (!/^[A-Za-z0-9+/]{4}$/.test(checksum)) throw new ArmorError('has a malformed checksum');
        const expected = Buffer.from(checksum, 'base64').readUIntBE(0, 3);
        if (crc24(bytes) !== expected) throw new ArmorError('checksum does not match');
    }
    if (!(bytes[0] & 0x80)) throw new ArmorError('does not decode to an OpenPGP packet');
    return bytes;
}
