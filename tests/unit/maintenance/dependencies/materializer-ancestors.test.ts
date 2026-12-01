import { mkdirSync, mkdtempSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, resolve } from 'node:path';
import { expect, it } from 'vitest';
import { materializerAncestors, verifyMaterializerAncestors } from '../../../../server/maintenance/dependencies/materializer-ancestors';

it('enumerates only literal parents of the declared files and directories and requires a physical path', () => {
    const root = realpathSync(mkdtempSync(resolve(tmpdir(), 'materialize-parents-')));
    try {
        const dir = resolve(root, 'workspace'), files = resolve(root, 'tools/bin');
        mkdirSync(dir); mkdirSync(files, { recursive: true });
        writeFileSync(resolve(files, 'pnpm'), 'pinned');
        const parents = materializerAncestors([dir], [resolve(files, 'pnpm')]);
        expect(parents).toEqual(expect.arrayContaining(['/', dirname(root), root, resolve(root, 'tools'), files]));
        expect(parents).not.toContain(dir);
        verifyMaterializerAncestors(parents);
        const alias = resolve(root, 'alias');
        symlinkSync(files, alias);
        expect(() => verifyMaterializerAncestors(materializerAncestors([], [resolve(alias, 'pnpm')]))).toThrow(/redirected/);
    } finally { rmSync(root, { recursive: true, force: true }); }
});
it.each(['/', '/System', '/System/Library', '/usr', '/usr/lib', '/usr/share', '/usr/share/subdir'])(
    'rejects an unapproved recursive system read at %s', root => {
        expect(() => materializerAncestors([root], ['/tool/file'])).toThrow(/system read subtree/);
    });
