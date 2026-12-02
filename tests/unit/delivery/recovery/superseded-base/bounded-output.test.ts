import { expect, test } from 'vitest';
import { boundedOutput } from '../../../../../server/delivery/recovery/superseded-base/bounded-output';
import { spawnCommand } from '../../../../../server/workers/spawn-command';
import type { Execute } from '../../../../../server/delivery/publication/original-git';

test.each([128 * 1024, 2 * 1024 * 1024])('stops the actual buffered child at the inspection limit (%s bytes)', async limit => {
    let aborted = false;
    const execute: Execute = (program, args, options) => {
        options?.signal?.addEventListener('abort', () => { aborted = true; }, { once: true });
        expect(options?.stdoutPath).toBeUndefined();
        return spawnCommand(program, args, options);
    };
    const options = { readOnly: true, timeout: 5_000 };
    expect(await boundedOutput(execute, process.execPath, ['-e', "process.stdout.write('proof')"], options, limit)).toBe('proof');
    await expect(boundedOutput(execute, process.execPath, ['-e', "setInterval(() => process.stdout.write('x'.repeat(65536)), 3)"],
        options, limit)).rejects.toThrow();
    expect(aborted).toBe(true);
});
