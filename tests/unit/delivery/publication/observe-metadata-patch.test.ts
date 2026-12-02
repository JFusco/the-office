import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';
import { digest } from '../../../../server/store/readback-evidence';
import { publishMetadata } from '../../../../server/delivery/publication/publish-metadata';
import { publishCIRepair } from '../../../../server/delivery/repairs/ci-publication';
import { currentPrincipal } from '../../../../server/github/identity/write-credential-scope';
import { metadataFixture } from '../../../fixtures/pr-metadata';
import { ciFixture, plan } from '../../../fixtures/ci-repair';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { usePatchApp } from '../../../fixtures/metadata-patch-app';
import { APP } from '../../github/identity/support/route-fixture';
import { ownDescription } from '../../../../server/delivery/publication/own-description';
import { readDescriptionHistory } from '../../../../server/delivery/publication/description-history';

async function fixture(kind: 'delivery' | 'ci') {
    if (kind === 'delivery') {
        const f = metadataFixture(true, { onDisk: true });
        const reopenPublication = () => {
            f.store.save();
            const reopened = f.reopen(), job = reopened.delivery.jobs.find(job => job.id === f.job.id)!;
            reopened.delivery.execute = f.delivery.execute; usePatchApp(reopened.store);
            return { ...reopened, job, publish: () => f.run(() => publishMetadata(reopened.delivery, job)) };
        };
        return { ...f, reopenPublication, id: `harness:${f.job.id}:pr-metadata:${f.record.id}`, publish: () => f.run(() => publishMetadata(f.delivery, f.job)) };
    }
    const f = ciFixture(true);
    await f.delivery.queueCIRepair(f.job); f.job.status = 'working';
    const r = f.job.ciRepairs![0]; r.phase = 'publish'; r.plan = plan('pr-metadata');
    const selected = { title: f.pr.title, body: 'Updated\n\nCloses #322' };
    Object.assign(r.plan, selected);
    const failure = JSON.parse(readFileSync(r.evidencePath, 'utf8'));
    const reopenPublication = () => {
        const reopened = f.reopen(), job = reopened.delivery.jobs.find(job => job.id === f.job.id)!;
        reopened.delivery.execute = f.delivery.execute; usePatchApp(reopened.store);
        return { ...reopened, job, publish: () => claimedDelivery(reopened.store, job, () =>
            publishCIRepair(reopened.delivery, job, job.ciRepairs!.at(-1)!, failure)) };
    };
    return { ...f, reopenPublication, id: `harness:${f.job.id}:ci-repair:${r.id}`, selected, publish: () => claimedDelivery(f.store, f.job, () => publishCIRepair(f.delivery, f.job, r, failure)) };
}

async function scenario(kind: 'delivery' | 'ci', outside: boolean, failLink = false) {
    const f = await fixture(kind);
    usePatchApp(f.store);
    const before = { title: f.pr.title, body: f.pr.body };
    const at = '2026-11-24T10:01:00Z', old = '2026-11-24T10:00:00Z';
    const editor = { __typename: 'Bot', id: 'BOT_fixture', databaseId: APP.botId, login: APP.botLogin };
    const oldEdit = { id: 'earlier', createdAt: old, editedAt: old, deletedAt: null, editor };
    const added = { id: 'new', createdAt: at, editedAt: at, deletedAt: null, editor };
    Object.assign(f.pr, { edits: [oldEdit], last_edited_at: old, includes_created_edit: true });
    const execute = f.delivery.execute, principals: string[] = [];
    let count = 0, linksFail = failLink;
    const change = () => Object.assign(f.pr, f.selected, { edits: [added, oldEdit], last_edited_at: at });
    f.delivery.execute = async (program, args, options) => {
        if (args.includes('PATCH')) {
            expect(f.store.getEffect(f.id)?.patchObservation?.before).toMatchObject({ history: { edits: [{ id: 'earlier' }] } });
            if (outside) change(); // A separate holder writes before GitHub processes the Office request.
            count++; principals.push(currentPrincipal());
            if (f.pr.body !== f.selected.body) change();
            return '{}';
        }
        if (args[1] === 'graphql' && options?.input?.includes('userContentEdits')) principals.push(currentPrincipal());
        if (count && linksFail && args[0] === 'pr' && args[1] === 'view') throw new Error('fixture link unavailable');
        return execute(program, args, options);
    };
    let runtime: Pick<typeof f, 'publish' | 'store' | 'delivery' | 'job'> = f;
    if (failLink) {
        await expect(f.publish()).rejects.toThrow('fixture link unavailable');
        const first = f.store.getEffect(f.id)!.patchObservation!.firstRead!;
        expect(first.response).toMatchObject({ head: f.pr.head.sha, contentSha256: digest(f.selected) });
        expect(first.status).toBe('incomplete');
        expect(first.content).toMatchObject({ outcome: 'failed', detail: expect.stringContaining('fixture link unavailable') });
        runtime = f.reopenPublication();
        expect(runtime.store.getEffect(f.id)?.patchObservation?.firstRead).toEqual(first);
        linksFail = false;
    }
    await runtime.publish();
    const effect = runtime.store.getEffect(f.id)!;
    expect(count).toBe(1);
    expect(principals).toEqual(Array(3).fill('app:' + APP.installationId));
    expect(effect.receipt).toMatchObject({ head: f.pr.head.sha, ...f.selected });
    expect(effect.qualification).toBeUndefined();
    const h = await readDescriptionHistory(runtime.store, runtime.delivery.execute, f.pr.number);
    expect(ownDescription(runtime.store, runtime.job, h).owned).toBe(false);
    const observation = effect.patchObservation!;
    expect(observation).toMatchObject({ version: 1, authorship: 'unproved', target: { beforeSha256: digest(before), selectedSha256: digest(f.selected) },
        before: { history: { edits: [{ id: 'earlier' }] } }, firstRead: { source: 'dispatch', content: { outcome: failLink ? 'failed' : 'matched' },
            after: { history: { edits: [{ id: 'new', editor: { databaseId: APP.botId } }, { id: 'earlier' }] } } } });
    return { before: observation.before && 'history' in observation.before && observation.before.history,
        after: observation.firstRead?.after && 'history' in observation.firstRead.after && observation.firstRead.after.history,
        comparison: observation.firstRead?.comparison };
}

