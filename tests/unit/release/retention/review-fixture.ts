import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { backupStores } from '../../../../server/release/backup-stores';
import { DEPLOY_STEPS } from '../../../../server/release/deploy-facts';
import { readDeployJournal, recordDeployStep, startDeployJournal } from '../../../../server/release/deploy-journal';
import { operationPaths } from '../../../../server/release/deploy-paths';
import { fileDigest } from '../../../../server/release/release-manifest';
import { newOperationId } from '../../../../server/release/operation-id';
import { recoverySet } from '../restore-fixture';

/** Real v2 recovery sets and completed local journals with no provider traffic. */
export async function reviewFixture(count = 7) {
    const { dataRoot: root, inventory } = await recoverySet();
    const control = join(root, 'office-control.sqlite'), db = new DatabaseSync(control);
    try {
        db.exec('CREATE TABLE IF NOT EXISTS incidents(id TEXT PRIMARY KEY,body TEXT); CREATE TABLE IF NOT EXISTS incident_events(id TEXT PRIMARY KEY,body TEXT)');
    } finally { db.close(); }
    const active = join(root, 'active-release.json'), release = JSON.parse(readFileSync(active, 'utf8'));
    const { facts } = readDeployJournal(root, inventory.operation);
    const databases = inventory.databases.map(({ name, source }) => ({ name, path: source }));
    const now = new Date('2026-12-12T12:00:00Z');
    const add = async (index: number) => {
        const time = new Date(now.getTime() - (60 - index) * 1000);
        const operation = newOperationId('deploy', time, () => '01234567');
        const directory = join(root, 'backups', operation);
        const file = join(directory, 'inventory.json');
        startDeployJournal(root, operation, DEPLOY_STEPS, facts, () => time);
        for (const step of DEPLOY_STEPS) {
            recordDeployStep(root, operation, step, 'intended', undefined, () => time);
            let receipt;
            if (step === 'backup') {
                await backupStores({ dataRoot: root, operation, databases, archives: inventory.archives.map(a => a.directory), now: () => time });
                receipt = { inventorySha256: fileDigest(file), databases: databases.length };
            }
            recordDeployStep(root, operation, step, 'done', receipt, () => time);
        }
        const outcome = operationPaths(root, operation).outcome;
        writeFileSync(outcome, JSON.stringify({ operation, status: 'deployed', step: null, reason: 'verified' }));
        writeFileSync(active, JSON.stringify({ ...release, operation }));
        return { operation, directory, file, outcome, inventorySha256: fileDigest(file) };
    };
    const sets = [];
    for (let index = 0; index < count; index++) sets.push(await add(index));
    return { root, control, now, sets, add };
}
