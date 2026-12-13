import { RepairStop } from '../../../server/overlord/repair-stop';
import { existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { followStatus, withFollowCheckpoint } from '../../../server/overlord/follow-checkpoint';
import { operations } from '../../../server/overlord/follow-operations';
import { followWake } from '../../../server/overlord/follow-wake';
import { project } from '../../../server/overlord/read-checkpoint';
import { repairAction } from '../../../server/overlord/repair-action';
import { digest, repairCase } from '../../../server/overlord/repair-case';
import { repairPairReady } from '../../../server/overlord/repair-pair';
import { deployLockPath } from '../../../server/release/deploy-lock';
import { writeDeployStop } from '../../../server/release/deploy-stop';
import { fileDigest, MANIFEST_FILE, readManifest } from '../../../server/release/release-manifest';
import { releasePaths } from '../../../server/release/release-paths';
import { buildFakeRelease } from '../release/deploy-world';
import { APP } from '../github/identity/support/route-fixture';
import { reviewRoute } from '../incidents/repair/resume-fixture';
import { checkpointFixture, diagnostic } from './follow-checkpoint-fixture';
import { admission, fixing } from './repair-fixture';

vi.mock('../../../server/overlord/repair-pair', () => ({ repairPairReady: vi.fn() }));

type Wiring = NonNullable<Parameters<typeof followWake>[3]>;
type Office = ReturnType<Wiring['followOffice']>;
type Step = ReturnType<Wiring['operations']>['step'];
const merge = 'f'.repeat(40), fixEvent = 'bind-' + digest('original');

function build(data: string, source: string, marker = merge) {
    const directory = buildFakeRelease(data, merge, marker);
    const manifestDigest = fileDigest(join(directory, MANIFEST_FILE));
    const active = { version: 1, commit: merge, hash: readManifest(directory)!.hash, manifestDigest,
        previous: source, operation: 'deploy-test', serviceInstanceId: 'another', activatedAt: new Date().toISOString() };
    return { manifestDigest, activate: () => writeFileSync(releasePaths(data).active, JSON.stringify(active)) };
}

async function wakeFixture() {
    const f = await checkpointFixture();
    const { row, incident, data, observation } = f;
    const entry = { incident, instance: row.instance, source: row.source };
    const active = vi.fn<Office['active']>(async () => entry);
    const unexpected = async () => { throw Error('Unexpected provider call'); };
    const step = vi.fn<Step>(async () => ({ stage: 'diagnose' as const, incident: row.id, reason: 'fixture' }));
    const idle = vi.fn(async () => true);
    const deployFollow = vi.fn<Wiring['deployFollow']>(unexpected);
    const wiring: Wiring = {
        followOffice: () => ({ active, inspectRelease: unexpected, evidence: unexpected, event: unexpected }),
        operations: () => ({ idle, step }), deployFollow,
    };
    const checked = { mode: 'drive', status: 'checked', observation };
    const wake = (input: Parameters<typeof followWake>[2] = checked) => followWake(data, 4318, input, wiring);
    return { ...f, checked, entry, active, idle, step, deployFollow, wiring, wake };
}

test.each(['fingerprint', 'episode', 'instance', 'release', 'drop'] as const)(
    'current selection must still match the observed owner after %s drift', async change => {
        const f = await wakeFixture();
        if (change === 'fingerprint') f.incident.fingerprint = digest('different');
        if (change === 'episode') f.incident.subjects[0].episodeCount++;
        if (change === 'instance') f.entry.instance = 'restarted';
        if (change === 'release') f.entry.source = 'c'.repeat(40);
        if (change === 'drop') f.active.mockResolvedValue(null);
        await f.wake();
        expect(f.active).toHaveBeenCalledWith(f.row.id);
        expect(f.step).not.toHaveBeenCalled();
        expect(followStatus(f.dir)).toEqual([]);
    });

test('a saved case on a restarted Office is held and the next wake selects another case', async () => {
    const f = await wakeFixture();
    const second = structuredClone(f.incident);
    second.id = 'inc-' + '9'.repeat(16);
    second.fingerprint = digest('second');
    f.observation.instance = 'restarted';
    f.observation.rows = [...f.observation.rows, { ...f.observation.rows[0], id: second.id, cause: second.fingerprint }];
    f.active.mockImplementation(async (id, original) => {
        if (original?.instance) return null;
        return { ...f.entry, instance: 'restarted', incident: id === second.id ? second : f.incident };
    });
    const unexpected = async () => { throw Error('Unexpected action'); };
    f.wiring.operations = input => input.row.id === second.id ? { idle: f.idle, step: f.step } : operations(input, {
        approvedBot: () => APP, inspectRepair: async ({ incident }) => { await incident(); return null; },
        followWorker: () => ({ diagnose: unexpected, prepare: unexpected }), publishApproved: unexpected,
    });
    await withFollowCheckpoint(f.data, true, async ({ journal }) => journal.save(f.row));
    await f.wake();
    expect(followStatus(f.dir)).toMatchObject([{ incident: f.row.id, stage: 'held', reason: 'Office instance changed.' }]);
    await f.wake();
    expect(followStatus(f.dir)).toMatchObject([{ incident: second.id, stage: 'diagnose' }, { incident: f.row.id, stage: 'held' }]);
});

test.each(['refused', 'wrong-work', 'wrong-authorization', 'wrong-operation', 'wrong-target', 'wrong-payload',
    'unexpected-receipt', 'dispatched', 'uncertain'] as const)('reloads a %s App Effect without replacing its intent', async state => {
    const f = await wakeFixture(), intent = digest('original intent');
    const action = { kind: 'issue' as const, title: 'Fixture', body: 'Fixture body', labels: ['area:ui', 'bug'] };
    const { target, operation } = repairAction(action);
    const second = structuredClone(f.incident);
    second.id = 'inc-' + '9'.repeat(16);
    second.fingerprint = digest('second');
    f.observation.rows = [...f.observation.rows, { ...f.observation.rows[0], id: second.id, cause: second.fingerprint }];
    f.active.mockImplementation(async id => ({ ...f.entry, incident: id === second.id ? second : f.incident }));
    const unexpected = async () => { throw Error('Unexpected action'); };
    const readBack = vi.fn(async () => { throw Error('Original read-back unavailable'); });
    f.wiring.operations = input => input.row.id === second.id ? { idle: f.idle, step: f.step } : operations(input, {
        approvedBot: () => APP, inspectRepair: unexpected,
        followWorker: () => ({ diagnose: unexpected, prepare: unexpected }), publishApproved: readBack,
    });
    const effect = await withFollowCheckpoint(f.data, true, async ({ journal, store }) => {
        journal.save({ ...f.row, stage: 'deliver', pending: { action, intent } });
        const at = store.clock.now().toISOString();
        store.putEffect({ id: intent, attemptId: 'prior-claim', status: state === 'uncertain' ? 'uncertain' : 'rejected',
            work: { projectId: project.id, kind: 'reconciliation', id: state === 'wrong-work' ? digest('other') : f.row.key },
            authorization: state === 'wrong-authorization' ? 'overlord-app-trial' : 'office-repair',
            operation: state === 'wrong-operation' ? 'github-pr-create' : operation,
            target: state === 'wrong-target' ? target + ':other' : target,
            payload: state === 'wrong-payload' ? { ...action, title: 'Different' } : action, expectedState: {},
            createdAt: at, verifiedAt: '', dispatchedAt: state === 'dispatched' || state === 'uncertain' ? at : '',
            receipt: state === 'unexpected-receipt' ? { record: 'unknown' } : null, error: 'preflight refused', elapsedMs: null });
        return store.getEffect(intent);
    });
    await f.wake();
    await withFollowCheckpoint(f.data, true, async ({ journal, store }) => {
        expect(store.getEffect(intent)).toEqual(effect);
        expect(store.db.prepare('SELECT COUNT(*) AS count FROM effects').get()?.count).toBe(1);
        const saved = journal.find(f.row.key);
        if (state === 'refused') {
            expect(saved).toMatchObject({ stage: 'held', reason: 'The original App request was refused before dispatch.' });
            expect(saved?.pending).toBeUndefined();
        } else expect(saved?.pending).toEqual({ action, intent });
    });
    if (state === 'refused') {
        expect(readBack).not.toHaveBeenCalled();
        await f.wake();
        expect(followStatus(f.dir)).toMatchObject([{ incident: second.id, stage: 'diagnose' }, { incident: f.row.id, stage: 'held' }]);
    } else {
        expect(readBack).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ id: intent, action }));
        expect(f.step).not.toHaveBeenCalled();
    }
});

