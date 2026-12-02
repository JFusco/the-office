import { readFileSync } from 'node:fs';
import { expect, test, vi } from 'vitest';
import type { FreshTargetInput } from '../../../../../src/contracts/fresh-target';
import { original } from '../../../../../server/delivery/recovery/attributed-writer/original';
import { admitFreshTarget } from '../../../../../server/delivery/recovery/fresh-target/admit';
import { freshSubject, freshTargetReasons } from '../../../../../server/delivery/recovery/fresh-target/eligibility';
import { inspectSupersededBase } from '../../../../../server/delivery/recovery/superseded-base/assess';
import { conflictRefreshesUsed } from '../../../../../server/delivery/repairs/conflict-refresh-budget';
import { digest } from '../../../../../server/store/readback-evidence';
import { fixture, reads, refs, type Fixture } from '../superseded-base/fixture';

vi.mock(import('../../../../../server/workers/worker-completion'), async load => ({
    ...await load(),
    offlineNativeEvidence: () => { throw new Error('No native rollout in the fixture'); },
}));

const cms = {
    project: 'cms-field-vocabulary', repository: 'JFusco/cms-field-vocabulary', issue: 195, pr: 196,
    job: '7853585d-143c-47ae-b33f-9c4e205a0b45', worker: 'd0946f70-0787-4fbc-a1bd-34491a704e88',
};

function packet(f: Fixture): FreshTargetInput {
    return {
        kind: 'original-stopped-update', job: f.job.id, worker: f.worker.id, claim: f.worker.claimId!,
        pr: f.job.pr, stopAt: f.job.stop!.at, stopSha256: digest([f.job.stop, f.job.detail]),
        published: refs.accepted, retained: refs.merge, checkedTarget: refs.checked,
        target: refs.current, snapshot: refs.checked, owner: 'owner', release: refs.other,
    };
}

async function assessment(f: Fixture, commands = reads(f)) {
    const result = await inspectSupersededBase(f.store, f.job.key, f.packet, commands.execute);
    if (result.kind !== 'stopped-base-assessment') throw new Error(result.kind);
    return result;
}

test('CMS GH-195 retains its original evidence and three charges through a refused admission and reopen', async () => {
    const f = fixture('legacy', cms), commands = reads(f), input = packet(f);
    const oldJob = structuredClone(f.job), oldWorker = structuredClone(f.worker);
    const oldCheck = readFileSync(f.checkPath), oldResult = readFileSync(f.session + '/result.json');
    const oldClaims = f.store.db.prepare('SELECT * FROM work_claims').all();
    const oldEffects = f.store.db.prepare('SELECT * FROM effects').all();
    const release = vi.fn(() => { throw new Error('No release authority expected'); });

    expect(freshSubject(f.store, f.job, input)).toBe('cms');
    expect(await assessment(f, commands)).toMatchObject({
        stop: { kind: 'uncertain-effect', uncertainEffect: true, object: { sha: refs.missing, local: 'missing' } },
        historical: { merge: { targetParent: refs.checked } }, target: { tip: refs.current, local: 'missing' },
        unsettledEffects: 0, allowance: { conflictRefresh: { charged: 3, exhausted: true } },
    });
    await expect(admitFreshTarget(f.store, f.job.key, input, commands.execute, release)).rejects.toThrow('allowance exhausted');
    expect(commands.calls.every(([, , options]) => options?.readOnly)).toBe(true);
    expect(release).not.toHaveBeenCalled();

    f.store.close();
    const reopened = f.open(), { freshTargetHold, ...heldJob } = reopened.state.coordination!.jobs![0];
    expect(freshTargetHold?.reasons).toEqual(expect.arrayContaining([
        'Ordinary conflict refresh allowance exhausted', 'Original uncertain Effect requires read-back',
        expect.stringContaining(refs.missing), expect.stringContaining(refs.current),
    ]));
    expect(heldJob).toEqual(oldJob);
    expect(conflictRefreshesUsed(heldJob)).toBe(3);
    expect(reopened.state.workLog).toEqual([oldWorker]);
    expect(reopened.db.prepare('SELECT * FROM work_claims').all()).toEqual(oldClaims);
    expect(reopened.db.prepare('SELECT * FROM effects').all()).toEqual(oldEffects);
    expect(readFileSync(f.checkPath)).toEqual(oldCheck);
    expect(readFileSync(f.session + '/result.json')).toEqual(oldResult);
});

