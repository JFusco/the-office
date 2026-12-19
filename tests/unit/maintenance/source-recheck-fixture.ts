import { mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { onTestFinished } from 'vitest';
import type { MaintenanceRun } from '../../../src/shared';
import { digest } from '../../../server/store/readback-evidence';
import { projectOutbox } from '../../../server/conversations/outbox';
import { coordination } from '../../../server/scheduling/coordination';
import { Store } from '../../../server/store/store';

/** Reconstruct saved receipts independently of the current reader. */
export function sourceRecheckFixture() {
    const repo = realpathSync(mkdtempSync(join(tmpdir(), 'source-recheck-')));
    const repository = 'JFusco/accessibility-standards';
    const store = new Store(':memory:', {
        provider: 'github', repo, repository, id: 'accessibility-standards', name: 'Accessibility Standards', target: 'main',
    }, repo);
    onTestFinished(() => { store.close(); rmSync(repo, { recursive: true, force: true }); });
    const runs = [1, 2, 3].map((n): MaintenanceRun => {
        const at = new Date(Date.now() - (4 - n) * 86400000).toISOString();
        return { id: 'scan-' + n, stage: 'source-scan-failed', status: 'blocked', weekly: false,
            checkpointId: 'point-' + n, requestedAt: at, startedAt: at, endedAt: at, steps: [],
            error: n === 2 ? 'Read timeout' : 'Size limit', supersedes: n === 1 ? [] : ['scan-' + (n - 1)] };
    });
    const checkpoints = runs.map(run => ({ id: run.checkpointId!, date: run.requestedAt.slice(0, 10), dueAt: run.requestedAt,
        requestedAt: run.requestedAt, startedAt: run.startedAt, endedAt: run.endedAt, runId: run.id,
        detail: run.error, status: 'blocked' as const }));
    store.state.coordination = { ...coordination(), enabled: true, checkpoints };
    store.state.maintenance = { runs, lastDaily: '', lastWeekly: '', ledger: 'Prior ledger' };
    store.state.outbox = projectOutbox(store.state);
    store.save();

    const ids = runs.map(run => run.id);
    const restore = (count: number) => {
        for (const [index, run] of runs.slice(0, count).entries()) {
            const key = digest([repository, 'main', run, checkpoints[index]]);
            const packetId = '9a3363d7-d5a1-4917-a211-153ac1c4b587', sha256 = 'a'.repeat(64);
            const latest = { run: 17, attempt: 2, revision: 'a'.repeat(40) };
            const checkedAt = new Date().toISOString();
            const gaps = [{ issue: 7, key: 'c'.repeat(64), priorRun: 'prior', priorSha256: 'd'.repeat(64) }];
            const proof = digest([key, packetId, sha256, 17, 2, latest.revision, 1, checkedAt, gaps]);
            run.sourceRecheck = { packetId, sha256, latest, issueCount: 1, checkedAt, gaps, proof };
        }
        store.save();
    };
    return { store, ids, runs, restore };
}
