import { chmodSync, linkSync, realpathSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { receiverPath, installedNode } from '../../../../server/knowledge/brain/harper-release';
import { senderApproval } from '../../../../server/knowledge/brain/harper-sender';
import { fixture } from './harper-fixture';

test.each(['destination', 'pin', 'entry', 'module', 'settings', 'extra', 'symlink', 'link', 'permissions', 'checkout'])(
    'only the complete approved release can run, reject %s drift', mode => {
        const { store, config: { release }, brain } = fixture();
        const sender = senderApproval(store)!;
        const entry = join(release, 'receiver.mjs');
        const path = () => receiverPath(sender, brain.project);
        expect(path()).toEqual({ cwd: release, entry, node: realpathSync(process.execPath) });
        if (mode === 'destination') brain.project.repo = store.dataRoot;
        if (mode === 'pin') sender.releaseSha256 = 'f'.repeat(64);
        if (mode === 'entry') writeFileSync(entry, 'changed');
        if (mode === 'module') writeFileSync(join(release, 'scripts/lib/leaf/paths.mjs'), 'changed');
        if (mode === 'settings') writeFileSync(join(release, 'settings.json'), '{"changed":true}');
        if (mode === 'extra') writeFileSync(join(release, 'default.mjs'), 'extra');
        if (mode === 'symlink') { unlinkSync(entry); symlinkSync(join(release, 'scripts/lib/leaf/paths.mjs'), entry); }
        if (mode === 'link') linkSync(entry, join(store.dataRoot, 'duplicate'));
        if (mode === 'permissions') chmodSync(join(release, 'scripts/lib'), 0o755);
        if (mode === 'checkout') writeFileSync(join(store.dataRoot, '.git'), 'checkout');
        expect(path).toThrow();
    });

test('require native supported Office Node and a private release parent', () => {
    for (const version of [{ node: '24.14.9' }, { node: '25.0.0' }, { electron: '40' }, { bun: '1' }])
        expect(() => installedNode({ execPath: process.execPath, release: process.release, versions: { ...process.versions, ...version } })).toThrow();
    const { store, brain } = fixture();
    const sender = senderApproval(store)!;
    chmodSync(store.dataRoot, 0o755);
    expect(() => receiverPath(sender, brain.project)).toThrow();
});
