import { gzipSync } from 'node:zlib';

/** Deterministic regular-file npm archive for isolated tests. Keys are package-relative. */
export function fixtureTarball(files: Record<string, { bytes: Uint8Array; mode?: number }>): Buffer {
    const entries = Object.keys(files).sort().map(path => fixtureTarEntry(`package/${path}`, files[path].bytes, { mode: files[path].mode }));
    return gzipSync(Buffer.concat([...entries, Buffer.alloc(1024)]));
}

/** Build test entries, including metadata or unsupported entry kinds for negative cases. */
export function fixtureTarEntry(path: string, bytes: Uint8Array, options: { mode?: number; type?: string; prefix?: string; link?: string } = {}): Buffer {
    const header = Buffer.alloc(512);
    field(header, path, 0, 100);
    field(header, octal(options.mode ?? 0o644, 7), 100, 8);
    field(header, octal(0, 7), 108, 8);
    field(header, octal(0, 7), 116, 8);
    field(header, octal(bytes.length, 11), 124, 12);
    field(header, octal(0, 11), 136, 12);
    header.fill(0x20, 148, 156);
    field(header, options.type ?? '0', 156, 1);
    field(header, options.link ?? '', 157, 100);
    field(header, 'ustar\0' + '00', 257, 8);
    field(header, options.prefix ?? '', 345, 155);
    field(header, octal(header.reduce((sum, byte) => sum + byte, 0), 6) + '\0 ', 148, 8);
    return Buffer.concat([header, bytes, Buffer.alloc((512 - bytes.length % 512) % 512)]);
}

const octal = (value: number, width: number) => value.toString(8).padStart(width, '0');

function field(header: Buffer, value: string, start: number, width: number) {
    const written = header.write(value, start, width, 'utf8');
    if (written !== Buffer.byteLength(value)) throw new Error('Synthetic tar entry field is too long');
}
