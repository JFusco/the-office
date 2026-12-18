import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { projectById } from '../../../server/office/projects';
import { RETAINED_PER_ACTION } from '../../../server/operations/request-retention';
import { restoreReferences } from '../../../server/release/restore-references';
import { Coordinator } from '../../../server/scheduling/coordination';
import { Engine } from '../../../server/scheduling/engine';
import { enqueueRequest } from '../../../server/scheduling/requests';
import { Store } from '../../../server/store/store';

test.each(['poll', 'refresh', 'observe-dependencies'])('%s survives retention when recovery interrupts its claim', async action => {
    const root = mkdtempSync(resolve(tmpdir(), 'office-read-recovery-'));
    const open = () => new Store(resolve(root, 'test.sqlite'), projectById('brain'), root);
    let store = open();
    const gaps = () => {
        const result: string[] = [];
        restoreReferences(store.db, store.project.id, store.state, result);
        return result;
    };
    function read(finish: boolean) {
        const request = enqueueRequest(store, action);
        const claim = store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id: request.id }, 'test', action, 'operations')!;
        // Operation completion commits before the scheduler's separate claim transaction.
        request.status = 'completed';
        store.emit('operation-finished', 'Synthetic read');
        if (finish) store.finishClaim(claim.id, 'completed');
        return request.id;
    }
    try {
        new Coordinator(store, new Engine(store)).activate(new Date());
        const id = read(false);
        store.close();
        store = open();
        store.recover();
        expect(store.db.prepare('SELECT status FROM work_claims').get()?.status).toBe('interrupted');
        expect(gaps()).toEqual([]);
        const coordinator = new Coordinator(store, new Engine(store));
        const ordinary = read(true);
        for (let i = 0; i < RETAINED_PER_ACTION; i++) read(true);
        store.state.paused = true;
        await coordinator.tick();
        const requests = coordinator.state.requests!;
        expect(requests.map(r => r.id)).toContain(id);
        expect(requests.map(r => r.id)).not.toContain(ordinary);
        expect(requests.filter(r => r.action === action)).toHaveLength(RETAINED_PER_ACTION + 1);
        expect(gaps()).toEqual([]);
        // Losing the original request is still a real restore gap.
        requests.splice(requests.findIndex(r => r.id === id), 1);
        expect(gaps()).toEqual([expect.stringContaining('admission request ' + id)]);
    } finally {
        store.close();
        rmSync(root, { recursive: true, force: true });
    }
});
