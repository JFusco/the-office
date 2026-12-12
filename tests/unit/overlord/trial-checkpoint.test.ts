import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { expect, test } from 'vitest';
import { withTrialCheckpoint, type TrialSession } from '../../../server/overlord/trial-checkpoint';
import { appTrial } from '../../../server/overlord/app-trial';
import { checkpoint } from '../../../server/overlord/checkpoint';
import { database } from '../../../server/overlord/read-checkpoint';
import { observe } from '../../../server/overlord/observe';
import { deployLockPath } from '../../../server/release/deploy-lock';
import { deployPaths } from '../../../server/release/deploy-paths';
import { observerProof } from '../../../server/release/observer-proof';
import { fixture, now } from './fixture';
import { actions, preState, trialFixture } from './trial-fixture';

async function setup() {
    const { dir: data, source } = fixture();
    const dir = join(data, 'overlord');
    await observe(dir, source, now);
    return { data, dir };
}

test('opening an unknown checkpoint never creates a Store, previews only touch an isolated copy', async () => {
    const { data, dir } = await setup();
    const original = checkpoint(dir);
    await withTrialCheckpoint(data, 'inspect', 'one', async session => {
        expect(session.dir).not.toBe(dir);
        expect(session.owns() || session.enabled()).toBe(false);
        session.store.db.exec('DELETE FROM overlord_checkpoint');
    });
    expect(checkpoint(dir)).toEqual(original);
    const absent = fixture().dir;
    mkdirSync(join(absent, 'overlord'));
    await expect(withTrialCheckpoint(absent, 'preview', 'one', async () => {})).rejects.toThrow();
    expect(checkpoint(join(absent, 'overlord')).last).toBeNull();
});

test('a competing trial is refused, pause during a claim stops dispatch and read-back remains available', async () => {
    const { data, dir } = await setup();
    await withTrialCheckpoint(data, 'qualify', 'one', async session => {
        expect(session.owns() && session.enabled()).toBe(true);
        await expect(withTrialCheckpoint(data, 'qualify', 'two', async () => {})).rejects.toThrow();
        writeFileSync(join(dir, 'PAUSE'), '');
        expect(session.enabled()).toBe(false);
    });
    expect(checkpoint(dir).pending).toBe(false);
    await expect(withTrialCheckpoint(data, 'promote', 'one', async () => {})).rejects.toThrow();
    await withTrialCheckpoint(data, 'reconcile', 'one', async session => {
        expect(session.owns()).toBe(true);
        expect(session.enabled()).toBe(false);
    });
});

test.each(['stop', 'deploy'])('the service %s marker prevents new trials', async which => {
    const { data } = await setup();
    mkdirSync(deployPaths(data).directory);
    writeFileSync(which === 'stop' ? deployPaths(data).stop : deployLockPath(data), '');
    await expect(withTrialCheckpoint(data, 'qualify', 'one', async () => {})).rejects.toThrow();
});

test('an interrupted claim blocks unrelated work and can retire its stale unsent trial', async () => {
    const { data, dir } = await setup();
    const f = trialFixture(), action = actions[4], id = 'one';
    const connect = (session: TrialSession) => appTrial({ ...f.access, ...session }, f.provider);
    await withTrialCheckpoint(data, 'qualify', id, async session => {
        const trial = connect(session);
        const { beforeDigest } = await trial.preview(id, action);
        f.provider.credentialCheck.mockRejectedValueOnce(Error('Interrupted before dispatch'));
        await expect(trial.qualify(id, action, beforeDigest)).rejects.toThrow();
        const row = session.store.getEffect(id)!;
        session.store.putEffect({ ...row, status: 'prepared', error: '' });
        const c = session.store.activeClaims()[0];
        session.store.db.prepare('UPDATE work_claims SET body=? WHERE id=?').run(JSON.stringify({ ...c, claimedAt: now.toISOString() }), c.id);
        expect(session.owns()).toBe(false);
    });
    expect(checkpoint(dir).pending).toBe(true);
    await expect(withTrialCheckpoint(data, 'qualify', 'two', async () => {})).rejects.toThrow();
    await expect(withTrialCheckpoint(data, 'revoke', 'two', async () => {})).rejects.toThrow();
    await expect(withTrialCheckpoint(data, 'reconcile', id, async () => {})).rejects.toThrow();
    f.provider.preState.mockResolvedValue({ ...preState(action), attempt: 2 });
    await expect(withTrialCheckpoint(data, 'preview', id, session => connect(session).preview(id, action))).rejects.toThrow();
    writeFileSync(join(dir, 'PAUSE'), '');
    await withTrialCheckpoint(data, 'revoke', id, async session => {
        expect(session.owns()).toBe(true);
        expect(session.enabled()).toBe(false);
        const trial = connect(session), row = session.store.getEffect(id)!;
        session.store.putEffect({ ...row, dispatchedAt: now.toISOString() });
        expect(() => trial.revoke(id)).toThrow();
        session.store.putEffect(row);
        expect(trial.revoke(id)).toMatchObject({ status: 'rejected', activation: 'never-activated', receipt: null });
        expect(session.store.getEffect(id)).toEqual({
            ...row, status: 'rejected', error: 'Operator retired the prepared Office App trial before dispatch',
        });
    });
    expect(checkpoint(dir).pending).toBe(false);
    expect(f.provider.dispatch).not.toHaveBeenCalled();
});

test('the restore proof includes the route activation and rollback state', async () => {
    const { dir } = await setup();
    const db = new DatabaseSync(database(dir));
    try {
        const prior = observerProof(db);
        db.prepare('INSERT INTO github_write_routes VALUES (?,?,?,?)').run('project', 'merge', 'proof', 'active');
        const active = observerProof(db);
        expect(active).not.toBe(prior);
        db.exec("UPDATE github_write_routes SET state='revoked'");
        expect(observerProof(db)).not.toBe(active);
    } finally { db.close(); }
});
