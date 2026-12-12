import { expect, test, vi } from 'vitest';
import { previewReviews } from '../../../server/knowledge/review-eligibility';
import { reconcileBlockerFollowups } from '../../../server/knowledge/blocker-followups';
import { captureLearning } from '../../../server/knowledge/learning-events';
import { maintainLearning } from '../../../server/knowledge/learning-maintenance';
import { scheduledRetrospectives } from '../../../server/knowledge/scheduled-retrospectives';
import { readSaved, savedText } from '../../../server/store/saved-state';
import { withAssignment } from '../../../server/workers/assignment-context';
import type { OfficeSnapshot } from '../../../src/shared';
import { maintenanceRun } from './knowledge-fixture';
import { kinds, longDetail, recoveryFixture, recoveryInputs } from './legacy-recovery-fixture';

test.each(kinds.flatMap(kind => [
    { kind, size: 'ordinary detail', detail: undefined },
    { kind, size: '501-character detail', detail: longDetail },
]))('restart and a fresh daily allowance do not buy a duplicate $kind recovery report ($size)', async ({ kind, detail }) => {
    const { store, advance, k, direct, recovery, runner, fake } = await recoveryFixture(kind, detail);
    if (detail) expect(direct.event.reason).toBe(detail.slice(0, 500) + (kind === 'maintenance' ? '…' : ''));
    const original = structuredClone(k.retrospectives);
    const input = structuredClone(recovery);
    const before = structuredClone(k);
    const raw = [...k.learningConsumed!];
    const wait = 'Already reviewed by ' + original[0].id;
    expect(previewReviews(store)).toMatchObject([{ id: recovery.id, nextAt: recovery.nextAt, wait }]);
    expect(scheduledRetrospectives(store, fake)[0].eligibility).toMatchObject({ state: 'waiting', reason: wait });
    expect(k).toEqual(before);
    advance(31 * 60000);
    const ready = () => scheduledRetrospectives(store, fake).filter(slot => slot.claimEligible?.());
    expect(ready()).toHaveLength(0);
    advance(14 * 3600000);
    maintainLearning(store);
    maintainLearning(store);
    const admitted = ready();
    for (const slot of admitted) await slot.execute();
    expect(runner).toHaveBeenCalledTimes(0);
    expect(admitted).toHaveLength(0);
    expect(k.learningAttempts).toEqual({ '2026-11-06': 8 });
    expect(k.retrospectives).toEqual(original);
    expect(k.learningConsumed).toEqual(raw);
    expect(k.consumed).toContain(recovery.id);
    expect(k.pending).toHaveLength(0);
    const restored = JSON.parse(savedText(readSaved(store.db))!) as OfficeSnapshot;
    expect(restored.knowledge?.recoveryCoverage).toEqual([{ batch: input, reportId: original[0].id,
        attemptId: original[0].attemptId, reason: kind === 'job' ? 'same-retirement' : 'same-maintenance-stop' }]);
    expect(restored.knowledge?.retrospectives).toEqual(original);
    expect(restored.knowledge?.deliveryEvents).toEqual(before.deliveryEvents);
    expect(restored.knowledge?.followups).toEqual(before.followups);
    expect(restored.knowledge?.unblockBriefs).toEqual(before.unblockBriefs);
});

test.each(kinds)('a stale %s selection cannot claim or charge after the direct report arrives', async kind => {
    const { store, k, advance, recovery, runner, fake } = await recoveryFixture(kind);
    advance(15 * 3600000);
    const report = k.retrospectives.pop()!;
    const [stale] = scheduledRetrospectives(store, fake);
    expect(stale.claimEligible?.()).toBe(true);
    expect(previewReviews(store)[0].wait).toBeUndefined();
    const claim = store.claimWork(stale.work, 'fixture', 'retrospective', 'knowledge')!;
    const batch = structuredClone(recovery);
    k.retrospectives.push(report);
    expect(stale.claimEligible?.()).toBe(false);
    maintainLearning(store);
    expect(k.pending).toEqual([batch]);
    await stale.execute();
    expect(k.pending).toEqual([batch]);
    store.finishClaim(claim.id, 'completed');
    maintainLearning(store);
    await stale.execute();
    expect(k.pending).toEqual([]);
    expect(runner).not.toHaveBeenCalled();
    expect(k.learningAttempts).toEqual({ '2026-11-06': 8 });
});

test.each(['attempted', 'frozen', 'bound', 'omitted', 'mixed', 'partial', 'altered', 'historical hold', 'rollback'])(
    'retains an %s recovery batch', async scenario => {
        const { store, k, recovery } = await recoveryFixture('job');
        if (scenario === 'attempted') recovery.attempts = 1;
        if (scenario === 'frozen') recovery.frozen = true;
        if (scenario === 'bound') recovery.packetDigest = 'existing';
        if (scenario === 'omitted') recovery.omittedEvents = 1;
        if (scenario === 'mixed') recovery.eventIds!.push('another-decision');
        if (scenario === 'partial') recovery.opportunities![0].evidence = [];
        if (scenario === 'altered') recovery.opportunities![0].evidence[0].detail += ' ';
        if (scenario === 'historical hold') recovery.nextAt = '2026-11-09T12:00:00.000Z';
        if (scenario === 'rollback') vi.stubEnv('OFFICE_LEGACY_REVIEWS', 'job');
        const before = structuredClone(k);
        maintainLearning(store);
        expect(k).toEqual(before);
        expect(previewReviews(store)[0].wait).toBeUndefined();
    });