test('an independently settled CMS uncertainty and exact object proof can only reduce the hold to its ordinary cap', async () => {
    const f = fixture('legacy', cms), input = packet(f), observed = await assessment(f);
    // Exercise the eligibility boundary with the facts a supported reconciliation would have to establish.
    const supported = {
        ...observed,
        stop: { ...observed.stop, uncertainEffect: false, object: { sha: refs.missing, local: 'present', targetRelationship: 'advanced' } },
        historical: { ...observed.historical, merge: { ...observed.historical.merge!, checks: { level: 'terminal-execution', count: 1 } } },
        target: { ...observed.target, local: 'present' },
    } as const;
    const reasons = (a: typeof observed) => freshTargetReasons(input, a, f.job, 'cms');
    expect(reasons(supported)).toEqual(['Ordinary conflict refresh allowance exhausted']);
    expect(reasons({ ...supported, stop: { ...supported.stop, object: null } }))
        .toContainEqual(expect.stringContaining('object named by'));
    expect(reasons({ ...supported, stop: { ...supported.stop, object: { ...supported.stop.object, sha: refs.checked } } }))
        .toContainEqual(expect.stringContaining('object named by'));
    expect(reasons({ ...supported, stop: { ...supported.stop, object: { ...supported.stop.object, targetRelationship: 'indeterminate' } } }))
        .toContainEqual(expect.stringContaining('Provider ancestry from error object ' + refs.missing));
    expect(reasons({ ...supported, stop: { ...supported.stop, uncertainEffect: true } }))
        .toContain('Original uncertain Effect requires read-back');
    expect(reasons({ ...supported, target: { ...supported.target, local: 'missing' } }))
        .toContainEqual(expect.stringContaining('Fresh target ' + refs.current));
    expect(conflictRefreshesUsed(f.job)).toBe(3);
    expect(f.job.freshTarget).toBeUndefined();
});

test('eligibility requires the exact live source, linked PR, both branches, assignee and target ancestry', async () => {
    const f = fixture(), input = packet(f), observed = await assessment(f), pr = observed.provider.pr!;
    const reasons = (a: typeof observed) => freshTargetReasons(input, a, f.job, 'accessibility');
    expect(reasons(observed)).toEqual([]);
    for (const [changed, expected] of [
        [{ source: refs.other }, 'Original source ref'], [{ refChanged: true }, 'Original source ref'],
        [{ publishedReadback: 'unavailable' }, 'Original source ref'], [{ link: null }, 'close the original issue'],
        [{ ownership: 'changed' }, 'assignee'], [{ pr: null }, 'must be open'],
        [{ pr: { ...pr, number: pr.number + 1 } }, 'must be open'], [{ pr: { ...pr, state: 'closed' } }, 'must be open'],
        [{ pr: { ...pr, draft: true } }, 'must be open'], [{ pr: { ...pr, base: refs.other } }, 'snapshots'],
        [{ pr: { ...pr, head: refs.other } }, 'snapshots'], [{ pr: { ...pr, targetBound: false } }, 'branches'],
        [{ pr: { ...pr, sourceBound: false } }, 'branches'],
    ] as const) {
        expect(reasons({ ...observed, provider: { ...observed.provider, ...changed } }))
            .toContainEqual(expect.stringContaining(expected));
    }
    for (const relationship of ['unchanged', 'non-descendant', 'indeterminate'] as const) {
        expect(reasons({ ...observed, target: { ...observed.target, relationship } }))
            .toContainEqual(expect.stringContaining('checked parent ' + input.checkedTarget));
    }
    for (const changed of [{ job: crypto.randomUUID() }, { worker: crypto.randomUUID() }, { activeWork: true }, { checkoutBound: false }]) {
        expect(reasons({ ...observed, ...changed })).toContain('Original checkout or authority is unavailable');
    }
});

test('only the two registered original job, worker, PR and claim identities are in scope', () => {
    const a = fixture('sealed', { ...original, issue: 23 }), c = fixture('legacy', cms);
    for (const [f, kind] of [[a, 'accessibility'], [c, 'cms']] as const) {
        const input = packet(f);
        if (kind === 'accessibility') input.claim = original.claim;
        expect(freshSubject(f.store, f.job, input)).toBe(kind);
        for (const changed of [{ job: crypto.randomUUID() }, { worker: crypto.randomUUID() }, { pr: input.pr + 1 }, { claim: crypto.randomUUID() }])
            expect(freshSubject(f.store, f.job, { ...input, ...changed })).toBeUndefined();
        expect(freshSubject(f.store, { ...f.job, key: 'GH-1' }, input)).toBeUndefined();
        f.store.project.repository = 'unrelated/repository';
        expect(freshSubject(f.store, f.job, input)).toBeUndefined();
    }
});
