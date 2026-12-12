import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { onTestFinished } from 'vitest';
import { operationPaths } from '../../../../server/release/deploy-paths';

export function fixture() {
    const root = mkdtempSync(join(tmpdir(), 'retention-'));
    onTestFinished(() => rmSync(root, { recursive: true, force: true }));
    mkdirSync(join(root, 'deployments'));
    const backups = join(root, 'backups');
    const hash = 'a'.repeat(64), commit = '1'.repeat(40);
    function add(n: number) {
        const operation = 'deploy-20261201t12000' + n + 'z-abcdef99', at = '2026-12-01T12:00:0' + n + 'Z';
        const dir = join(backups, operation), db = join(dir, 'control.sqlite'), file = join(dir, 'inventory.json');
        mkdirSync(dir, { recursive: true });
        const data = { version: 1, operation, at, databases: [{ name: 'control', source: '/source/control', file: 'control.sqlite',
            bytes: 3, sha256: hash, userVersion: 1, schemaDigest: hash }], archives: [] };
        writeFileSync(file, JSON.stringify(data));
        writeFileSync(db, 'db1');
        const outcome = operationPaths(root, operation).outcome;
        writeFileSync(outcome, JSON.stringify({ operation, status: 'deployed', step: null, reason: 'verified' }));
        writeFileSync(join(root, 'active-release.json'), JSON.stringify({
            version: 1, commit, hash, manifestDigest: hash, previous: commit, operation, activatedAt: at, serviceInstanceId: 'instance',
        }));
        return { dir, db, file, data, outcome, operation };
    }
    return { root, backups, add, hash };
}