test.each(['ci', 'delivery'] as const)('%s cannot distinguish a genuine edit from an outside same-App edit and a no-op', async kind => {
    expect(await scenario(kind, true)).toEqual(await scenario(kind, false));
});
test.each(['ci', 'delivery'] as const)('%s retains the PR response when a later link lookup fails and content then settles', async kind => {
    await scenario(kind, false, true);
});

test('a lost PATCH response settles after reopen without reconstructing the baseline or the request return time', async () => {
    const f = metadataFixture(true, { onDisk: true });
    usePatchApp(f.store); f.store.save();
    f.writes.loseResponse = true;
    const id = `harness:${f.job.id}:pr-metadata:${f.record.id}`;
    await expect(f.run(() => publishMetadata(f.delivery, f.job))).rejects.toThrow('499');
    const original = f.store.getEffect(id)!.patchObservation!;
    expect(original.before).toBeDefined();
    expect(original.invokedAt).toBeDefined();
    expect(original.returnedAt).toBeUndefined();
    expect(original.firstRead).toBeUndefined();
    const reopened = f.reopen();
    usePatchApp(reopened.store);
    reopened.delivery.execute = f.delivery.execute;
    const restored = reopened.delivery.jobs.find(job => job.id === f.job.id)!;
    await f.run(() => publishMetadata(reopened.delivery, restored));
    const settled = reopened.store.getEffect(id)!;
    expect(settled.status).toBe('verified'); expect(settled.qualification).toBeUndefined();
    expect(settled.patchObservation).toMatchObject({ before: original.before, authorship: 'unproved', firstRead: { source: 'reconciliation' } });
    expect(settled.patchObservation?.returnedAt).toBeUndefined();
    expect(f.writes.patches).toBe(1);
});

test('older attempted App rows can settle with their original uninstrumented content receipt', async () => {
    const f = metadataFixture();
    usePatchApp(f.store);
    const id = `harness:${f.job.id}:pr-metadata:${f.record.id}`;
    f.writes.loseResponse = true;
    await expect(f.run(() => publishMetadata(f.delivery, f.job))).rejects.toThrow('499');
    const prior = f.store.getEffect(id)!;
    delete prior.patchObservation;
    f.store.putEffect(prior);
    await f.run(() => publishMetadata(f.delivery, f.job));
    expect(f.store.getEffect(id)).not.toHaveProperty('patchObservation');
    expect(f.writes.patches).toBe(1);
});

test('a later retry id records its own baseline and leaves the unsent predecessor unchanged', async () => {
    const f = await fixture('delivery'); usePatchApp(f.store);
    const execute = f.delivery.execute;
    let fail = true;
    f.delivery.execute = async (...args) => {
        if (fail && args[0] === 'gh' && args[1][1]?.endsWith('/issues/5') && f.store.getEffect(f.id)?.status === 'prepared') throw new Error('fixture ownership unavailable');
        return execute(...args);
    };
    await expect(f.publish()).rejects.toThrow();
    const rejected = f.store.getEffect(f.id)!;
    expect(rejected).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(rejected.patchObservation?.before).toBeUndefined();
    fail = false;
    await f.publish();
    expect(f.store.getEffect(f.id)).toEqual(rejected);
    const retry = f.store.getEffect(f.id + ':retry-1')!;
    expect(retry).toMatchObject({ status: 'verified', patchObservation: { authorship: 'unproved', before: { history: { number: f.pr.number } } } });
});

test('only the executor that wins the claim commits its baseline and calls the provider', async () => {
    const f = await fixture('delivery'); usePatchApp(f.store);
    const execute = f.delivery.execute;
    let release!: () => void, entered!: () => void, baselines = 0, patches = 0;
    const suspended = new Promise<void>(done => { entered = done; });
    const proceed = new Promise<void>(done => { release = done; });
    f.delivery.execute = async (program, args, options) => {
        if (args[1] === 'graphql' && options?.input?.includes('userContentEdits') && f.store.getEffect(f.id)?.status === 'prepared') {
            const result = JSON.parse(await execute(program, args, options));
            const seq = ++baselines;
            result.data.repository.pullRequest.createdAt = seq === 1 ? '2026-10-01T00:00:00Z' : '2026-10-02T00:00:00Z';
            if (seq === 1) { entered(); await proceed; }
            return JSON.stringify(result);
        }
        if (args.includes('PATCH')) {
            patches++;
            expect(f.store.getEffect(f.id)?.patchObservation?.before).toMatchObject({ history: { createdAt: '2026-10-02T00:00:00Z' } });
        }
        return execute(program, args, options);
    };
    const late = f.publish().catch(error => error);
    await suspended;
    try { await f.publish(); } finally { release(); }
    await late;
    expect(patches).toBe(1);
    expect(baselines).toBe(2);
});
