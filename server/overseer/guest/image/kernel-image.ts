import { createHash } from 'node:crypto';
import { gunzipSync } from 'node:zlib';

/**
 * The uncompressed arm64 `Image` inside an EFI zboot kernel (#803). The guest launcher boots only an
 * uncompressed Image; Alpine's `linux-virt` ships the EFI zboot form (`EFI_ZBOOT=y`).
 *
 * The zboot header, from Linux's `drivers/firmware/efi/libstub/zboot-header.S`, is:
 * - "MZ" at 0, and "zimg" at 4;
 * - the payload's offset at 0x08 and its size at 0x0C, both little-endian;
 * - the codec name, NUL-terminated, at 0x18.
 *
 * Only `gzip` is accepted, the codec the admitted kernel declares. The payload is decompressed within a
 * bound, and the result must carry the arm64 Image magic "ARM\x64" at 0x38, with an image size at 0x10
 * that covers it. Anything else is refused.
 */

export const KERNEL_LIMITS = Object.freeze({ zbootMaxBytes: 134_217_728, imageMaxBytes: 268_435_456 });
export const ACCEPTED_CODEC = 'gzip';

export interface KernelImage { readonly bytes: Uint8Array; readonly sha256: string; readonly imageSize: number }

export class KernelImageError extends Error {
    constructor(readonly reason: string) {
        super(`The kernel ${reason}`);
        this.name = 'KernelImageError';
    }
}

const fault = (reason: string): never => { throw new KernelImageError(reason); };
const ARM64_MAGIC = 0x644d5241; // "ARM\x64", little-endian

/** The codec name the zboot header declares, read as NUL-terminated ASCII from 0x18. */
function codecName(buffer: Buffer): string {
    const end = buffer.indexOf(0, 0x18);
    if (end < 0 || end > 0x3c) return fault('codec name is not terminated within the header');
    const name = buffer.subarray(0x18, end).toString('ascii');
    if (!/^[a-z0-9]{1,16}$/.test(name)) return fault('codec name is malformed');
    return name;
}

export function kernelImage(zboot: Uint8Array, options: { imageMaxBytes?: number } = {}): KernelImage {
    const imageMax = options.imageMaxBytes ?? KERNEL_LIMITS.imageMaxBytes;
    if (!Number.isSafeInteger(imageMax) || imageMax < 0x40 || imageMax > KERNEL_LIMITS.imageMaxBytes) fault(`Image bound must be from 64 to ${KERNEL_LIMITS.imageMaxBytes}`);
    if (!(zboot instanceof Uint8Array)) fault('must be bytes');
    if (zboot.byteLength < 0x40 || zboot.byteLength > KERNEL_LIMITS.zbootMaxBytes) fault(`file must be from 64 to ${KERNEL_LIMITS.zbootMaxBytes} bytes`);
    const buffer = Buffer.from(zboot.buffer, zboot.byteOffset, zboot.byteLength);
    if (buffer[0] !== 0x4d || buffer[1] !== 0x5a) fault('is not a PE image (no MZ)');
    if (buffer.subarray(4, 8).toString('ascii') !== 'zimg') fault('is not an EFI zboot image (no zimg)');
    const codec = codecName(buffer);
    if (codec !== ACCEPTED_CODEC) fault(`declares the ${codec} codec, not ${ACCEPTED_CODEC}`);
    const offset = buffer.readUInt32LE(0x08), size = buffer.readUInt32LE(0x0c);
    if (offset < 0x40 || size === 0 || offset + size > buffer.length) fault('payload lies outside the file');

    let image: Buffer;
    try { image = gunzipSync(buffer.subarray(offset, offset + size), { maxOutputLength: imageMax }); }
    catch (cause) { throw Object.assign(new KernelImageError(`payload does not decompress within ${imageMax} bytes`), { cause }); }

    if (image.length < 0x40) fault('Image is shorter than its header');
    if (image.readUInt32LE(0x38) !== ARM64_MAGIC) fault('Image is not an arm64 Image (no ARM\\x64 magic)');
    const imageSize = Number(image.readBigUInt64LE(0x10));
    if (!Number.isSafeInteger(imageSize) || imageSize < image.length || imageSize > imageMax)
        fault(`Image declares an effective size of ${imageSize}, which does not cover its ${image.length} bytes within the bound`);
    const bytes = new Uint8Array(image);
    return Object.freeze({ bytes, sha256: createHash('sha256').update(bytes).digest('hex'), imageSize });
}
