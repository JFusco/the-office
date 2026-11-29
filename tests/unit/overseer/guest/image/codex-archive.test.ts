import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { expect, test } from 'vitest';
import { archiveExecutable } from '../../../../../server/overseer/guest/image/codex-archive';
import { tarSegment, type TarSpec } from './apk-world';

const archive = (specs: TarSpec[]) => Buffer.concat([gzipSync(tarSegment(specs)), Buffer.alloc(0)]);
const NAME = 'codex-aarch64-unknown-linux-musl';

test('the single executable is extracted with its digest and mode', () => {
    const body = Buffer.from('\x7fELF synthetic codex');
    const result = archiveExecutable(archive([{ path: NAME, mode: 0o755, data: body }]), NAME);
    expect(result).toEqual({ member: NAME, bytes: body, sha256: createHash('sha256').update(body).digest('hex'), mode: 0o755 });
    // GNU tar pads the archive with zero records after the end marker.
    const padded = gzipSync(Buffer.concat([tarSegment([{ path: NAME, mode: 0o755, data: body }]), Buffer.alloc(8192)]));
    expect(archiveExecutable(padded, NAME).sha256).toBe(result.sha256);
});

test('any other archive shape is refused', () => {
    expect(() => archiveExecutable(archive([{ path: 'other', mode: 0o755, data: 'x' }]), NAME)).toThrow(/exactly the regular file/);
    expect(() => archiveExecutable(archive([{ path: NAME, type: '5', mode: 0o755 }]), NAME)).toThrow(/exactly the regular file/);
    expect(() => archiveExecutable(archive([{ path: NAME, mode: 0o644, data: 'x' }]), NAME)).toThrow(/is not executable/);
    expect(() => archiveExecutable(archive([{ path: NAME, mode: 0o755, data: 'x' }, { path: 'second', data: 'y' }]), NAME)).toThrow(/exceed 1 entries/);
    expect(() => archiveExecutable(archive([]), NAME)).toThrow(/exactly the regular file/);
    const two = Buffer.concat([gzipSync(tarSegment([{ path: NAME, mode: 0o755, data: 'x' }])), gzipSync(Buffer.alloc(1024))]);
    expect(() => archiveExecutable(two, NAME)).toThrow(/would exceed 1 members/);
});
