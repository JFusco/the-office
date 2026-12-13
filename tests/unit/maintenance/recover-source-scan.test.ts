import { readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { advanceRecovery } from '../../../server/overlord/advance-recovery';
import { caseHistory, finishCases, reserveCases } from '../../../server/overlord/recovery-journal';
import { workKey, type WorkTime } from '../../../src/shared';
import { eligibleSourceStop, recoverSourceScan } from '../../../server/maintenance/recover-source-scan';
import * as packets from '../../../server/maintenance/source-comparison-packet';
import { savedSourceEvidence } from '../../../server/maintenance/source-review-evidence';
import { supersedablePriorRuns } from '../../../server/maintenance/unverified-prior-runs';
import { digest } from '../../../server/store/readback-evidence';
import { scheduledWork, type OfficeEntry } from '../../../server/scheduling/scheduled-work';
import { sourceRecheckFixture } from './source-recheck-fixture';

const active = () => true;
const stopped = (store: OfficeEntry['store']) =>
    scheduledWork({ store } as OfficeEntry, new Map()).filter(item =>
        ['checkpoint', 'maintenance'].includes(item.work.kind) && item.eligibility.state === 'blocked');

test('one read settles four blocks across three failed scans, without completing a checkpoint or starting work', async () => {
    const { store, latest, runs, checkpoints, ids, execute } = sourceRecheckFixture();
    const before = structuredClone({ runs, checkpoints });
    expect(stopped(store)).toHaveLength(4);
    expect(store.state.outbox.filter(row => row.status === 'open')).toHaveLength(3);
    expect(supersedablePriorRuns(store, runs, false)).toBeNull();
    const result = await recoverSourceScan(store, ids, active, execute);
    expect(result).toMatchObject({ state: 'verified', proof: digest(runs.map(run => run.sourceRecheck?.proof)) });
    expect(stopped(store)).toEqual([]);
    expect(store.state.outbox.filter(row => row.status === 'open')).toEqual([]);
    expect(supersedablePriorRuns(store, runs, false)).toEqual([]);
    expect(checkpoints).toEqual(before.checkpoints);
    expect(runs.map(({ sourceRecheck: _, ...run }) => run)).toEqual(before.runs);
    expect(store.state.maintenance).toMatchObject({ lastDaily: '', ledger: 'Prior ledger' });
    expect(new Set(runs.map(run => run.sourceRecheck!.proof)).size).toBe(3);
    expect(new Set(runs.map(run => run.sourceRecheck!.packetId)).size).toBe(1);
    const { packetId, sha256 } = runs[0].sourceRecheck!;
    expect(savedSourceEvidence(store, { id: packetId, sourceComparison: { sha256, gaps: [] } }))
        .toMatchObject({ latest, issues: [{ issue: 7 }] });
    expect(execute.mock.calls.filter(([, args]) => args[1].includes('/issues?state=all'))).toHaveLength(1);
    expect(execute.mock.calls.filter(([, args]) => args[1].includes('/issues?state=open'))).toHaveLength(1);
    expect(execute.mock.calls.every(([, , options]) => options?.readOnly)).toBe(true);
    expect(store.state.workLog).toEqual([]);
    expect(store.db.prepare('SELECT 1 FROM effects').get()).toBeUndefined();
    execute.mockClear();
    expect(await recoverSourceScan(store, ids, active, execute)).toMatchObject({ state: 'held' });
    expect(execute).not.toHaveBeenCalled();
});

test.each(['step', 'worker', 'claim', 'effect', 'checkpoint', 'wrong stage', 'paused', 'duplicate'])(
    'reject an unsafe batch before reading (%s)', async mode => {
        const { store, ids, runs, checkpoints, execute } = sourceRecheckFixture();
        const work = { projectId: store.project.id, kind: 'maintenance' as const, id: ids[1] };
        if (mode === 'step') runs[1].steps.push({} as never);
        if (mode === 'worker') store.state.workLog = [{ requestId: ids[1] } as WorkTime];
        if (mode === 'claim') store.claimWork(work, 'scheduler', 'source-scan');
        if (mode === 'effect') store.db.prepare('INSERT INTO effects VALUES(?,?,?,?)')
            .run('write', workKey({ ...work, kind: 'delivery' }), 'uncertain', '{}');
        if (mode === 'checkpoint') checkpoints[1].runId = ids[0];
        if (mode === 'wrong stage') runs[1].stage = 'source-review';
        if (mode === 'paused') store.state.paused = true;
        if (mode === 'duplicate') ids.push(ids[1]);
        if (!['paused', 'duplicate'].includes(mode)) {
            expect(eligibleSourceStop(store, ids[1])).toBe(false);
            expect(eligibleSourceStop(store, ids[2])).toBe(true);
        }
        expect(await recoverSourceScan(store, ids, active, execute)).toMatchObject({ state: mode === 'paused' ? 'waiting' : 'held' });
        expect(execute).not.toHaveBeenCalled();
        expect(runs.some(run => run.sourceRecheck)).toBe(false);
    });

test.each(['owner', 'stop', 'late effect', 'gaps', 'corrupt', 'new scan'])(
    'no partial settlement when a final check fails (%s)', async mode => {
        const { store, repo, latest, runs, ids, execute, provider } = sourceRecheckFixture();
        provider.gap = mode === 'gaps';
        provider.onLatest = () => {
            if (mode === 'stop') runs[2].startedAt = 'changed';
            if (mode === 'new scan') latest.attempt++;
            if (mode === 'late effect') store.db.prepare('INSERT INTO effects VALUES(?,?,?,?)')
                .run('late', 'another-work', 'dispatching', JSON.stringify({ attemptId: ids[1] }));
            if (mode === 'corrupt') writeFileSync(join(repo, 'runs', readdirSync(join(repo, 'runs'))[0], 'source-comparisons.json'), '{}');
        };
        const result = await recoverSourceScan(store, ids, () => mode !== 'owner', execute);
        expect(result.state).toEqual(['gaps', 'corrupt'].includes(mode) ? 'held' : 'waiting');
        expect(runs.some(run => run.sourceRecheck)).toBe(false);
        expect(store.state.outbox.filter(row => row.status === 'open')).toHaveLength(3);
    });

test('timeouts wait and oversized packets hold without leaking provider output or recording a success', async () => {
    const { store, runs, ids, execute } = sourceRecheckFixture();
    execute.mockRejectedValueOnce(Error('gh read timed out: private response'));
    const first = await recoverSourceScan(store, ids, active, execute);
    expect(first.state).toBe('waiting');
    expect(first.reason).not.toContain('private');
    const write = vi.spyOn(packets, 'writeComparisonPacket').mockImplementationOnce(() => { throw new packets.SourceComparisonLimit(); });
    try {
        const second = await recoverSourceScan(store, ids, active, execute);
        expect(second).toMatchObject({ state: 'held', reason: expect.stringContaining('128 MiB') });
        expect(runs.some(run => run.sourceRecheck)).toBe(false);
    } finally { write.mockRestore(); }
});

test('queued maintenance and a temporary provider read wait without consuming an unrelated stop', async () => {
    const { store, runs, ids, execute } = sourceRecheckFixture();
    const release = 'a'.repeat(40);
    const id = ids[0];
    const item = { projectId: store.project.id, id, route: 'source' as const, key: digest(id), rows: [], incidents: [], evidence: digest('stop') };
    const reserved = reserveCases(store, [item], release);
    const [verified] = finishCases(store, reserved, { state: 'verified', reason: 'checked', proof: digest('original proof') });
    const fresh = { ...item, id: ids[1], key: digest(ids[1]) };
    const journal = () => store.db.prepare('SELECT body FROM overlord_recoveries ORDER BY sequence')
        .all().map(row => JSON.parse(String(row.body)));
    // Fail closed if a case reaches admission, so the default source handler cannot contact a provider.
    const admit = vi.fn(() => false);

    runs.push({ ...runs[0], id: 'other', checkpointId: undefined, status: 'queued' });
    expect(eligibleSourceStop(store, fresh.id)).toBe(true);
    const held = await advanceRecovery(store, release, () => [item, fresh], undefined, admit);
    expect(held).toMatchObject([{ key: item.key, state: 'held' }]);
    const [withdrawal] = caseHistory(store);
    expect(withdrawal).toMatchObject({ state: 'held', withdrawn: true, proof: verified.proof, attempt: verified.attempt });
    const records = [reserved[0], verified, withdrawal];
    expect(journal()).toEqual(records);
    expect(await recoverSourceScan(store, ids, active, execute)).toMatchObject({ state: 'waiting' });
    expect(execute).not.toHaveBeenCalled();

    runs.pop();
    expect(await advanceRecovery(store, release, () => [item], undefined, admit)).toEqual(held);
    expect(journal()).toEqual(records);
    expect(admit).not.toHaveBeenCalled();
    execute.mockRejectedValueOnce(Error('provider busy'));
    expect(await recoverSourceScan(store, ids, active, execute)).toMatchObject({ state: 'waiting' });
    expect(stopped(store)).toHaveLength(4);
});

test('a failed journal commit rolls back every receipt, event and outbox change', async () => {
    const { store, ids, execute } = sourceRecheckFixture();
    const before = structuredClone(store.state);
    const commit = vi.fn(() => {
        if (store.db.isTransaction) throw Error('Commit failed');
    });
    const result = await recoverSourceScan(store, ids, active, execute, commit);
    expect(commit).toHaveBeenCalledWith(expect.objectContaining({ state: 'verified', proof: expect.stringMatching(/^[a-f0-9]{64}$/) }));
    expect(result.state).toBe('waiting');
    expect(store.state).toEqual(before);
    expect(stopped(store)).toHaveLength(4);
});
