import { chmodSync, copyFileSync, mkdirSync, renameSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { harperGrant } from '../../../../server/knowledge/brain/harper-grant';
import { senderApproval, signedInput } from '../../../../server/knowledge/brain/harper-sender';
import { deliverRequest } from '../../../../server/knowledge/brain/harper-dispatch';
import type { command } from '../../../../server/workers/process';
import { fixture } from './harper-fixture';

const setting = 'OFFICE_HARPER_AUTHORITY_ROOT';
const files = ['harper-inbox.json', 'harper-sender.json', 'harper-sender.pk8'];

function external() {
    const f = fixture();
    const root = join(f.directory, 'authority');
    const project = join(root, f.store.project.id);
    mkdirSync(project, { recursive: true, mode: 0o700 });
    for (const file of files) copyFileSync(join(f.directory, file), join(project, file));
    // Deliberately retain a complete legacy authorization to detect fallback.
    expect(senderApproval(f.store)).toBeDefined();
    vi.stubEnv(setting, root);
    return { ...f, root, project };
}

test('a store under Git uses only its external project grants for staging, signing and readback', async () => {
    const { store, run, request, brain, receipt, effects, directory, project, root } = external();
    const checkout = join(directory, 'checkout');
    store.dataRoot = join(checkout, '.local', 'projects', store.project.id);
    mkdirSync(store.dataRoot, { recursive: true, mode: 0o700 });
    writeFileSync(join(checkout, '.git'), 'synthetic worktree');
    await run();
    const queued = request();
    expect(queued.sender.directory).toBe(project);
    const actions: string[] = [];
    const execute: typeof command = async (_, args, options) => {
        actions.push(args[1]);
        expect(options?.input).not.toContain(root);
        expect(options?.input).toContain('"signature"');
        return receipt(actions.length === 1 ? 'absent' : 'shadow');
    };
    await deliverRequest(store, brain.project, queued, () => true, execute);
    expect(actions).toEqual(['status', 'submit', 'status']);
    expect(effects()).toMatchObject([{ status: 'verified', receipt: 'shadow' }]);
    expect(JSON.stringify([effects(), store.state.events])).not.toContain(root);
});

test.each(['empty', 'relative', 'missing', 'alias', 'parent alias', 'project alias', 'noncanonical', 'checkout',
    'nested checkout', 'open root', 'open project', 'open grant', 'no grant', 'other project', 'escape'])(
    'an invalid external authority (%s) cannot stage or fall back to a valid local authorization', scenario => {
        const { store, root, project, directory } = external();
        const grant = join(project, files[0]);
        if (scenario === 'empty') vi.stubEnv(setting, '');
        if (scenario === 'relative') vi.stubEnv(setting, 'authority');
        if (scenario === 'missing') vi.stubEnv(setting, join(root, 'missing'));
        if (scenario === 'alias') { renameSync(root, root + '-real'); symlinkSync(root + '-real', root); }
        if (scenario === 'parent alias') {
            symlinkSync(directory, join(directory, 'alias'));
            vi.stubEnv(setting, join(directory, 'alias', 'authority'));
        }
        if (scenario === 'project alias') { renameSync(project, project + '-real'); symlinkSync(project + '-real', project); }
        if (scenario === 'noncanonical') vi.stubEnv(setting, root + '/./');
        if (scenario === 'checkout') writeFileSync(join(root, '.git'), 'checkout');
        if (scenario === 'nested checkout') mkdirSync(join(project, '.git'));
        if (scenario === 'open root') chmodSync(root, 0o750);
        if (scenario === 'open project') chmodSync(project, 0o755);
        if (scenario === 'open grant') chmodSync(grant, 0o644);
        if (scenario === 'no grant') unlinkSync(grant);
        if (scenario === 'other project') {
            store.project.id = 'brain';
            store.project.repository = 'JFusco/brain';
            renameSync(project, join(root, 'brain'));
        }
        if (scenario === 'escape') store.project.id = '../' + store.project.id;
        expect(harperGrant(store)).toBeUndefined();
        expect(senderApproval(store)).toBeUndefined();
    });

test('missing sender authorization allows only staging and later activation cannot send it', async () => {
    const { store, project, run, request, directory } = external();
    const sender = join(project, files[1]);
    unlinkSync(sender);
    expect(harperGrant(store)).toBeDefined();
    expect(senderApproval(store)).toBeUndefined();
    await run();
    expect(store.db.prepare('SELECT count(*) AS n FROM harper_inbox_requests').get()?.n).toBe(1);
    copyFileSync(join(directory, files[1]), sender);
    expect(senderApproval(store)).toBeDefined();
    expect(request()).toBeUndefined();
});

test('replacing the root with a link after authorization cannot expose a signer or launch', async () => {
    const { run, request, root } = external();
    await run();
    const { sender, requestId, lessonSha256 } = request();
    renameSync(root, root + '-real');
    symlinkSync(root + '-real', root);
    expect(() => signedInput(sender, 'status', requestId, lessonSha256)).toThrow();
    expect(request()).toBeUndefined();
});

test('switching between external and legacy grants cannot transfer a queued authorization', async () => {
    const { root, run, store, request } = external();
    await run();
    const { sender } = request();
    vi.stubEnv(setting, undefined);
    expect(senderApproval(store)?.grantId).toBe(sender.grantId);
    expect(request()).toBeUndefined();
    const replacement = root + '-new';
    renameSync(root, replacement);
    vi.stubEnv(setting, replacement);
    expect(senderApproval(store)?.grantId).toBe(sender.grantId);
    expect(request()).toBeUndefined();
});
