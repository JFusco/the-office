import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach } from 'vitest';
import { Store } from '../../../server/store/store';
import { readSaved, savedText } from '../../../server/store/saved-state';
import { backupStores } from '../../../server/release/backup-stores';
import { deployPaths } from '../../../server/release/deploy-paths';
import historicalProject from '../../../src/contracts/historical-project.json' with { type: 'json' };
import { startDeployJournal, recordDeployStep } from '../../../server/release/deploy-journal';
import { fileDigest } from '../../../server/release/release-manifest';
import { writeControllerPin } from '../../../server/release/controller-pin';
import { FROM, PIN, sampleFacts, world, type World } from './deploy-world';

const roots: World[] = [];
afterEach(() => roots.splice(0).forEach(w => w.close()));

export async function recoverySet(shape: 'row' | 'parts' | 'both' | 'conflict' = 'parts', edit?: (store: Store) => Promise<void> | void,
    beforeBackup?: (paths: { history: string; control: string; controller: string }) => void) {
    const w = world(), { dataRoot } = w;
    roots.push(w);
    const operation = 'deploy-fixture', id = shape === 'row' ? historicalProject.id : 'sample';
    const root = shape === 'row' ? dataRoot : resolve(dataRoot, 'projects', id), path = resolve(root, 'office.sqlite');
    if (shape === 'row') rmSync(w.projectDb);
    const project = { id, name: 'Synthetic', provider: 'github' as const, repo: '/nonexistent/fixture', repository: 'example/synthetic', target: 'main' };
    const store = new Store(path, project, root);
    try {
        await edit?.(store);
        store.save();
        const text = savedText(readSaved(store.db))!;
        if (shape !== 'parts') store.db.prepare('INSERT OR REPLACE INTO state VALUES(1,?)').run(shape === 'conflict' ? '{}' : text);
        if (shape === 'row') store.db.exec('DROP TABLE state_parts');
    } finally { store.close(); }
    const archive = resolve(root, 'archive'), history = resolve(archive, 'it-reports-2026-11.jsonl');
    mkdirSync(archive);
    writeFileSync(history, '{"id":"report-a"}\n');
    writeControllerPin(dataRoot, PIN);
    const manifestDigest = fileDigest(resolve(dataRoot, 'releases', FROM, 'release.json'));
    const facts = sampleFacts(PIN);
    facts.source.loadedHash = w.hashOf(FROM);
    writeFileSync(resolve(dataRoot, 'active-release.json'), JSON.stringify({
        version: 1, commit: FROM, previous: FROM, hash: facts.source.loadedHash, operation: 'prior-operation',
        manifestDigest, serviceInstanceId: facts.source.serviceInstanceId, activatedAt: w.ctx.now().toISOString(),
    }));
    const journal = resolve(dataRoot, 'deployments', operation + '.jsonl');
    startDeployJournal(dataRoot, operation, ['backup'], facts, w.ctx.now);
    recordDeployStep(dataRoot, operation, 'backup', 'intended');
    const databases = [{ name: id, path }, w.ctx.databases[1]];
    beforeBackup?.({ history, control: databases[1].path, controller: deployPaths(dataRoot).controllerStore });
    const set = await backupStores({ dataRoot, operation, databases, archives: [archive] });
    const inventoryFile = resolve(set.directory, 'inventory.json');
    recordDeployStep(dataRoot, operation, 'backup', 'done', { inventorySha256: fileDigest(inventoryFile), databases: databases.length });
    return { ...set, inventoryFile, dataRoot, path, history, journal, project, file: resolve(set.directory, id + '.sqlite') };
}
