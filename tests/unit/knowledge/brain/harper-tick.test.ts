import { expect, test, vi } from 'vitest';
import type { command } from '../../../../server/workers/process';
import { HarperTick } from '../../../../server/knowledge/brain/harper-tick';
import { fixture } from './harper-fixture';

test('independent, bounded, fence-counted work observes final curation by readback without resending', async () => {
    const { run, stores, receipt, advance, store, operations } = fixture('live');
    await run();
    const actions: string[] = [];
    let release!: () => void;
    const pending = new Promise<void>(resolve => { release = resolve; });
    const execute: typeof command = async (_, args) => {
        actions.push(args[1]);
        await pending;
        return receipt(actions.length === 1 ? 'absent' : actions.length <= 3 ? 'pending' : 'rejected');
    };
    const tick = new HarperTick(execute);
    const start = () => tick.start(stores, operations, () => false);
    const first = start();
    expect(operations.count).toBe(1);
    expect(start()).toBeUndefined();
    release();
    await first;
    expect(operations.count).toBe(0);
    await start();
    expect(actions).toEqual(['status', 'submit', 'status']);
    advance(3600000);
    await start();
    advance(3600000);
    await start();
    expect(actions).toEqual(['status', 'submit', 'status', 'status']);
    expect(store.db.prepare('SELECT status FROM harper_inbox_delivery').get()?.status).toBe('rejected');
});

test('sender and destination holds do not schedule work, retry a failed preflight only after a delay', async () => {
    const { run, stores, advance, brain, operations, effects } = fixture();
    await run();
    const execute = vi.fn<typeof command>(async () => { throw Error('private failure'); });
    const tick = new HarperTick(execute);
    const start = (fenced = false) => tick.start(stores, operations, () => fenced);
    await start(true);
    brain.state.draining = true;
    await start();
    brain.state.draining = false;
    vi.stubEnv('OFFICE_HARPER_SEND', undefined);
    await start();
    expect(execute).not.toHaveBeenCalled();
    vi.stubEnv('OFFICE_HARPER_SEND', '1');
    await start();
    await start();
    expect(execute).toHaveBeenCalledTimes(1);
    advance(3600000);
    await start();
    expect(execute).toHaveBeenCalledTimes(2);
    expect(effects()).toHaveLength(0);
    expect(operations.count).toBe(0);
});

test('a synchronous registration failure releases the tick and busy sources rotate', async () => {
    const first = fixture();
    await first.run();
    const second = fixture('shadow', 'Module Catalog', first.brain.project.repo);
    await second.run();
    expect(first.config.destinationSha256).toBe(second.config.destinationSha256);
    expect(first.config.release).not.toBe(second.config.release);
    expect(first.config.grantId).not.toBe(second.config.grantId);
    const { stores, operations } = first;
    stores.set(second.store.project.id, second.store);
    const seen: string[] = [];
    const tick = new HarperTick(async (_, __, options) => {
        seen.push(String(options?.cwd));
        throw Error('receiver unavailable');
    });
    const start = () => tick.start(stores, operations, () => false);
    vi.spyOn(operations, 'run').mockImplementationOnce(() => { throw Error('registration failed'); });
    await start();
    expect(seen).toHaveLength(0);
    await start();
    first.advance(3600000);
    await start();
    expect(seen).toEqual([first.config.release, second.config.release]);
    expect(operations.count).toBe(0);
});
