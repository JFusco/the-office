import { chmodSync, linkSync, lstatSync, mkdirSync, mkdtempSync, realpathSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { expect, onTestFinished, test, vi } from 'vitest';
import { pinnedPnpm } from '../../../server/overlord/pinned-pnpm';

const home = vi.hoisted(() => ({ path: '' }));
vi.mock('node:os', async importOriginal => ({ ...await importOriginal<typeof import('node:os')>(), homedir: () => home.path }));
const version = '12.26.0', pin = 'pnpm@' + version, sibling = version + '_tmp_123_0';

function installation(target?: string) {
    const dir = home.path = realpathSync(mkdtempSync(join(tmpdir(), 'office-pnpm-')));
    onTestFinished(() => { rmSync(dir, { recursive: true, force: true }); home.path = ''; });
    const root = join(dir, 'Library/pnpm/.tools/pnpm'), entry = join(root, version);
    if (target === 'absolute') target = join(root, sibling);
    const install = target ? resolve(root, target) : entry;
    const file = join(install, 'node_modules/pnpm/pnpm');
    mkdirSync(root, { recursive: true });
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, 'inert', { mode: 0o755 });
    if (target) symlinkSync(target, entry);
    return { dir, root, install, entry, file };
}

test.each(['direct', 'linked'])('returns the canonical %s executable without modifying its hard links', layout => {
    const { dir, entry, file } = installation(layout === 'linked' ? sibling : undefined);
    for (let i = 0; i < 4; i++) linkSync(file, join(dir, 'copy-' + i));
    expect(pinnedPnpm(pin)).toBe(file);
    expect(lstatSync(file).nlink).toBe(5);
    expect(lstatSync(entry).isSymbolicLink()).toBe(layout === 'linked');
});

test('requires a numeric exact pnpm version', () => {
    installation();
    for (const invalid of [null, 12, version, 'npm@' + version, 'pnpm@^' + version, pin + '-rc.1',
        'pnpm@12.26', 'pnpm@12.026.0', pin + '/..', pin + '+sha512.example', pin + '\n'])
        expect(() => pinnedPnpm(invalid)).toThrow('Exact pnpm pin missing');
});

test.each(['absolute', './' + sibling, '../' + sibling, 'nested/' + sibling, '12.26.1_tmp_123_0',
    version + '_tmp_123', sibling + '_extra', version + '_tmp_bad_0'])(
    'rejects a link to %s even when an executable exists', target => {
        const { entry, install } = installation(target);
        expect(realpathSync(entry)).toBe(install);
        expect(() => pinnedPnpm(pin)).toThrow();
    });

test.each(['tools', 'install', 'modules', 'package', 'file'])('rejects further aliases at %s', component => {
    const { root, install, file } = installation(sibling);
    const paths: Record<string,string> = { tools: root, install, modules: dirname(dirname(file)), package: dirname(file), file };
    const path = paths[component];
    renameSync(path, path + '-real');
    symlinkSync(path + '-real', path);
    expect(() => pinnedPnpm(pin)).toThrow();
});

test.each(['parent', 'install', 'modules', 'package', 'file', 'non-executable'])('rejects unsafe %s permissions', component => {
    const { root, install, file } = installation(sibling);
    const paths: Record<string,string> = { parent: root, install, modules: dirname(dirname(file)), package: dirname(file), file };
    if (component === 'non-executable') chmodSync(file, 0o644);
    else chmodSync(paths[component], 0o775);
    expect(() => pinnedPnpm(pin)).toThrow();
});
