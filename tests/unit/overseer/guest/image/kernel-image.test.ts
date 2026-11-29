import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { expect, test } from 'vitest';
import { KERNEL_LIMITS, kernelImage, KernelImageError } from '../../../../../server/overseer/guest/image/kernel-image';

/** A synthetic arm64 Image: a 64-byte header with the magic at 0x38 and image_size at 0x10, then a body. */
function arm64Image(bodyBytes = 4096, imageSize?: number, magic = 0x644d5241): Buffer {
    const image = Buffer.alloc(0x40 + bodyBytes, 0x5a);
    image.fill(0, 0, 0x40);
    image.writeBigUInt64LE(BigInt(imageSize ?? image.length + 65536), 0x10);
    image.writeUInt32LE(magic, 0x38);
    return image;
}

/** A synthetic EFI zboot wrapper, laid out as Linux's zboot-header.S lays it out. */
function zboot(payload: Buffer, { codec = 'gzip', magic = 'zimg', mz = true, offset, size }: { codec?: string; magic?: string; mz?: boolean; offset?: number; size?: number } = {}): Buffer {
    const header = Buffer.alloc(0x200);
    if (mz) { header[0] = 0x4d; header[1] = 0x5a; }
    header.write(magic, 4, 'ascii');
    header.writeUInt32LE(offset ?? header.length, 0x08);
    header.writeUInt32LE(size ?? payload.length, 0x0c);
    header.write(`${codec}\0`, 0x18, 'ascii');
    header.writeUInt32LE(0x80, 0x3c);
    return Buffer.concat([header, payload]);
}

const refused = (bytes: Uint8Array, reason: RegExp) => {
    expect(() => kernelImage(bytes)).toThrow(KernelImageError);
    expect(() => kernelImage(bytes)).toThrow(reason);
};

test('a gzip zboot unwraps to the exact arm64 Image, digested', () => {
    const image = arm64Image();
    const result = kernelImage(zboot(gzipSync(image)));
    expect(Buffer.from(result.bytes).equals(image)).toBe(true);
    expect(result.sha256).toBe(createHash('sha256').update(image).digest('hex'));
    expect(result.imageSize).toBe(image.length + 65536);
    expect(Object.isFrozen(result)).toBe(true);
    // An image_size exactly covering the file is accepted.
    const exact = arm64Image(100, 0x40 + 100);
    expect(kernelImage(zboot(gzipSync(exact))).imageSize).toBe(exact.length);
});

test('the wrapper must be a PE zboot declaring gzip, with its payload inside the file', () => {
    const payload = gzipSync(arm64Image());
    refused(zboot(payload, { mz: false }), /no MZ/);
    refused(zboot(payload, { magic: 'zimx' }), /no zimg/);
    refused(zboot(payload, { codec: 'zstd' }), /declares the zstd codec, not gzip/);
    refused(zboot(payload, { codec: 'lz4' }), /declares the lz4 codec/);
    refused(zboot(payload, { codec: 'GZ IP' }), /codec name is malformed/);
    refused(zboot(payload, { offset: 0x20 }), /payload lies outside/);
    refused(zboot(payload, { size: 0 }), /payload lies outside/);
    refused(zboot(payload, { size: payload.length + 1 }), /payload lies outside/);
    refused(new Uint8Array(0x3f), /from 64 to/);
    refused('kernel' as never, /must be bytes/);
    const unterminated = zboot(payload);
    unterminated.fill(0x61, 0x18, 0x40);
    refused(unterminated, /not terminated/);
});

test('the payload must decompress within its bound into an arm64 Image whose size covers it', () => {
    refused(zboot(Buffer.from('not gzip at all')), /does not decompress/);
    const truncated = gzipSync(arm64Image());
    refused(zboot(truncated.subarray(0, truncated.length - 20)), /does not decompress/);
    refused(zboot(gzipSync(Buffer.alloc(0x20))), /shorter than its header/);
    refused(zboot(gzipSync(arm64Image(4096, undefined, 0x12345678))), /not an arm64 Image/);
    refused(zboot(gzipSync(arm64Image(4096, 100))), /does not cover/);
    refused(zboot(gzipSync(arm64Image(4096, KERNEL_LIMITS.imageMaxBytes + 1))), /does not cover/);
});

test('a decompression bomb is cut off at the Image bound, which itself is bounded', () => {
    const image = arm64Image(8192, 0x40 + 8192);
    expect(kernelImage(zboot(gzipSync(image)), { imageMaxBytes: image.length }).bytes.length).toBe(image.length);
    expect(() => kernelImage(zboot(gzipSync(image)), { imageMaxBytes: image.length - 1 })).toThrow(/does not decompress within/);
    expect(() => kernelImage(zboot(gzipSync(Buffer.alloc(1_000_000))), { imageMaxBytes: 65_536 })).toThrow(/does not decompress within 65536/);
    for (const imageMaxBytes of [0, 63, KERNEL_LIMITS.imageMaxBytes + 1, 1.5])
        expect(() => kernelImage(zboot(gzipSync(image)), { imageMaxBytes }), String(imageMaxBytes)).toThrow(/Image bound must be/);
});