test('skips a held episode in observer order and resumes the one active case after it leaves the open list', async () => {
    const f = await wakeFixture();
    const second = structuredClone(f.incident);
    second.id = 'inc-' + '9'.repeat(16);
    second.fingerprint = digest('second');
    second.subjects[0].id = 'another';
    const next = repairCase(second);
    f.observation.rows = [...f.observation.rows, { ...f.observation.rows[0], id: second.id, cause: second.fingerprint,
        digests: next.subjects.map(s => s.digest) }];
    await withFollowCheckpoint(f.data, true, async ({ journal, store }) => {
        store.claimWork({ projectId: project.id, kind: 'reconciliation', id: f.row.key }, 'Overlord', 'follow', 'operations');
        journal.save({ ...f.row, stage: 'held' });
    });
    await f.wake({ status: 'reconcile' });
    expect(f.step).not.toHaveBeenCalled();
    f.active.mockImplementation(async id => id === second.id ? { ...f.entry, incident: second } : f.entry);
    await f.wake();
    expect(f.active.mock.calls.map(([id]) => id)).toEqual([f.row.id, second.id]);
    expect(followStatus(f.dir)).toMatchObject([{ incident: second.id, stage: 'diagnose' }, { incident: f.row.id, stage: 'held' }]);
    await f.wake({ ...f.checked, observation: { ...f.observation, selected: null, rows: [] } });
    expect(f.step).toHaveBeenCalledTimes(2);
    expect(f.active).toHaveBeenCalledTimes(2);
    const saved = await withFollowCheckpoint(f.data, false, async ({ journal }) => journal.active());
    expect(saved?.key).toBe(next.key);
});

