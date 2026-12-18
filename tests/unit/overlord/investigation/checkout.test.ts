import { existsSync, realpathSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { checkout } from '../../../../server/overlord/investigation/checkout';
import type { command } from '../../../../server/workers/process';
import { stopped } from '../recovery-fixture';

const tip = 'd'.repeat(40), parent = 'a'.repeat(40);

test('project imports only two filtered revisions under isolation and publishes the directory after the tip', async () => {
    const dir = realpathSync(stopped().dir);
    const run = vi.fn<typeof command>(async (_, args, options) => {
        if (args[0] === 'rev-list') return tip + '\n' + parent + '\n';
        writeFileSync(options!.stdoutPath!, 'isolated', { flag: 'wx' });
        return '';
    });
    const unpack = vi.fn(async (script: string, path: string) => {
        expect(existsSync(path)).toBe(true);
        expect(script).toContain('git fast-import --quiet --done');
        expect(script).not.toContain(dir);
        return '';
    });
    await checkout(dir, 'project', dir, tip, run, unpack);
    expect(run.mock.calls[0][1].slice(0, 4)).toEqual(['rev-list','--first-parent','--max-count=2',tip]);
    expect(run.mock.calls.slice(1).map(([, args]) => args[2])).toEqual([parent, tip]);
    for (const [bin, args, opts] of run.mock.calls) {
        expect(bin).toBe('git');
        expect(opts).toMatchObject({ readOnly: true, env: { GIT_ALLOW_PROTOCOL: '' } });
        expect(args).toContain(':(exclude,icase,glob)**/.env*');
        expect(args).toContain(':(exclude,icase,glob)**/.local/**');
        if (opts?.stdoutPath) expect(existsSync(opts.stdoutPath)).toBe(false);
    }
    const [[before], [after]] = unpack.mock.calls;
    expect(before).toContain('git init --template=');
    expect(before).not.toContain('mv project-checkout project');
    expect(after).toContain('mv project-checkout project');
});

test('no revision from untrusted text reaches a shell and failed imports discard the staging archive', async () => {
    const dir = realpathSync(stopped().dir);
    const unpack = vi.fn(async () => { throw Error('import failed'); });
    await expect(checkout(dir, 'project', dir, tip, async () => 'not a hash', unpack)).rejects.toThrow('Unverified');
    expect(unpack).not.toHaveBeenCalled();
    await expect(checkout(dir, 'project', dir, tip, async (_, args, options) => {
        if (args[0] === 'rev-list') return tip;
        writeFileSync(options!.stdoutPath!, 'isolated', {flag:'wx'});
        return '';
    }, unpack)).rejects.toThrow('import failed');
    expect(existsSync(join(dir, 'project-0.tar'))).toBe(false);
});
