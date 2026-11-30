import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from './support/fake-maintenance-github';
import { proposalFixture as setup, identity, surface } from './support/proposal-fixture';
import { prepareProposal } from '../../../../server/maintenance/publication/prepare-proposal';
import { StageYield } from '../../../../server/maintenance/stage-yield';
import { LaunchQualificationRefusal } from '../../../../server/workers/launch-qualification';
afterEach(cleanupFakes);

test('the read-only decision is saved apart from the steps and yields; the next claim files the issue once and prepares the candidate', async () => {
    const f = setup({});
    await expect(f.claimed(f.run, 'maintenance', () => prepareProposal(f.ctx()))).rejects.toBeInstanceOf(StageYield);
    expect(f.launches).toEqual([expect.objectContaining({ stage: 'proposal-issue', readOnly: true, maintenance: { policy: { version: 1, kind: 'reader', cwd: f.project.repo } } })]);
    expect(f.run.steps).toEqual([]);
    expect(f.run.publication!.candidates[0].issueDecision).toMatchObject({ decision: 'create', identity });
    expect(f.state.writes).toEqual([]);
    const ready = await f.claimed(f.run, 'maintenance', () => prepareProposal(f.ctx()));
    expect(ready).toMatchObject({ kind: 'ready', issue: { number: 100, adopted: false }, binding: { branch: 'codex/100-restore-x' } });
    expect(f.state.writes).toEqual(['issue-create', 'issue-assign']);
    expect(f.state.assignmentPosts).toEqual([{ number: 100, assignees: ['JFusco'] }]);
    expect(f.launches).toHaveLength(1);
}, 20000);

test('a reroute before any write returns to the approach loop; an ungrounded identity or an unqualified chain writes nothing', async () => {
    const reroute = setup({ outcome: 'reroute', approach: { plan: 'brief', review: 'focused', validation: 'developer-checks', checks: ['pnpm run verify:ci'], reason: 'needs a plan' } });
    expect(await reroute.claimed(reroute.run, 'maintenance', () => prepareProposal(reroute.ctx()))).toMatchObject({ kind: 'reroute', result: { outcome: 'reroute' } });
    const invented = setup({ identity: { ...identity, source: 'invented' } });
    await expect(invented.claimed(invented.run, 'maintenance', () => prepareProposal(invented.ctx()))).rejects.toThrow(/not grounded/);
    const held = setup({});
    await expect(held.claimed(held.run, 'maintenance', () => prepareProposal(held.ctx()))).rejects.toBeInstanceOf(StageYield);
    await expect(held.claimed(held.run, 'maintenance', () => prepareProposal(held.ctx(() => new LaunchQualificationRefusal('proposal', 'claude-editor', 'missing'))))).rejects.toBeInstanceOf(LaunchQualificationRefusal);
    for (const f of [reroute, invented, held]) expect(f.state.writes).toEqual([]);
});

test('every part of the CMS key must be named by the selected surface before the decision is saved; an unmarked issue for another change is not adopted', async () => {
    for (const part of [{ change: 'field y removed' }, { profile: 'sitecore' }]) {
        const f = setup({ identity: { ...identity, ...part } });
        await expect(f.claimed(f.run, 'maintenance', () => prepareProposal(f.ctx()))).rejects.toThrow(/not grounded in the selected vendor surface/);
        expect(f.run.publication?.candidates[0]?.issueDecision).toBeUndefined();
        expect(f.state.writes).toEqual([]);
    }
    // The decision names an open issue on the same page whose text describes a different change: refused before any write.
    const samePage = 'contentstack-docs https://example.test/docs#fields: field z renamed (contentstack)', decision = { outcome: 'adopt', issue: 100 };
    const refused = setup(decision);
    refused.addIssue({ title: '[Bug] Field z on the same page', body: samePage, assignees: ['JFusco'] });
    await expect(refused.claimed(refused.run, 'maintenance', () => prepareProposal(refused.ctx()))).rejects.toBeInstanceOf(StageYield);
    await expect(refused.claimed(refused.run, 'maintenance', () => prepareProposal(refused.ctx()))).rejects.toThrow(/does not establish the same evidenced change/);
    expect(refused.state.writes).toEqual([]);
    // The same decision for an issue that names this change is adopted.
    const matching = setup(decision);
    matching.addIssue({ title: '[Bug] Restore x', body: surface.summary });
    await expect(matching.claimed(matching.run, 'maintenance', () => prepareProposal(matching.ctx()))).rejects.toBeInstanceOf(StageYield);
    expect(await matching.claimed(matching.run, 'maintenance', () => prepareProposal(matching.ctx()))).toMatchObject({ kind: 'ready', issue: { number: 100, adopted: true } });
    expect(matching.state.writes).toEqual([]);
}, 20000);