test('a recognized held review preserves its safe explanation without authorizing a repeat', async () => {
    const f = await wakeFixture();
    f.step.mockImplementationOnce(async () => {
        writeFileSync(f.dir + '/' + f.row.key + '/' + digest('decision') + '.attempts.json', '{}');
        throw new RepairStop('refused', 'preflight');
    });
    await f.wake();
    await f.wake();
    expect(f.step).toHaveBeenCalledOnce();
    expect(followStatus(f.dir)).toMatchObject([{ stage: 'held', reason: 'Proposal review. The reviewer declined the change.' }]);
});

test.each([
    ['Office source release changed.', 'The Office source release changed.'],
    ['Office instance changed.', 'The Office instance changed.'],
    ['changed or expired repair', 'The repair changed or expired.'],
])('the wake retains proposal approval when recheck reports %s', async (drift, reason) => {
    const f = await wakeFixture();
    const fresh = fixing(admission({ id: '1' }));
    const { incident, claim, source } = fresh;
    incident.cause.kind = 'display-regression';
    const bindings = repairCase(incident).subjects.map(subject => ({ ...subject, disposition: 'route',
        route: reviewRoute('1'), boundary: { kind: 'stage-left', stage: 'review' } }));
    writeFileSync(f.file, JSON.stringify({ ...diagnostic, mode: 'deliver', grant: {
        claim, source, bindings, files: ['src/health/status.ts'], test: 'tests/unit/ui/row.test.ts',
    } }));
    await withFollowCheckpoint(f.data, true, async ({ hash, journal }) => journal.save({ ...f.row, id: incident.id,
        key: claim, source, policy: hash, stage: 'prepare', issue: fresh.search.issue!.number,
        diagnosis: { route: 'display', summary: 'Fixture display mismatch.' } }));
    f.active.mockResolvedValue({ ...f.entry, incident, source });
    vi.mocked(repairPairReady).mockResolvedValueOnce(true);
    const unexpected = async () => { throw Error('Unexpected action'); };
    let reviewed = false;
    f.wiring.operations = input => operations(input, {
        approvedBot: () => APP, publishApproved: unexpected,
        async inspectRepair({ incident, caseDrift }) {
            if (!reviewed) return await incident() ? fresh : null;
            caseDrift?.(drift);
            return null;
        },
        followWorker: (_policy, row, dir, _data, _bot, _current, recheck, _evidence, _execute, _session, checkpoint) => ({
            diagnose: unexpected,
            async prepare() {
                const decisionId = digest('preflight');
                for (const attempt of [digest('diagnose'), decisionId])
                    writeFileSync(join(dir, attempt + '.attempts.json'), '{}');
                row.reviews = { preflight: { decisionId, head: source, fingerprint: digest('proposal'),
                    sessionHash: digest('reader'), result: digest('result'), outcome: 'approved' } };
                checkpoint!();
                reviewed = true;
                if (!await recheck()) throw new RepairStop('ownership', 'preflight');
                throw Error('Unexpected successful recheck');
            },
        }),
    });
    await f.wake({ status: 'reconcile' });
    expect(followStatus(f.dir)).toMatchObject([{ claim, stage: 'held', proposalReview: 'approved', candidateReview: null, reason }]);
});

