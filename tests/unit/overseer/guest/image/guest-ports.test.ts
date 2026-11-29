import { expect, test } from 'vitest';
import { cpioNewc, type CpioEntry } from '../../../../../server/overseer/guest/image/cpio-newc';

/**
 * The builder guest writes `initrd.cpio` with `cpio_newc.py`, a port of `cpio-newc.ts`. Its unit test
 * (`test_guest_ports.py`) builds this fixture and expects these digests, so the two writers cannot
 * drift apart unnoticed.
 */
const FIXTURE: CpioEntry[] = [
    { type: 'directory', path: 'bin', mode: 0o755 }, { type: 'file', path: 'bin/tool', mode: 0o755, bytes: Buffer.from('#!/bin/sh\necho tool\n') },
    { type: 'symlink', path: 'bin/sh', target: 'busybox' }, { type: 'directory', path: 'bin-extra', mode: 0o700 },
    { type: 'file', path: 'init', mode: 0o700, bytes: Buffer.alloc(513, 7) },
    { type: 'directory', path: 'étc', mode: 0o1777 }, { type: 'file', path: 'étc/empty', mode: 0o644, bytes: Buffer.alloc(0) },
];

test('the shared fixture has the digests the guest port expects', () => {
    expect(cpioNewc(FIXTURE)).toMatchObject({ sha256: 'ff7ca2b2392e6f4a703d0a0c8d3a47af0c7e6babd1ffc70dbbd14ebc6d52f412', entries: 7 });
    expect(cpioNewc(FIXTURE, { alignTo: 512 }).sha256).toBe('dc5e332824e2f55a4a00429869e1931fa71522006e3b685740628c5052221ed4');
    expect(cpioNewc(FIXTURE).bytes.length).toBe(1500);
});
