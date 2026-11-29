import { createHash } from 'node:crypto';

/**
 * A reader's evidence packet as raw disk bytes (#789): a POSIX ustar archive of exactly three fixed
 * members, with fixed metadata, in a fixed order, so the bytes and their digest are determined by the
 * members alone. The guest attaches it as its read-only `packet` device and extracts it with a standard
 * tool; the host needs no filesystem tool to build it.
 */

export const PACKET_ENTRY_NAMES = Object.freeze(['evidence.json', 'provider-schema.json', 'prompt.txt'] as const);
export type PacketEntryName = typeof PACKET_ENTRY_NAMES[number];
export interface PacketEntry { readonly name: PacketEntryName; readonly bytes: Uint8Array }

/** Inclusive caps, refused rather than truncated: one member, and the whole image. */
export const PACKET_LIMITS = Object.freeze({ entryMaxBytes: 33_554_432, imageMaxBytes: 67_108_864 });

export interface PacketMember { readonly name: PacketEntryName; readonly size: number; readonly sha256: string }
export interface PacketImage { readonly bytes: Uint8Array; readonly sha256: string; readonly entries: readonly PacketMember[] }

/** A refused packet, naming the member, the entry list or the image at fault. */
export class PacketImageError extends Error {
    constructor(readonly at: string, reason: string) {
        super(`${at}: ${reason}`);
        this.name = 'PacketImageError';
    }
}

const BLOCK = 512;
const padded = (size: number) => BLOCK * Math.ceil(size / BLOCK);
/** Three headers, each member's data padded to a block, and two zero blocks: `2,560 + Σ B(size)`. */
export const packetImageSize = (sizes: readonly number[]) => sizes.length * BLOCK + sizes.reduce((sum, size) => sum + padded(size), 0) + 2 * BLOCK;

const sha256 = (bytes: Uint8Array) => createHash('sha256').update(bytes).digest('hex');

/** A NUL-terminated octal field of `width` bytes, `width - 1` zero-padded digits. */
function octal(header: Uint8Array, offset: number, width: number, value: number): void {
    const digits = value.toString(8).padStart(width - 1, '0');
    if (digits.length !== width - 1) throw new PacketImageError('image', `a header field cannot hold ${value}`);
    for (let index = 0; index < digits.length; index++) header[offset + index] = digits.charCodeAt(index);
    header[offset + width - 1] = 0;
}

function ascii(header: Uint8Array, offset: number, text: string): void {
    for (let index = 0; index < text.length; index++) header[offset + index] = text.charCodeAt(index);
}

/** The ustar header for one regular member: mode 0444, owner 0:0, mtime 0, no link, user, group or prefix. */
function memberHeader(name: PacketEntryName, size: number): Uint8Array {
    const header = new Uint8Array(BLOCK);
    ascii(header, 0, name);                  // name[100], NUL-padded
    octal(header, 100, 8, 0o444);            // mode
    octal(header, 108, 8, 0);                // uid
    octal(header, 116, 8, 0);                // gid
    octal(header, 124, 12, size);            // size
    octal(header, 136, 12, 0);               // mtime
    header[156] = 0x30;                      // typeflag '0': a regular file
    ascii(header, 257, 'ustar');             // magic "ustar\0"
    ascii(header, 263, '00');                // version
    octal(header, 329, 8, 0);                // devmajor
    octal(header, 337, 8, 0);                // devminor
    // The checksum: every header byte summed with its own eight bytes read as spaces.
    header.fill(0x20, 148, 156);
    let sum = 0;
    for (const byte of header) sum += byte;
    octal(header, 148, 7, sum);
    header[155] = 0x20;
    return header;
}

/**
 * The image for exactly the three fixed members, each once, given in any order. Every member must be
 * bytes within its cap, and the image within its own cap, checked before anything is allocated. The
 * result's bytes are a fresh array the caller owns; its digest identifies them as built.
 */
export function packetImage(entries: readonly PacketEntry[]): PacketImage {
    if (!Array.isArray(entries)) throw new PacketImageError('entries', 'must be an array of the packet members');
    const byName = new Map<PacketEntryName, Uint8Array>();
    entries.forEach((entry, index) => {
        if (typeof entry !== 'object' || entry === null) throw new PacketImageError(`entries[${index}]`, 'must be a packet member');
        const { name, bytes } = entry;
        if (!(PACKET_ENTRY_NAMES as readonly unknown[]).includes(name)) throw new PacketImageError(`entries[${index}]`, 'has an unknown packet member name');
        if (byName.has(name)) throw new PacketImageError(name, 'is listed more than once');
        if (!(bytes instanceof Uint8Array)) throw new PacketImageError(name, 'must be bytes');
        if (bytes.byteLength > PACKET_LIMITS.entryMaxBytes) throw new PacketImageError(name, `is ${bytes.byteLength} bytes, over the ${PACKET_LIMITS.entryMaxBytes}-byte member cap`);
        byName.set(name, bytes);
    });
    const missing = PACKET_ENTRY_NAMES.find(name => !byName.has(name));
    if (missing) throw new PacketImageError('entries', `has no ${missing}`);
    const members = PACKET_ENTRY_NAMES.map(name => ({ name, bytes: byName.get(name)! }));
    const size = packetImageSize(members.map(member => member.bytes.byteLength));
    if (size > PACKET_LIMITS.imageMaxBytes) throw new PacketImageError('image', `would be ${size} bytes, over the ${PACKET_LIMITS.imageMaxBytes}-byte image cap`);

    const image = new Uint8Array(size);
    const recorded: PacketMember[] = [];
    let offset = 0;
    for (const { name, bytes } of members) {
        image.set(memberHeader(name, bytes.byteLength), offset);
        offset += BLOCK;
        image.set(bytes, offset);
        recorded.push(Object.freeze({ name, size: bytes.byteLength, sha256: sha256(image.subarray(offset, offset + bytes.byteLength)) }));
        offset += padded(bytes.byteLength);
    }
    // The two zero end blocks are already zero.
    return Object.freeze({ bytes: image, sha256: sha256(image), entries: Object.freeze(recorded) });
}