test('an unconfirmed worker is held once and the original case is excluded from later selection', async () => {
    const f = await wakeFixture();
    f.step.mockImplementationOnce(async () => {
        writeFileSync(f.dir + '/' + f.row.key + '/' + digest('decision') + '.attempts.json', '{}');
        throw Error('private failure');
    });
    await f.wake({ ...f.checked, mode: 'observe' });
    expect(f.active).not.toHaveBeenCalled();
    await f.wake();
    await f.wake();
    expect(f.step).toHaveBeenCalledOnce();
    expect(followStatus(f.dir)).toMatchObject([{ incident: f.row.id, stage: 'held' }]);
    expect(JSON.stringify(followStatus(f.dir))).not.toContain('private failure');
});

test('a different policy pin cannot take over the prior incomplete decision', async () => {
    const f = await wakeFixture();
    await f.wake();
    writeFileSync(f.file, JSON.stringify(diagnostic) + '\n');
    await f.wake({ status: 'reconcile', mode: 'drive' });
    expect(f.step).toHaveBeenCalledOnce();
    expect(followStatus(f.dir)).toMatchObject([{ incident: f.row.id, stage: 'diagnose' }]);
});

test.each(['ok', 'failed', 'changed'] as const)('deployment %s checks current ownership and releases the lock around the controller', async outcome => {
    const f = await wakeFixture(), lock = deployLockPath(f.dir);
    const calls: string[] = [];
    f.wiring.operations = ({ session, row }) => ({
        async idle(expectedMain) {
            if (expectedMain !== undefined && expectedMain !== merge) return false;
            calls.push(existsSync(lock) && session.store.activeClaims().length === 0 ? 'checked' : 'unsafe');
            return true;
        },
        async step(_claim, reserve) {
            row.merge = merge;
            row.fixEvent = fixEvent;
            row.stage = 'release';
            row.launch = 'reserved';
            session.journal.save(row);
            reserve(structuredClone(row));
            return { stage: row.stage, reason: row.reason, incident: row.id };
        },
    });
    f.deployFollow.mockImplementation(async ({ current, row, recordBuild }) => {
        expect(existsSync(lock)).toBe(false);
        expect(row.launch).toBe('reserved');
        expect(await current('b'.repeat(40))).toBe(false);
        expect(await current(merge)).toBe(true);
        expect(existsSync(lock)).toBe(false);
        if (outcome === 'changed') {
            await withFollowCheckpoint(f.data, false, async ({ journal }) => journal.save({ ...row, reason: 'new owner evidence' }));
            expect(await current()).toBe(false);
            expect(await recordBuild(digest('another build'))).toBe(false);
        }
        if (outcome === 'ok') {
            const target = build(f.data, row.source);
            expect(await recordBuild(target.manifestDigest, 'b'.repeat(40))).toBe(false);
            expect(await recordBuild(target.manifestDigest, merge)).toBe(true);
            expect(await recordBuild(digest('second build'))).toBe(false);
            expect(existsSync(lock)).toBe(false);
            target.activate();
        }
        return outcome === 'ok';
    });
    await f.wake();
    expect(f.deployFollow).toHaveBeenCalledOnce();
    expect(calls).toEqual(outcome === 'ok' ? ['checked', 'checked'] : ['checked']);
    expect(existsSync(lock)).toBe(false);
    const saved = await withFollowCheckpoint(f.data, true, async ({ journal }) => journal.find(f.row.key));
    if (outcome === 'changed') expect(saved).toMatchObject({ launch: 'reserved', reason: 'new owner evidence' });
    else expect(saved).toMatchObject({ launch: 'returned', stage: outcome === 'ok' ? 'observe' : 'held' });
});

