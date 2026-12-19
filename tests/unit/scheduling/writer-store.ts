import { mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { onTestFinished } from 'vitest';
import { Store } from '../../../server/store/store';

export function writerStore() {
    const repo = realpathSync(mkdtempSync(join(tmpdir(), 'saved-writer-')));
    const store = new Store(':memory:', { provider: 'github', id: 'alpha', name: 'Project', repository: 'fixture/project', repo, target: 'main' }, repo);
    onTestFinished(() => { store.close(); rmSync(repo, { recursive: true, force: true }); });
    store.state.paused = false;
    return store;
}
