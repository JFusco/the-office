import { lstatSync, readdirSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { isDeepStrictEqual } from 'node:util';
import { workKey } from '../../../src/contracts/work';
import { readBoundedBytesNoFollowSync } from '../../store/owned-artifact';
import { DEPLOY_PROJECT } from '../controller-effects';
import { DEPLOY_STEPS, DeployOutcome, RollbackFacts } from '../deploy-facts';
import { deployJournalPath, readDeployJournal } from '../deploy-journal';
import { deployPaths, operationPaths } from '../deploy-paths';
import { recoveryFile } from '../restore-files';
import { deploymentName, fingerprint } from './read-inventory';

function ledger(root: string, name: string, inspect: (db: DatabaseSync) => void) {
    const path = recoveryFile(root, name);
    for (const suffix of ['', '-wal', '-shm', '-journal']) {
        const file = lstatSync(path + suffix, { throwIfNoEntry: false });
        if (file && (!file.isFile() || file.nlink !== 1)) throw Error('Unsafe deployment ledger');
    }
    const db = new DatabaseSync(path, { readOnly: true, allowExtension: false });
    try {
        db.exec('PRAGMA query_only=ON; PRAGMA trusted_schema=OFF; BEGIN');
        inspect(db);
    } finally { db.close(); }
}

function metadata(path: string) {
    const file = readBoundedBytesNoFollowSync(path, 16 * 1024 * 1024);
    if ('reason' in file) throw Error('Missing or unsafe deployment metadata');
    return file;
}

/** A terminal deployment receipt is necessary even if the restore proves the earlier backup step. */
export function completedDeployment(root: string, operation: string, inventorySha256: string) {
    if (!deploymentName.test(operation)) throw Error('Invalid deployment identity');
    const path = deployJournalPath(root, operation);
    const journal = metadata(path), outcome = metadata(operationPaths(root, operation).outcome);
    const view = readDeployJournal(root, operation);
    const result = DeployOutcome.parse(JSON.parse(outcome.bytes.toString('utf8')));
    if (result.operation !== operation || result.status !== 'deployed' || result.step !== null || result.rollback !== undefined
        || view.torn || !isDeepStrictEqual(view.steps, DEPLOY_STEPS) || view.last?.step !== 'release'
        || view.last.state !== 'done' || view.receipts.backup?.inventorySha256 !== inventorySha256
        || metadata(path).sha256 !== journal.sha256) throw Error('Unproven deployment');
    return fingerprint(journal.sha256 + outcome.sha256);
}

/** Check both the current projection and the saved incident events. A missing ledger is not evidence of no holds. */
export function reviewDependencies(root: string) {
    const held = new Set<string>();
    ledger(root, 'office-control.sqlite', db => {
        if (!db.prepare('SELECT 1 FROM configuration WHERE id=1').get() || db.prepare('SELECT 1 FROM deployment_fence').get())
            throw Error('Missing configuration or deployment fence held');
        for (const table of ['incidents', 'incident_events']) {
            const rows = db.prepare(`SELECT DISTINCT tree.value FROM ${table}, json_tree(${table}.body) AS tree
                WHERE tree.key='operation' AND tree.type='text'`);
            for (const row of rows.iterate()) if (deploymentName.test(String(row.value))) held.add(String(row.value));
        }
    });
    ledger(root, 'deployments/controller.sqlite', db => {
        for (const [table, settled] of [['effects', "'verified','rejected'"], ['work_claims', "'completed'"]]) {
            const rows = db.prepare(`SELECT id, work_key, status, body FROM ${table} WHERE status NOT IN (${settled}) OR json_extract(body,'$.status') IS NOT status`);
            for (const row of rows.iterate()) {
                const { id, work, status } = JSON.parse(String(row.body));
                if (id !== row.id || status !== row.status || work.projectId !== DEPLOY_PROJECT.id || workKey(work) !== row.work_key
                    || !deploymentName.test(work.id)) throw Error('Unidentified controller work');
                held.add(work.id);
            }
        }
    });
    for (const name of readdirSync(deployPaths(root).directory)) {
        if (!name.startsWith('rollback-') || !name.endsWith('.jsonl')) continue;
        const operation = name.slice(0, -6);
        metadata(deployJournalPath(root, operation));
        const view = readDeployJournal(root, operation);
        const { of } = RollbackFacts.parse(view.facts);
        if (!deploymentName.test(of)) throw Error('Unidentified rollback');
        held.add(of);
    }
    return held;
}
