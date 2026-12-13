import { expect, test } from 'vitest';
import { withFollowCheckpoint } from '../../../server/overlord/follow-checkpoint';
import { ownsFollow } from '../../../server/overlord/follow-ownership';
import { project } from '../../../server/overlord/read-checkpoint';
import { digest, startEvent } from '../../../server/overlord/repair-case';
import { checkpointFixture } from './follow-checkpoint-fixture';
import { now } from './fixture';

test.each(['held','done'] as const)('retires a claim left running after saving %s on a previous wake', async stage => {
    const { data, row } = await checkpointFixture();
    const id = await withFollowCheckpoint(data, true, async ({ store, journal }) => {
        journal.save({ ...row, stage });
        const claim = store.claimWork({ projectId: project.id, kind: 'reconciliation', id: row.key },
            'Overlord', 'follow', 'operations')!;
        expect(ownsFollow(claim, row.key)).toBe(true);
        return claim.id;
    });
    expect(await withFollowCheckpoint(data, false, async ({ store, journal }) => {
        expect(store.activeClaims()).toEqual([]);
        expect(store.db.prepare('SELECT status FROM work_claims WHERE id=?').get(id!)).toMatchObject({ status: 'interrupted' });
        expect(journal.find(row.key)?.stage).toBe(stage);
        return true;
    })).toBe(true);
});

test.each(['stage', 'owner', 'key', 'policy', 'launch', 'effect', 'pending', 'binding', 'lane'] as const)(
    'preserves a terminal claim with foreign or unfinished %s evidence', async fault => {
        const { data, row, incident } = await checkpointFixture();
        const work = { projectId: project.id, kind: 'reconciliation' as const, id: fault === 'key' ? digest('other') : row.key };
        const original = await withFollowCheckpoint(data, true, async ({ journal, store }) => {
            journal.save({ ...row, stage: 'held', policy: fault === 'policy' ? digest('other') : row.policy,
                launch: fault === 'launch' ? 'reserved' : undefined,
                binding: fault === 'binding' ? startEvent(incident, 42) : undefined,
                pending: fault === 'pending' ? { intent: 'intent', action: { kind: 'ready', pr: 1, head: row.source, ready: true } } : undefined });
            const claim = store.claimWork(work, fault === 'owner' ? 'other' : 'Overlord', fault === 'stage' ? 'observe' : 'follow',
                fault === 'lane' ? 'delivery' : 'operations')!;
            if (fault === 'effect') store.putEffect({ id: 'original', work, attemptId: claim.id, operation: 'github-pr-ready',
                target: 'fixture', authorization: 'fixture', payload: {}, expectedState: {}, status: 'uncertain',
                createdAt: now.toISOString(), dispatchedAt: now.toISOString(), verifiedAt: '', receipt: null, error: '', elapsedMs: 1 });
            return claim;
        });
        const active = await withFollowCheckpoint(data, true, async session => session.store.activeClaims());
        expect(active).toEqual([original]);
    });
