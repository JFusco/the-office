import { createHash } from 'node:crypto';

export type FixtureIndexedFiles = Record<string, { bytes: Uint8Array; mode?: number }>;
const sha512 = (bytes: Uint8Array) => createHash('sha512').update(bytes).digest('hex');
function text(value: string) {
    const bytes = Buffer.from(value);
    return Buffer.concat([Buffer.from(bytes.length < 32 ? [0xa0 + bytes.length] : [0xd9, bytes.length]), bytes]);
}
function record(id: number, keys: string[]) {
    return Buffer.concat([Buffer.from([0xd4, 0x72, id, 0x90 + keys.length]), ...keys.map(text)]);
}
function integer(value: number) {
    const bytes = Buffer.alloc(3);
    bytes[0] = 0xcd;
    bytes.writeUInt16BE(value, 1);
    return bytes;
}

/** Emits the inline record markers and file fields used by pnpm 11's stock msgpackr SQLite rows. */
export function fixturePnpmIndex(files: FixtureIndexedFiles, options: { prebuilt?: boolean; build?: boolean; packageName?: string; version?: string } = {}) {
    const manifest = Buffer.concat([record(0x41, ['version', 'name']), text(options.version ?? '1.0.0'), text(options.packageName ?? 'fixture')]);
    const fileParts = Object.entries(files).flatMap(([path, file], i) => [
        text(path), i ? Buffer.from([0x42]) : record(0x42, ['checkedAt', 'digest', 'mode', 'size']),
        integer(1000), text(sha512(file.bytes)), integer(file.mode ?? 0o644), integer(file.bytes.length),
    ]);
    return Buffer.concat([
        record(0x40, ['requiresBuild', 'manifest', 'algo', 'files', ...(options.prebuilt ? ['sideEffects'] : [])]),
        Buffer.from([options.build ? 0xc3 : 0xc2]), manifest, text('sha512'), Buffer.from([0x80 + Object.keys(files).length]), ...fileParts,
        ...(options.prebuilt ? [Buffer.from([0x80])] : []),
    ]);
}
