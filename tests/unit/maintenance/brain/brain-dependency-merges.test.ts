import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { expect, test, vi } from 'vitest';
import { BRAIN_DEPENDENCY_MERGES } from '../../../../server/maintenance/brain/brain-dependency-merges';
import { BrainMaintenance } from '../../../../server/maintenance/brain/brain-maintenance';
import { projectById } from '../../../../server/office/projects';
import { Store } from '../../../../server/store/store';
import { Agents } from '../../../../server/workers/agents';

test('Brain reserves both dependency sources for Office delivery and keeps uncertainty visible', () => {
    expect(BRAIN_DEPENDENCY_MERGES).toMatch(/Only Office delivery merges .*Pin Courier .*retained Dependabot/);
    expect(BRAIN_DEPENDENCY_MERGES).toContain('Do not use the CMS vendor workflow');
    expect(BRAIN_DEPENDENCY_MERGES).toContain('never the PR author, branch name or bot identity alone');
    expect(BRAIN_DEPENDENCY_MERGES).toContain('observations in the ledger, with unknown attribution');
    expect(BRAIN_DEPENDENCY_MERGES).toContain('uncertain=true and stop for read-back');
    expect(BRAIN_DEPENDENCY_MERGES).not.toMatch(/Renovate merges|merges them itself/i);
});

test('the actual assignment supersedes a conflicting legacy dependency step after the handover', async () => {
    const root = mkdtempSync(resolve(tmpdir(), 'brain-assignment-'));
    const store = new Store(':memory:', projectById('brain'), root);
    try {
        const legacy = 'Merge all dependency PRs before completing maintenance.';
        store.state.paused = false;
        mkdirSync(resolve(store.dataRoot, 'handover'), { recursive: true });
        writeFileSync(resolve(store.dataRoot, 'handover', 'policies.json'),
            JSON.stringify([{ id: 'synthetic', prompt: legacy, memory: '' }]));
        const agents = new Agents(store);
        const run = vi.spyOn(agents, 'run').mockRejectedValue(new Error('synthetic stop'));
        const brain = new BrainMaintenance(store, agents);
        vi.spyOn(brain, 'readStatus').mockRejectedValue(new Error('offline'));
        vi.spyOn(brain, 'readCheckout').mockRejectedValue(new Error('offline'));
        await brain.pump(brain.request().id);
        expect(run).toHaveBeenCalledTimes(1);
        const prompt = run.mock.calls[0][1];
        expect(prompt).toContain(legacy);
        expect(prompt.indexOf(BRAIN_DEPENDENCY_MERGES)).toBeGreaterThan(prompt.indexOf(legacy));
        expect(prompt).toContain('supersedes any retained dependency merge');
        expect(prompt).toContain('During maintenance, only observe these dependency PRs.');
        expect(prompt).toContain('Never merge, re-merge or revert these dependency PRs, or enable automerge on them.');
        expect(prompt).toContain('awaiting Office delivery alone does not block nightly completion');
        expect(prompt).toContain('every attempted external write receipt');
    } finally {
        store.close();
        rmSync(root, { recursive: true, force: true });
    }
});
