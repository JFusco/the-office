import { renameSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import type { command } from '../../../../server/workers/process';
import { harperOffer } from '../../../../server/knowledge/brain/harper-requests';
import { deliverRequest } from '../../../../server/knowledge/brain/harper-dispatch';
import { fixture } from './harper-fixture';

test.each(['shadow', 'live'] as const)('a %s submission needs independent readback and persists no private content', async mode => {
    const { run, store, request, brain, proposal, config, effects, receipt } = fixture(mode);
    await run();
    const result = mode === 'live' ? 'pending' : 'shadow';
    const actions: string[] = [];
    const execute: typeof command = async (_, args) => {
        actions.push(args[1]);
        if (args[1] === 'submit') expect(effects()[0].status).toBe('dispatching');
        return receipt(actions.length === 1 ? 'absent' : result);
    };
    await deliverRequest(store, brain.project, request(), () => true, execute);
    expect(actions).toEqual(['status', 'submit', 'status']);
    expect(effects()).toMatchObject([{ status: 'verified', receipt: result }]);
    const visible = JSON.stringify([store.state.events, effects()]);
    for (const value of [proposal.practice, proposal.check, proposal.evidenceId, config.grantId, config.release, config.publicKey, 'signature'])
        expect(visible).not.toContain(value);
    expect(store.db.prepare('SELECT status FROM harper_inbox_delivery').get()?.status).toBe(result);
});

test.each(['lost response', 'missing confirmation', 'restart'])('after %s only status can resolve uncertainty', async fault => {
    const { run, store, request, brain, effects, receipt } = fixture('live');
    await run();
    const actions: string[] = [];
    let seen = false;
    const execute: typeof command = async (_, args) => {
        actions.push(args[1]);
        if (args[1] === 'submit') {
            if (fault !== 'missing confirmation') throw Error('private diagnostic');
            return receipt('pending');
        }
        return receipt(seen ? 'accepted' : 'absent');
    };
    const attempt = () => deliverRequest(store, brain.project, request(), () => true, execute);
    await expect(attempt()).rejects.toThrow();
    expect(effects()).toMatchObject([{ status: 'uncertain' }]);
    expect(JSON.stringify(effects())).not.toContain('private diagnostic');
    if (fault === 'restart') store.updateEffect(effects()[0].id, 'uncertain', row => { row.status = 'dispatching'; });
    await attempt();
    expect(effects()[0].status).not.toBe('verified');
    seen = true;
    await attempt();
    expect(effects()).toMatchObject([{ status: 'verified', receipt: 'accepted' }]);
    expect(actions.filter(action => action === 'submit')).toHaveLength(1);
});

test.each(['fence', 'pause'])('a %s during preflight resumes only when the original attempt was unsent', async fault => {
    const { run, store, request, brain, receipt, effects } = fixture();
    await run();
    const source = request();
    let held = true, fenced = false, sent = false;
    const execute = vi.fn<typeof command>(async (_, args) => {
        if (fault === 'fence' && held) fenced = true;
        if (args[1] === 'submit') sent = true;
        return receipt(sent ? 'shadow' : 'absent');
    });
    // Pause when a prepared intent has committed, before dispatch.
    store.commitListeners.add(() => {
        if (fault === 'pause' && held && effects()[0]?.status === 'prepared') store.state.paused = true;
    });
    const attempt = () => deliverRequest(store, brain.project, source, () => !fenced, execute);
    if (fault === 'pause') {
        await expect(attempt()).rejects.toThrow();
        expect(effects()).toMatchObject([{ status: 'rejected', dispatchedAt: '' }]);
    } else {
        await attempt();
        expect(effects()).toHaveLength(0);
    }
    expect(sent).toBe(false);
    held = fenced = store.state.paused = false;
    await attempt();
    expect(effects().filter(row => row.status === 'verified')).toHaveLength(1);
    expect(execute.mock.calls.filter(([, args]) => args[1] === 'submit')).toHaveLength(1);
});

test('a settled grant and lesson do not consume a slot again after terminal cleanup', async () => {
    const { run, store, request, brain, proposal, receipt, rows } = fixture();
    await run();
    let sent = false;
    await deliverRequest(store, brain.project, request(), () => true, async (_, args) => {
        if (args[1] === 'submit') sent = true;
        return receipt(sent ? 'shadow' : 'absent');
    });
    const offer = harperOffer(store, proposal.when + ' ' + proposal.check)!;
    store.transaction(() => offer.record({ ...proposal, key: rows()[0].key }));
    expect(store.db.prepare('SELECT * FROM harper_inbox_requests').all()).toHaveLength(0);
    expect(rows()).toHaveLength(1);
});

test.each(['guard', 'signer', 'unknown'])('only a proven pre-launch refusal can resume after %s failure', async fault => {
    const { run, store, request, brain, receipt, directory, effects } = fixture();
    await run();
    const source = request();
    const key = join(directory, 'harper-sender.pk8');
    let blocked = true, fenced = false, submissions = 0, launched = false;
    const execute: typeof command = async (program, args, options) => {
        if (args[1] === 'submit') {
            submissions++;
            if (fault === 'unknown') throw Error('no launch data');
            fenced = blocked;
            options!.checkLaunch!(program, args, options?.cwd, options!.replaceEnv!, undefined, undefined);
            options!.onSpawn!(1);
            launched = true;
        } else if (fault === 'signer' && blocked) renameSync(key, key + '.hold');
        return receipt(launched ? 'shadow' : 'absent');
    };
    const attempt = () => deliverRequest(store, brain.project, source, () => !fenced, execute);
    if (fault === 'unknown') {
        await expect(attempt()).rejects.toThrow();
        await attempt();
        expect(effects()).toMatchObject([{ status: 'uncertain' }]);
        expect(submissions).toBe(1);
        return;
    }
    await attempt();
    expect(launched).toBe(false);
    expect(effects()).toMatchObject([{ status: 'rejected', receipt: 'refused-before-launch' }]);
    if (fault === 'signer') {
        // Simulate dying after persisting the proof but before verification.
        store.updateEffect(effects()[0].id, 'rejected', row => { row.status = 'dispatching'; });
        store.recover();
        expect(effects()).toMatchObject([{ status: 'uncertain', receipt: 'refused-before-launch' }]);
        renameSync(key + '.hold', key);
    }
    fenced = blocked = false;
    await attempt();
    expect(launched).toBe(true);
    expect(effects().filter(effect => effect.status === 'verified')).toHaveLength(1);
});

test('a pre-existing receipt is tracked without inventing a local Effect or submitting after a missed read', async () => {
    const { run, store, request, brain, proposal, rows, effects, receipt } = fixture('live');
    await run();
    const source = request();
    const statuses = ['pending', 'absent', 'accepted'];
    const execute = vi.fn<typeof command>(async () => receipt(statuses.shift()!));
    const status = () => store.db.prepare('SELECT status FROM harper_inbox_delivery').get()?.status;
    for (const expected of ['pending', 'pending', 'accepted']) {
        await deliverRequest(store, brain.project, source, () => true, execute);
        expect(status()).toBe(expected);
    }
    expect(execute.mock.calls.map(([, args]) => args[1])).toEqual(['status', 'status', 'status']);
    expect(effects()).toHaveLength(0);
    const offer = harperOffer(store, proposal.when + ' ' + proposal.check)!;
    store.transaction(() => offer.record({ ...proposal, key: rows()[0].key }));
    expect(store.db.prepare('SELECT * FROM harper_inbox_requests').all()).toHaveLength(0);
    expect(store.db.prepare('SELECT * FROM harper_inbox_observed').all()).toHaveLength(1);
});
