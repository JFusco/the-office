import { afterEach, expect, test } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Store } from '../../../../server/store/store';
import { projectById } from '../../../../server/office/projects';
import { bindEditorOutput, currentEditorAttempt, openEditorAttempt } from '../../../../server/maintenance/acceptance/attempt';
import type { MaintenancePublicationCandidate, MaintenanceRun } from '../../../../src/shared';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).reverse().forEach(fn => fn()));
function fixture() {
    const dir = mkdtempSync(join(tmpdir(), 'maintenance-admission-'));
    cleanup.push(() => rmSync(dir, { recursive: true, force: true }));
    const path = join(dir, 'store.sqlite'), project = projectById('cms-field-vocabulary');
    const reopen = () => { const store = new Store(path, project, dir); cleanup.push(() => store.close()); return store; };
    const store = reopen(), base = 'b'.repeat(40), branch = 'proposal';
    const candidate: MaintenancePublicationCandidate = {
        index: 0, key: 'proposal-id', issue: { number: 21, url: '', nodeId: '', title: '', effectId: '', adopted: true, at: '' },
        candidate: { base, branch, worktree: dir, gitDir: dir, gitCommonDir: dir, createdBy: 'maintenance', at: '', hooks: { destinations: [], hooksPath: '', chain: '' } },
        editor: { base, branch, identity: 'first-clone', verified: true, root: '', worktree: '', gitDir: '', source: { worktree: dir, gitCommonDir: dir }, configSha256: '', hooksSha256: '', at: '' },
    };
    const run: MaintenanceRun = { id: 'weekly', publicationVersion: 2, acceptancePolicy: 'a'.repeat(64), weekly: true, stage: 'proposal', requestedAt: '', startedAt: '', endedAt: '', status: 'working', error: '', steps: [], publication: { version: 1, candidates: [candidate], evidence: [] } };
    store.state.maintenance = { lastWeekly: '', lastDaily: '', ledger: '', runs: [run] };
    return { store, run, candidate, reopen };
}
test('a late result retains its original attempt after a newer assignment and a Store restart', () => {
    const { store, run, candidate, reopen } = fixture();
    const earlier = openEditorAttempt(store, run, candidate, 3);
    expect(openEditorAttempt(store, run, candidate, 3)).toBe(earlier);
    candidate.editor!.identity = 'second-clone';
    const later = openEditorAttempt(store, run, candidate, 3);
    bindEditorOutput(store, later, 'worker-new', '2'.repeat(40));
    bindEditorOutput(store, earlier, 'worker-old', '1'.repeat(40));
    expect(() => bindEditorOutput(store, earlier, 'worker-new', later.head!)).toThrow();
    const savedStore = reopen(), saved = savedStore.state.maintenance!.runs[0], progress = saved.publication!.candidates[0];
    expect(currentEditorAttempt(savedStore, saved, progress, 3).id).toBe(later.id);
    expect(progress.acceptance!.attempts.map(a => [a.workerId, a.head])).toEqual([['worker-old', earlier.head], ['worker-new', later.head]]);
    saved.acceptancePolicy = 'c'.repeat(64);
    expect(() => currentEditorAttempt(savedStore, saved, progress, 3)).toThrow(/assignment/);
});