test.each(['paused', 'draining', 'disabled'])('keeps the batch when %s', async hold => {
    const { store, k } = await recoveryFixture('maintenance');
    if (hold === 'disabled') k.enabled = false;
    else if (hold === 'paused') store.state.paused = true;
    else store.state.draining = true;
    const before = structuredClone(k);
    maintainLearning(store);
    expect(k).toEqual(before);
});

const arrivalCases = kinds.flatMap(kind => [true, false].map(maintainFirst => ({ kind, maintainFirst })));
test.each(arrivalCases)('new $kind evidence survives a concurrent claim and receives its own review (maintain first $maintainFirst)', async ({ kind, maintainFirst }) => {
    const { store, k, recovery, fake, runner, advance } = await recoveryFixture(kind);
    advance(15 * 3600000);
    const report = k.retrospectives.pop()!;
    const [stale] = scheduledRetrospectives(store, fake);
    expect(stale.claimEligible?.()).toBe(true);
    const claim = store.claimWork(stale.work, 'fixture', 'retrospective', 'knowledge')!;
    const before = structuredClone(recovery);
    k.retrospectives.push(report);
    captureLearning(store, recovery.source!, recovery.key, 'review', 'new', { decision: 'Investigate a separate cause' }, 'Review again');
    const decision = k.pending[1].id;
    const eventIds = [k.learningConsumed!.at(-1)];
    maintainLearning(store);
    expect(stale.claimEligible?.()).toBe(false);
    const next = scheduledRetrospectives(store, fake)[1];
    expect(next.claimEligible?.()).toBe(false);
    await withAssignment(claim, 'knowledge', stale.execute);
    expect(k.pending[0]).toEqual(before);
    expect(k.pending[1].eventIds).toEqual(eventIds);
    expect(k.recoveryCoverage).toBeUndefined();
    expect(runner).not.toHaveBeenCalled();
    expect(k.learningAttempts).toEqual({ '2026-11-06': 8 });
    store.finishClaim(claim.id, 'completed');
    expect(stale.claimEligible?.()).toBe(false);
    await stale.execute();
    expect(runner).not.toHaveBeenCalled();
    if (maintainFirst) maintainLearning(store);
    const ready = () => scheduledRetrospectives(store, fake).filter(slot => slot.claimEligible?.());
    const admitted = ready();
    expect(admitted.map(slot => slot.work.id)).toEqual([decision]);
    for (const slot of admitted) await slot.execute();
    maintainLearning(store);
    maintainLearning(store);
    for (const slot of ready()) await slot.execute();
    expect(runner).toHaveBeenCalledTimes(1);
    expect(k.learningAttempts).toEqual({ '2026-11-06': 8, '2026-11-07': 1 });
    expect(k.retrospectives).toEqual([report, expect.objectContaining({ id: decision, eventIds })]);
    expect(k.recoveryCoverage).toEqual([{ batch: before, reportId: report.id, attemptId: report.attemptId,
        reason: kind === 'job' ? 'same-retirement' : 'same-maintenance-stop' }]);
    expect(k.pending).toEqual([]);
});

test.each(kinds)('after reconciliation a new %s decision remains reviewable', async kind => {
    const { store, k, recovery, run, fake, runner, advance } = await recoveryFixture(kind);
    advance(15 * 3600000);
    maintainLearning(store);
    expect(k.pending).toEqual([]);
    reconcileBlockerFollowups(store);
    expect(k.pending).toEqual([]);
    if (kind === 'job') {
        captureLearning(store, recovery.source!, recovery.key, 'review', 'changed', { cause: 'Separate cause' }, 'A new decision');
    } else {
        store.state.maintenance!.runs.push(maintenanceRun({ supersedes: [run.id] }));
        reconcileBlockerFollowups(store);
    }
    expect(k.pending).toHaveLength(1);
    const [next] = scheduledRetrospectives(store, fake);
    expect(next.claimEligible?.()).toBe(true);
    await next.execute();
    expect(runner).toHaveBeenCalledTimes(1);
    expect(k.retrospectives[1].eventIds).toEqual([k.learningConsumed!.at(-1)]);
    expect(k.recoveryCoverage).toHaveLength(1);
});

for (const kind of kinds) {
    test.each([true, false])('current ' + kind + ' producers coalesce once, direct first %s', async first => {
        const { store, k, fake, runner } = recoveryInputs(kind);
        if (first) maintainLearning(store);
        reconcileBlockerFollowups(store);
        maintainLearning(store);
        const slots = scheduledRetrospectives(store, fake);
        expect(slots).toHaveLength(1);
        expect(slots[0].claimEligible?.()).toBe(true);
        await slots[0].execute();
        maintainLearning(store);
        reconcileBlockerFollowups(store);
        expect(k.pending).toEqual([]);
        expect(k.retrospectives[0].eventIds).toHaveLength(2);
        expect(k.retrospectives[0].eventIds).toContain(k.learningConsumed![0]);
        expect(k.recoveryCoverage).toBeUndefined();
        expect(runner).toHaveBeenCalledTimes(1);
    });
}
