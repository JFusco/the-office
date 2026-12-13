import { existsSync, linkSync, mkdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { followStatus, withFollowCheckpoint, withFollowClaim } from '../../../server/overlord/follow-checkpoint';
import { database, project } from '../../../server/overlord/read-checkpoint';
import { digest } from '../../../server/overlord/repair-case';
import { deployLockPath } from '../../../server/release/deploy-lock';
import { deployPaths } from '../../../server/release/deploy-paths';
import { observerProof } from '../../../server/release/observer-proof';
import { fixture, now } from './fixture';
import { checkpointFixture, diagnostic } from './follow-checkpoint-fixture';

test('status never creates a checkpoint and lists only the newest 20 public summaries', async () => {
    const empty = fixture().dir;
    expect(followStatus(empty)).toEqual([]);
    expect(existsSync(database(empty))).toBe(false);
    const { dir, data, row } = await checkpointFixture();
    expect(followStatus(dir)).toEqual([]);
    await withFollowCheckpoint(data, true, async ({ journal, store }) => {
        const before = observerProof(store.db);
        for (let i = 0; i < 22; i++) journal.save({ ...row, key: digest(i), stage: 'held', issue: i + 1,
            diagnosis: { route: 'learning', summary: 'private note' } });
        expect(observerProof(store.db)).not.toBe(before);
    });
    const status = followStatus(dir);
    expect(status.map(s => s.issue)).toEqual(Array.from({ length: 20 }, (_, i) => 22 - i));
    expect(status[0]).toMatchObject({ incident: row.id, stage: 'held', route: 'learning' });
    expect(JSON.stringify(status)).not.toContain('private note');
    const run = vi.fn(async () => true);
    await withFollowCheckpoint(data, false, run);
    expect(run).not.toHaveBeenCalled();
});

test('policy removal, changed bytes, deployment fences and private pause invalidate an open checkpoint', async () => {
    const { data, dir, file } = await checkpointFixture();
    const blocked = vi.fn(async () => true);
    mkdirSync(deployPaths(data).directory, { recursive: true });
    const markers = [join(dir, 'PAUSE'), deployPaths(data).stop, deployLockPath(data), deployLockPath(data) + '.reclaim'];
    for (const path of markers) {
        writeFileSync(path, 'blocked');
        await withFollowCheckpoint(data, true, blocked);
        unlinkSync(path);
    }
    await withFollowCheckpoint(data, true, async session => {
        expect(session.current()).toBe(true);
        expect(existsSync(deployLockPath(dir))).toBe(true);
        for (const path of markers) {
            writeFileSync(path, 'blocked');
            expect(session.current()).toBe(false);
            unlinkSync(path);
        }
        writeFileSync(file, JSON.stringify(diagnostic) + '\n');
        expect(session.current()).toBe(false);
        unlinkSync(file);
        expect(session.current()).toBe(false);
    });
    expect(existsSync(deployLockPath(dir))).toBe(false);
    await withFollowCheckpoint(data, true, blocked);
    expect(blocked).not.toHaveBeenCalled();
});

test('refuses a second name for the snapshot before a Store can restart', async () => {
    const { data, dir } = await checkpointFixture();
    const run = vi.fn(async () => true);
    linkSync(database(dir), join(dir, 'alias'));
    await expect(withFollowCheckpoint(data, true, run)).rejects.toThrow();
    expect(run).not.toHaveBeenCalled();
    expect(existsSync(deployLockPath(dir))).toBe(false);
});

test('an interrupted claim is replaced only for its exact work and sole outstanding Effect', async () => {
    const { data, dir, row } = await checkpointFixture();
    const work = { projectId: project.id, kind: 'reconciliation' as const, id: row.key }, intent = digest('original');
    await withFollowCheckpoint(data, true, async ({ store, journal }) => {
        const claim = store.claimWork(work, 'Overlord', 'follow', 'operations')!;
        journal.save({ ...row, stage: 'deliver', pending: { intent, action: { kind: 'ready', pr: 15, head: row.source, ready: true } } });
        store.putEffect({ id: intent, work, attemptId: claim.id, operation: 'github-pr-ready', target: 'fixture',
            authorization: 'fixture', payload: {}, expectedState: {}, status: 'uncertain', createdAt: now.toISOString(),
            dispatchedAt: now.toISOString(), verifiedAt: '', receipt: null, error: '', elapsedMs: 1 });
    });
    const resumed = await withFollowCheckpoint(data, false, async session => {
        const { store } = session;
        const prior = store.activeClaims()[0];
        const blocked = vi.fn(async () => false);
        await expect(withFollowClaim(session, digest('other'), intent, blocked)).rejects.toThrow();
        await expect(withFollowClaim(session, row.key, undefined, blocked)).rejects.toThrow();
        expect(blocked).not.toHaveBeenCalled();
        expect(store.activeClaims()).toEqual([prior]);
        const status = (id: string) => store.db.prepare('SELECT status FROM work_claims WHERE id=?').get(id)?.status;
        const fresh = await withFollowClaim(session, row.key, intent, async (id, current) => {
            expect(current()).toBe(true);
            expect(status(prior.id)).toBe('interrupted');
            expect(store.getEffect(intent)?.attemptId).toBe(prior.id);
            return id;
        });
        expect(fresh).not.toBe(prior.id);
        expect(status(fresh)).toBe('completed');
        await expect(withFollowClaim(session, row.key, intent, async () => { throw Error('Lost'); })).rejects.toThrow('Lost');
        expect(store.activeClaims()).toEqual([]);
        return true;
    });
    expect(resumed).toBe(true);
    expect(existsSync(deployLockPath(dir))).toBe(false);
});

test('only known review outcomes reach status and the backup covers the private evidence', async () => {
    const { dir, data, row } = await checkpointFixture();
    const record = { decisionId: digest('decision'), result: digest('result'), sessionHash: digest('reader'),
        head: row.source, fingerprint: digest('change'), outcome: 'approved' as const };
    await withFollowCheckpoint(data, true, async ({ journal, store }) => {
        journal.save({ ...row, stage: 'held' });
        const before = observerProof(store.db);
        journal.save({ ...row, stage: 'held', reviews: { preflight: record } });
        expect(observerProof(store.db)).not.toBe(before);
        journal.save({ ...row, key: digest('old'), stage: 'held' });
        journal.save({ ...row, key: digest('invalid'), stage: 'held', reviews: { approve: { ...record, outcome: 'private' as never } } });
    });
    const status = followStatus(dir);
    expect(status).toMatchObject([
        { proposalReview: null, candidateReview: null }, { proposalReview: null, candidateReview: null },
        { proposalReview: 'approved', candidateReview: null },
    ]);
    expect(JSON.stringify(status)).not.toMatch(/private|sessionHash|decisionId|fingerprint/);
});
