import { afterEach, expect, test, vi } from 'vitest';
import { restartStoppedWriters } from '../../../../../server/delivery/attempts/restart-stopped-writers';
import { unreplayableQuotaWriter } from '../../../../../server/delivery/attempts/quota/unreplayable';
import * as processes from '../../../../../server/workers/process';
import { refusedWriter } from '../../attempts/quota/refused-writer';
import { cleanupFakes } from '../../support/fake-github';
import { checkOutcome } from './outcome';

afterEach(() => { vi.restoreAllMocks(); vi.useRealTimers(); cleanupFakes(); });

test('19 an ambiguous quota refusal cannot authorize a replacement or adopt a linked PR', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date('2026-12-01T15:00:00Z'));
    vi.spyOn(processes, 'processGroupAlive').mockReturnValue(false);
    const { f, job, work, link, head } = refusedWriter();
    const linked = link();
    expect(unreplayableQuotaWriter(f.store, job)).toBe(false);
    work.quotaRefusal!.replaySafe = false;
    const original = structuredClone(work);
    f.store.save();
    await restartStoppedWriters(f.delivery);
    const { store, delivery } = f.reopen(), saved = delivery.jobs.find(row => row.id === job.id)!;
    expect(saved.writerRestartReadError).toContain('Observed linked PR #' + linked.number);
    expect(saved.writerRestartReadError).toContain('unresolved work');
    expect(saved.quotaAdoption).toBeUndefined();
    expect(store.state.workLog).toEqual([original]);
    checkOutcome({ held: unreplayableQuotaWriter(store, saved), head: saved.head, status: saved.status, pr: saved.pr,
        debits: saved.writerRestarts?.length ?? 0, owners: store.activeClaims().length, writes: f.state.mutations.length },
        { held: true, head, status: 'blocked', pr: 0, debits: 0, owners: 0, writes: 0 }, 'status', 'queued');
});
