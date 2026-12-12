import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { rotationCommand } from '../../../../server/release/retention/rotation-command';
import { fixture } from './fixture';

test('rotation accepts only an explicit operation with a separate digest and refuses an unreadable decision', () => {
    const { root, add, hash } = fixture();
    const { db } = add(1);
    const print = vi.fn(), fail = vi.fn();
    const run = (verb: string, ...args: string[]) => rotationCommand(root, verb, args, print, fail);
    const input = join(root, 'decision.json');
    writeFileSync(input, '{"forged":true}');
    expect(run('backup-rotate', '--review', input)).toBe(2);
    expect(run('backup-rotate', '--review', input, '--approved-sha256', hash, '--auto')).toBe(2);
    expect(run('backup-recover', '--remove')).toBe(2);
    expect(run('backup-rotate', '--review', input, '--approved-sha256', hash)).toBe(1);
    expect(existsSync(db)).toBe(true);
    expect(existsSync(join(root, 'backup-rotation'))).toBe(false);
    expect(print).not.toHaveBeenCalled();
    expect(JSON.stringify(fail.mock.calls)).not.toContain(root);
});
