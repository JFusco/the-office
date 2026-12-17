import { realpathSync, symlinkSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { experiment, privateFolder, snapshot } from '../../../../server/overlord/investigation/workspace';
import { command } from '../../../../server/workers/process';
import { stopped } from '../recovery-fixture';

test('trusted source archive stays outside the tool root and extraction uses the same sandbox', async () => {
    const { dir: path, commit } = stopped();
    const dir = realpathSync(path);
    const run = vi.fn<typeof command>(async () => commit);
    expect(await snapshot(dir, 'office', dir, commit, run)).toBe(commit);
    const cwd = privateFolder(dir, 'work');
    await experiment(cwd, 'echo ok', run);
    const [program, args, options] = run.mock.calls[3];
    expect(program).toBe('/usr/bin/sandbox-exec');
    expect(args[1]).toContain('(deny network*)');
    expect(args[1]).not.toContain('.tar');
    expect(args.slice(-3)).toEqual(['/bin/sh','-c','echo ok']);
    expect(options?.replaceEnv?.HOME).toBe(cwd);
    expect(options?.terminateStragglers).toBe(true);
    symlinkSync(cwd, join(dir, 'alias'));
    expect(() => privateFolder(dir, 'alias')).toThrow();
    await expect(snapshot(dir, 'office', dir, '--config', run)).rejects.toThrow();
});
