import { mkdirSync, readdirSync, renameSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { previewRetention } from '../../../../server/release/retention/preview';
import { fixture } from './fixture';

const now = new Date('2026-12-12T12:00:00Z');

test('an interrupted staging step or remaining lock guard blocks the preview, including metadata drift', () => {
    const { root, backups, add } = fixture(), { db, file, data, operation } = add(1);
    const staging = '.staging-' + operation;
    const staged = join(backups, staging);
    const stagedManifest = join(staged, 'inventory.json');
    mkdirSync(staged);
    renameSync(db, join(staged, 'control.sqlite'));
    writeFileSync(join(root, 'deploy.lock.reclaim'), '');
    const a = previewRetention(root, now);
    expect(a.incomplete).toEqual([staging, operation]);
    expect(a.holds).toContain('deployment-lock');
    expect(a.incompleteDigests[operation]).toHaveLength(64);
    expect(a.incompleteDigests[staging]).toBeUndefined();
    writeFileSync(file, '{"version":9}');
    expect(previewRetention(root, now).previewSha256).not.toEqual(a.previewSha256);

    writeFileSync(stagedManifest, JSON.stringify(data));
    const before = previewRetention(root, now);
    expect(previewRetention(root, now).previewSha256).toBe(before.previewSha256);
    writeFileSync(stagedManifest, JSON.stringify({ ...data, at: '2026-12-01T12:00:02Z' }));
    const after = previewRetention(root, now);
    expect(after.previewSha256).not.toBe(before.previewSha256);
    expect(after.incompleteDigests[staging]).toHaveLength(64);
    expect(after).toMatchObject({
        incomplete: [staging, operation], holds: expect.arrayContaining(['incomplete-deployment-inventory']),
        sets: [], eligibleBytes: 0,
    });
});

test('unexpected metadata and path-like owners are incomplete and never printed', () => {
    const { root, add, hash } = fixture(), { file, data, operation } = add(1);
    const dep = { owner: 'control', kind: 'archive', path: 'private/source', sha256: hash, bytes: 0,
        records: 0, idsSha256: hash, schema: { userVersion: 1, schemaDigest: hash } };
    const inventory = { ...data, version: 2, sourceRoot: '/private/source', dependencies: [dep], gaps: [] };
    for (const extra of [{}, { owner: '/private/source' }, { records: -1 }, { schema: 'string' }, { unknown: true }]) {
        const invalid = Object.keys(extra).length > 0;
        writeFileSync(file, JSON.stringify({ ...inventory, dependencies: [{ ...dep, ...extra }] }));
        const view = previewRetention(root, now);
        expect(view.incomplete).toEqual(invalid ? [operation] : []);
        if (!invalid) expect(view.sets[0].exclusions).toEqual(['restore-unverified']);
        expect(JSON.stringify(view)).not.toContain('private/source');
    }
    writeFileSync(file, JSON.stringify({ ...inventory, gaps: ['missing evidence'] }));
    expect(previewRetention(root, now).sets[0].exclusions).toEqual(['recovery-gaps']);
});

test('stable read-only preview protects active and manual sets, and no legacy bytes are approved', () => {
    const { root, backups, add } = fixture();
    const first = add(0);
    for (let i = 1; i < 7; i++) add(i);
    mkdirSync(join(backups, 'manual'));
    const entries = readdirSync(root, { recursive: true });
    const result = previewRetention(root, now);
    expect(result).toEqual(previewRetention(root, now));
    expect(readdirSync(root, { recursive: true })).toEqual(entries);
    expect(result).toMatchObject({ holds: [], unknown: ['manual'], logicalBytes: 21, reviewBytes: 6, eligibleBytes: 0, reviewOnly: true });
    expect(result.sets[6].reasons).toContain('active-release');
    expect(result.sets[0].exclusions).toContain('legacy-unverified');
    writeFileSync(first.file, JSON.stringify(first.data, null, 2));
    expect(previewRetention(root, now).previewSha256).not.toBe(result.previewSha256);
});

test('a lock, STOP, missing active receipt and broken inventory each block review', () => {
    const { root, add } = fixture(), { db, operation } = add(1);
    unlinkSync(join(root, 'active-release.json'));
    writeFileSync(join(root, 'deployments/STOP.json'), '{}');
    writeFileSync(join(root, 'deploy.lock'), '');
    unlinkSync(db);
    expect(previewRetention(root, now)).toMatchObject({
        holds: ['incomplete-deployment-inventory', 'deployment-stop', 'deployment-lock', 'unknown-active-release'],
        incomplete: [operation], sets: [], eligibleBytes: 0,
    });
});