test('a provider read outage before worker reservation keeps the diagnosis due', async () => {
    const f = await wakeFixture();
    f.step.mockRejectedValueOnce(Error('unavailable'));
    await f.wake();
    await f.wake();
    expect(f.step).toHaveBeenCalledTimes(2);
    expect(followStatus(f.dir)).toMatchObject([{ claim: f.row.key, stage: 'diagnose' }]);
});

test.each(['verified', 'changed policy', 'another build', 'missing digest', 'missing receipt', 'STOP'])(
    'after interruption the reserved launch settles only with exact original evidence (%s)', async change => {
    const f = await wakeFixture();
    const original = f.wiring.operations;
    const saved = () => withFollowCheckpoint(f.data, true, async ({ journal }) => journal.find(f.row.key));
    f.wiring.operations = ({ session, row }) => ({
        idle: f.idle,
        async step(_claim, reserve) {
            Object.assign(row, { launch: 'reserved', merge, fixEvent, stage: 'release' });
            session.journal.save(row);
            reserve(structuredClone(row));
            return { stage: row.stage, reason: row.reason, incident: row.id };
        },
    });
    f.deployFollow.mockImplementation(async ({ recordBuild, row }) => {
        expect(await f.wake()).toMatchObject({ reason: 'Wait for the reserved controller.' });
        const target = build(f.data, row.source);
        if (change !== 'missing digest') {
            expect(await recordBuild(target.manifestDigest)).toBe(true);
            expect(existsSync(deployLockPath(f.dir))).toBe(false);
            expect(await saved()).toMatchObject({ fixEvent, merge, launch: 'reserved', manifestDigest: target.manifestDigest });
        }
        if (change === 'another build') build(f.data, row.source, 'different build').activate();
        else if (change !== 'missing receipt') target.activate();
        throw Error('lost launch reply');
    });
    await expect(f.wake()).rejects.toThrow('lost launch reply');
    f.wiring.operations = original;
    const prior = await saved();
    if (change === 'changed policy') {
        writeFileSync(f.file, JSON.stringify(diagnostic) + '\n');
        await f.wake({ status: 'reconcile' });
        expect(await saved()).toEqual({ ...prior, reason: expect.stringContaining('original policy') });
        writeFileSync(f.file, JSON.stringify(diagnostic));
    }
    if (change === 'STOP') writeDeployStop(f.data, { operation: 'deploy-test', step: null, reason: 'Interrupted', instruction: 'Inspect' });
    await f.wake({ status: 'reconcile' });
    const landed = change === 'verified' || change === 'changed policy';
    if (change === 'STOP') expect(followStatus(f.dir)).toMatchObject([{ stage: 'release' }]);
    else expect(await saved()).toMatchObject({ launch: landed ? 'returned' : 'reserved', stage: landed ? 'observe' : 'held' });
    await f.wake({ status: 'reconcile' });
    expect(f.step).toHaveBeenCalledTimes(landed ? 1 : 0);
    expect(f.deployFollow).toHaveBeenCalledOnce();
});
