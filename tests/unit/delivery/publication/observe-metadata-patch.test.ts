import { readFileSync } from 'node:fs';
import { expect, test, vi } from 'vitest';
import { digest } from '../../../../server/store/readback-evidence';
import { EffectUncertainError, WriterRefused } from '../../../../server/store/effects';
import { publishMetadata } from '../../../../server/delivery/publication/publish-metadata';
import { publishCIRepair } from '../../../../server/delivery/repairs/ci-publication';
import { currentPrincipal } from '../../../../server/github/identity/write-credential-scope';
import { githubIdentity } from '../../../../server/github/identity/identity-runtime';
import { canonicalDigest } from '../../../../server/github/identity/route-entry';
import type { EffectIntent } from '../../../../src/shared';
import { metadataFixture, originalMetadataFixture } from '../../../fixtures/pr-metadata';
import { ciFixture, plan } from '../../../fixtures/ci-repair';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { usePatchApp } from '../../../fixtures/metadata-patch-app';
import { APP } from '../../github/identity/support/route-fixture';
import { ownDescription } from '../../../../server/delivery/publication/own-description';
import { readDescriptionHistory } from '../../../../server/delivery/publication/description-history';
import { CREATED } from '../support/fake-github';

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


const app = 'app:' + APP.installationId;
const isHistory = (args: string[], input?: string) => args[1] === 'graphql' && input?.includes('... on Bot{databaseId}');
const oldAt = '2026-11-24T10:00:00Z', editAt = '2026-11-24T10:01:00Z';
// GraphQL names a bot without the `[bot]` suffix the pinned writer login carries.
const editor = { type: 'Bot', id: 'BOT_fixture', databaseId: APP.botId, login: APP.botLogin.replace('[bot]', '') };
const oldEdit = { id: 'earlier', createdAt: oldAt, editedAt: oldAt, deletedAt: null, editor };
const newEdit = { id: 'new', createdAt: editAt, editedAt: editAt, deletedAt: null, editor };

function recordEdits(pr: object, ...edits: typeof oldEdit[]) {
    Object.assign(pr, { edits: edits.map(edit => ({ ...edit, editor: { ...edit.editor, __typename: edit.editor.type } })),
        last_edited_at: edits[0].editedAt, includes_created_edit: true });
}

type Fixture = Awaited<ReturnType<typeof fixture>>;
function targetOf(f: Fixture) {
    return { number: f.pr.number, url: f.pr.html_url, repository: f.store.project.repository,
        branch: f.pr.head.ref, base: f.pr.base.ref, head: f.pr.head.sha };
}
function receiptOf(f: Fixture, kind: 'ci' | 'delivery') {
    const issueUrl = `https://github.com/${f.store.project.repository}/issues/${Number(f.job.key.slice(3))}`;
    return { head: f.pr.head.sha, ...f.selected, ...(kind === 'delivery' ? { issueUrl } : {}) };
}

async function scenario(kind: 'delivery' | 'ci', outside: boolean, failure?: 'link' | 'partial' | 'parse') {
    const f = await fixture(kind);
    usePatchApp(f.store);
    const target = targetOf(f), selectedSha256 = digest(f.selected);
    const before = { title: f.pr.title, body: f.pr.body };
    const baselineAt = '2026-11-24T10:00:59.000Z', returnAt = '2026-11-24T10:01:00.750Z';
    const responseAt = '2026-11-24T10:01:01.000Z', responseUpdateAt = '2026-11-24T10:01:01.500Z', lookupAt = '2026-11-24T10:01:02.000Z';
    const readAfterAt = '2026-11-24T10:01:03.000Z', recoverAt = '2026-11-24T10:02:00.000Z';
    const prPath = `repos/${target.repository}/pulls/${target.number}`;
    const issuePath = `repos/${target.repository}/issues/${Number(f.job.key.slice(3))}`;
    const history = (contentSha256: string, edits: typeof oldEdit[]) => {
        const lastEditedAt = edits[0].editedAt, includesCreatedEdit = true;
        const revisionEdits = [...edits].sort((a, b) => a.id.localeCompare(b.id))
            .map(({ id, createdAt, editedAt, deletedAt }) => ({ id, createdAt, editedAt, deletedAt }));
        return { ...target, state: 'OPEN', createdAt: CREATED, includesCreatedEdit, edits, contentSha256,
            revision: { sha256: digest({ lastEditedAt, includesCreatedEdit, edits: revisionEdits }), edits: edits.length,
                lastEditId: edits[0].id, lastEditedAt } };
    };
    const beforeRead = { at: baselineAt, history: history(digest(before), [oldEdit]) };
    const afterRead = { at: readAfterAt, history: history(selectedSha256, [newEdit, oldEdit]) };
    recordEdits(f.pr, oldEdit);
    const execute = f.delivery.execute, principals: string[] = [], deliveryIssueTimes: string[] = [];
    let time = baselineAt, advanceOnUpdate: string | undefined, patches = 0, firstGet = false, recoveredGet = false, recovering = false;
    let clockUpdates = 0;
    const clock = { ...f.store.clock, now: () => new Date(time) };
    f.store.clock = clock;
    const updateEffect = f.store.updateEffect.bind(f.store);
    vi.spyOn(f.store, 'updateEffect').mockImplementation((...args) => {
        if (advanceOnUpdate) {
            time = advanceOnUpdate;
            advanceOnUpdate = undefined;
            clockUpdates++;
        }
        return updateEffect(...args);
    });
    const applyEdit = (fields: { title: string; body: string }) => {
        if (f.pr.body !== fields.body) recordEdits(f.pr, newEdit, oldEdit);
        f.pr.title = fields.title;
        f.pr.body = fields.body;
    };
    const linkError = new Error('fixture link unavailable');
    f.delivery.execute = async (program, args, options) => {
        if (args.includes('PATCH')) {
            expect(program).toBe('gh');
            expect(args).toStrictEqual(['api', prPath, '--method', 'PATCH', '--input', '-']);
            const submitted = JSON.parse(options!.input!);
            expect(submitted).toStrictEqual(f.selected);
            expect(f.store.getEffect(f.id)?.patchObservation?.before).toEqual(beforeRead);
            if (outside) applyEdit(f.selected); // Independent same-App holder, before the Office request lands.
            patches++; principals.push(`patch ${currentPrincipal()}`);
            applyEdit(submitted);
            time = returnAt;
            advanceOnUpdate = '2026-11-24T10:01:00.900Z';
            return '{}';
        }
        if (isHistory(args, options?.input)) {
            principals.push(`${patches ? 'post-history' : 'baseline'} ${currentPrincipal()}`);
            time = patches ? readAfterAt : baselineAt;
        }
        if (args[1] === prPath && patches && !firstGet) {
            firstGet = true; principals.push(`canonical ${currentPrincipal()}`);
            time = responseAt;
            if (failure === 'parse') return '{';
            advanceOnUpdate = responseUpdateAt;
            if (failure === 'partial') return JSON.stringify({ ...f.pr, body: undefined });
        } else if (args[1] === prPath && recovering && !recoveredGet) {
            recoveredGet = true; principals.push(`reconciliation ${currentPrincipal()}`);
        }
        if (firstGet && !recovering && args[0] === 'pr' && args[1] === 'view') {
            time = lookupAt;
            if (failure === 'link') throw linkError;
        }
        if (kind === 'delivery' && firstGet && !recovering && args[1] === issuePath)
            deliveryIssueTimes.push(clock.now().toISOString());
        return execute(program, args, options);
    };
    let runtime: Pick<Fixture, 'publish' | 'store' | 'delivery' | 'job'> = f;
    if (failure) {
        await expect(f.publish()).rejects.toBeInstanceOf(EffectUncertainError);
        const unsettled = f.store.getEffect(f.id)!;
        expect(unsettled).toMatchObject({ status: 'uncertain', receipt: null });
        runtime = f.reopenPublication();
        runtime.store.clock = clock;
        expect(runtime.store.getEffect(f.id)).toEqual(unsettled);
        recovering = true;
        time = recoverAt;
        await runtime.publish();
        expect(runtime.store.getEffect(f.id)?.patchObservation).toStrictEqual(unsettled.patchObservation);
        expect(runtime.store.getEffect(f.id)?.verifiedAt).toBe(recoverAt);
    } else {
        await runtime.publish();
    }
    const effect = runtime.store.getEffect(f.id)!;
    const operation = kind === 'delivery' ? 'github-pr-metadata' : 'ci-pr-metadata';
    expect(effect.id).toBe(f.id);
    expect(effect.work).toEqual({ projectId: f.store.project.id, kind: 'delivery', id: f.job.id });
    expect(effect.writer).toStrictEqual({ principal: 'app', projectId: f.store.project.id, repository: target.repository,
        operation: 'pr-edit', login: APP.botLogin, appId: APP.appId, installationId: APP.installationId, botId: APP.botId, repositoryId: APP.repositoryId,
        grant: { kind: 'activation', activationEffectId: 'fixture-pr-edit-proof' },
        binding: { adapter: operation, target: target.url, expectedDigest: canonicalDigest({ operation, target: target.url, payload: effect.payload }) } });
    expect(clockUpdates).toBe(failure === 'parse' ? 1 : 2);
    expect(patches).toBe(1);
    expect(principals).toEqual([`baseline ${app}`, `patch ${app}`, `canonical ${app}`, `post-history ${app}`,
        ...(failure ? [`reconciliation ${app}`] : [])]);
    if (kind === 'delivery' && !failure) expect(deliveryIssueTimes[0]).toBe(lookupAt);
    expect(effect.status).toBe('verified');
    expect(effect.receipt).toStrictEqual(receiptOf(f, kind));
    expect(effect.qualification).toBeUndefined();
    const h = await readDescriptionHistory(runtime.store, runtime.delivery.execute, f.pr.number);
    expect(ownDescription(runtime.store, runtime.job, h).owned).toBe(false);
    const observation = effect.patchObservation!, first = observation.firstRead!;
    expect(observation).toMatchObject({ version: 1, authorship: 'unproved', returnedAt: returnAt });
    expect(observation.target).toStrictEqual({ ...target, beforeSha256: digest(before), selectedSha256, bodyChanged: true });
    expect(observation.before).toStrictEqual(beforeRead);
    expect(first).toMatchObject({ source: 'dispatch', status: failure ? 'incomplete' : 'observed',
        comparison: 'app-edit-request-window-unknown', content: { outcome: failure === 'partial' ? 'refused' : failure ? 'failed' : 'matched' } });
    expect(first.after).toStrictEqual(afterRead);
    if (failure === 'parse') {
        expect(first).not.toHaveProperty('response');
        expect(first.content?.detail).toMatch(/^SyntaxError:/);
    } else {
        expect(first.response).toStrictEqual({ ...target, at: responseAt, ...(failure === 'partial' ? {} : { contentSha256: selectedSha256 }) });
        if (failure === 'link') expect(first.content).toStrictEqual({ outcome: 'failed', at: lookupAt, detail: 'Error: fixture link unavailable' });
        if (failure === 'partial') expect(first.content?.detail).toBe('selected content differs');
    }
    await runtime.publish(); // A plain verified-content read cannot reserve or replace observations.
    expect(runtime.store.getEffect(f.id)?.patchObservation).toStrictEqual(observation);
    expect(principals.filter(call => call.startsWith('post-history'))).toEqual([`post-history ${app}`]);
    return { before: observation.before, after: first.after, response: first.response, comparison: first.comparison };
}

test.each(['ci', 'delivery'] as const)('%s cannot distinguish a genuine edit from an outside same-App edit and a no-op', async kind => {
    expect(await scenario(kind, true)).toEqual(await scenario(kind, false));
});
test.each(['ci', 'delivery'] as const)('%s preserves the first response and lookup failure through settlement', async kind => {
    await scenario(kind, false, 'link');
});
test.each(['ci', 'delivery'] as const)('%s preserves the partial response and cannot backfill its missing digest', async kind => {
    await scenario(kind, false, 'partial');
});
test.each(['ci', 'delivery'] as const)('%s reads independent history after a PR parse failure and leaves the first response absent', async kind => {
    await scenario(kind, false, 'parse');
});

test('verifyPR projects the parsed response and propagates the original link exception', async () => {
    const f = metadataFixture();
    const error = new Error('reader link unavailable'), sink = vi.fn();
    await expect(f.delivery.verifyPR(f.job, true, async kind => {
        if (kind === 'pull-request') return f.pr;
        expect(sink).toHaveBeenCalledExactlyOnceWith(f.pr);
        throw error;
    }, sink)).rejects.toBe(error);
});

test.each(['ci', 'delivery'] as const)('%s records an intervening same-App edit after a lost PATCH response', async kind => {
    const f = await fixture(kind); usePatchApp(f.store);
    recordEdits(f.pr, oldEdit);
    const execute = f.delivery.execute, historyPrincipals: string[] = [];
    let patches = 0;
    f.delivery.execute = async (program, args, options) => {
        if (args.includes('PATCH')) {
            patches++;
            throw new Error('provider return lost');
        }
        if (isHistory(args, options?.input)) historyPrincipals.push(currentPrincipal());
        return execute(program, args, options);
    };
    await expect(f.publish()).rejects.toBeInstanceOf(EffectUncertainError);
    const original = f.store.getEffect(f.id)!.patchObservation!;
    expect(original.before).toMatchObject({ history: { edits: [oldEdit] } });
    expect(original.invokedAt).toEqual(expect.any(String));
    expect(original).not.toHaveProperty('returnedAt');
    expect(original).not.toHaveProperty('firstRead');
    const reopened = f.reopenPublication();
    Object.assign(f.pr, f.selected); recordEdits(f.pr, newEdit, oldEdit); // Outside holder applies the same change during the gap.
    await reopened.publish();
    const settled = reopened.store.getEffect(f.id)!;
    expect(settled.status).toBe('verified');
    expect(settled.receipt).toStrictEqual(receiptOf(f, kind));
    expect(settled.qualification).toBeUndefined();
    expect(settled.patchObservation).toMatchObject({ before: original.before, invokedAt: original.invokedAt, authorship: 'unproved',
        firstRead: { source: 'reconciliation', status: 'observed', comparison: 'app-edit-request-window-unknown',
            after: { history: { edits: [newEdit, oldEdit] } } } });
    expect(settled.patchObservation).not.toHaveProperty('returnedAt');
    const observation = settled.patchObservation;
    await reopened.publish();
    expect(reopened.store.getEffect(f.id)?.patchObservation).toStrictEqual(observation);
    expect(historyPrincipals).toEqual([app, app]);
    expect(patches).toBe(1);
});

test.each([['ci', 'alone'], ['ci', 'beside the bot'], ['delivery', 'alone'], ['delivery', 'beside the bot']] as const)('%s labels identical text a person set during the dispatch (%s) as not the bot\'s one edit', async (kind, how) => {
    const f = await fixture(kind); usePatchApp(f.store);
    recordEdits(f.pr, oldEdit);
    const personEdit = { ...newEdit, id: 'person', editor: { type: 'User', id: 'USER_fixture', login: 'a-person' } } as unknown as typeof oldEdit;
    const execute = f.delivery.execute;
    let patches = 0;
    f.delivery.execute = async (program, args, options) => {
        if (args.includes('PATCH')) {
            const row = f.store.getEffect(f.id)!;
            expect(row).toMatchObject({ status: 'dispatching', dispatchedAt: expect.any(String),
                patchObservation: { before: { history: { edits: [oldEdit] } } } });
            expect(row.patchObservation).not.toHaveProperty('firstRead');
            expect(JSON.parse(options!.input!)).toStrictEqual(f.selected);
            patches++;
            // The person's edit lands first, so the claimed request finds the selected text already there.
            Object.assign(f.pr, f.selected);
            if (how === 'alone') recordEdits(f.pr, personEdit, oldEdit);
            else recordEdits(f.pr, { ...newEdit, editedAt: '2026-11-24T10:01:01Z' }, personEdit, oldEdit);
            return '{}';
        }
        return execute(program, args, options);
    };
    await f.publish();
    const settled = f.store.getEffect(f.id)!;
    expect(settled.status).toBe('verified');
    expect(settled.receipt).toStrictEqual(receiptOf(f, kind));
    expect(settled.qualification).toBeUndefined();
    expect(settled.patchObservation).toMatchObject({ authorship: 'unproved', returnedAt: expect.any(String),
        firstRead: { source: 'dispatch', status: 'observed', content: { outcome: 'matched' },
            comparison: how === 'alone' ? 'different-editor' : 'multiple-new-edits' } });
    const h = await readDescriptionHistory(f.store, f.delivery.execute, f.pr.number);
    expect(ownDescription(f.store, f.job, h).owned).toBe(false);
    expect(patches).toBe(1);
});

test('older attempted App rows can settle with their original uninstrumented content receipt', async () => {
    const f = metadataFixture();
    usePatchApp(f.store);
    const id = `harness:${f.job.id}:pr-metadata:${f.record.id}`;
    const execute = f.delivery.execute;
    let historyCalls = 0;
    f.delivery.execute = (program, args, options) => {
        if (isHistory(args, options?.input)) historyCalls++;
        return execute(program, args, options);
    };
    f.writes.loseResponse = true;
    await expect(f.run(() => publishMetadata(f.delivery, f.job))).rejects.toThrow('499');
    const prior = f.store.getEffect(id)!;
    delete prior.patchObservation;
    f.store.putEffect(prior);
    await f.run(() => publishMetadata(f.delivery, f.job));
    expect(f.store.getEffect(id)).not.toHaveProperty('patchObservation');
    expect(historyCalls).toBe(1); // Only the setup's fresh baseline, before the legacy row was restored.
    expect(f.writes.patches).toBe(1);
});

test.each([
    ['ci', 'headRefOid', 'c'.repeat(40)], ['ci', 'body', 'wrong before body'],
    ['delivery', 'headRefOid', 'c'.repeat(40)], ['delivery', 'body', 'wrong before body'],
] as const)('%s stores a mismatched %s baseline on the winning claim', async (kind, field, value) => {
    const f = await fixture(kind); usePatchApp(f.store);
    const execute = f.delivery.execute;
    const mismatch = field === 'body' ? 'before text' : 'target';
    let patches = 0;
    f.delivery.execute = async (program, args, options) => {
        if (args.includes('PATCH')) {
            patches++;
            expect(f.store.getEffect(f.id)).toMatchObject({ status: 'dispatching', dispatchedAt: expect.any(String),
                patchObservation: { before: { at: expect.any(String), unavailable: `baseline ${mismatch} differs from the authorized change` } } });
        }
        const result = await execute(program, args, options);
        if (!isHistory(args, options?.input) || patches) return result;
        const graph = JSON.parse(result);
        graph.data.repository.pullRequest[field] = value;
        return JSON.stringify(graph);
    };
    await f.publish();
    expect(patches).toBe(1);
    expect(f.store.getEffect(f.id)?.receipt).toStrictEqual(receiptOf(f, kind));
});

test.each([
    ['delivery', 'text', 'selected content differs'],
    ['delivery', 'link', 'native closing issue link or head differs'],
    ['ci', 'target', 'pull request target differs'],
    ['ci', 'head', 'pull request head differs'],
    ['ci', 'text', 'selected content differs'],
] as const)('%s records the %s refusal and each read’s own digest, then settles without replacing the first read', async (kind, change, detail) => {
    const f = await fixture(kind); usePatchApp(f.store);
    const target = targetOf(f), execute = f.delivery.execute;
    const prPath = `repos/${target.repository}/pulls/${target.number}`, drift = { title: f.selected.title, body: 'Different canonical bytes' };
    const historyText = { title: f.selected.title, body: 'Changed after the canonical read' };
    let patches = 0, afterReads = 0, recover = false;
    f.delivery.execute = async (program, args, options) => {
        if (args.includes('PATCH')) {
            patches++;
            return execute(program, args, options);
        }
        const result = await execute(program, args, options);
        if (!patches || recover) return result;
        if (args[1] === prPath) {
            const pr = JSON.parse(result);
            if (change === 'text') Object.assign(pr, drift);
            if (change === 'head') pr.head.sha = 'c'.repeat(40);
            if (change === 'target') pr.head.ref = 'other/topic';
            return JSON.stringify(pr);
        }
        if (isHistory(args, options?.input)) {
            afterReads++;
            const graph = JSON.parse(result);
            Object.assign(graph.data.repository.pullRequest, historyText);
            return JSON.stringify(graph);
        }
        if (change === 'link' && args[1] === 'graphql' && options?.input?.includes('closingIssuesReferences(first:100)')) {
            const graph = JSON.parse(result);
            graph.data.repository.pullRequest.closingIssuesReferences.nodes = [];
            return JSON.stringify(graph);
        }
        return result;
    };
    await expect(f.publish()).rejects.toThrow('Independent read-back did not verify');
    const attempted = f.store.getEffect(f.id)!;
    const first = attempted.patchObservation!.firstRead!;
    expect(attempted.receipt).toBeNull();
    expect(first.content).toMatchObject({ outcome: 'refused', detail });
    expect(first.response).toStrictEqual({ ...target, at: expect.any(String),
        head: change === 'head' ? 'c'.repeat(40) : target.head, branch: change === 'target' ? 'other/topic' : target.branch,
        contentSha256: digest(change === 'text' ? drift : f.selected) });
    expect(first.after).toMatchObject({ at: expect.any(String), history: { contentSha256: digest(historyText) } });
    const reopened = f.reopenPublication();
    recover = true;
    await reopened.publish();
    const settled = reopened.store.getEffect(f.id)!;
    expect(settled.status).toBe('verified');
    expect(settled.receipt).toStrictEqual(receiptOf(f, kind));
    expect(settled.patchObservation).toStrictEqual(attempted.patchObservation);
    expect(patches).toBe(1);
    expect(afterReads).toBe(1);
});

test('a refused delivery read guard skips the independent after-history query', async () => {
    const f = await fixture('delivery'); usePatchApp(f.store);
    const execute = f.delivery.execute;
    let historyCalls = 0, canonicalCalls = 0;
    f.delivery.execute = async (program, args, options) => {
        if (isHistory(args, options?.input)) historyCalls++;
        if (args.includes('PATCH')) {
            const result = await execute(program, args, options);
            f.store.state.paused = true;
            return result;
        }
        if (f.store.state.paused && args[1]?.endsWith(`/pulls/${f.pr.number}`)) canonicalCalls++;
        return execute(program, args, options);
    };
    await expect(f.publish()).rejects.toBeInstanceOf(EffectUncertainError);
    const first = f.store.getEffect(f.id)?.patchObservation?.firstRead;
    expect(first).not.toHaveProperty('response');
    expect(first).toMatchObject({ content: { outcome: 'failed', detail: expect.stringContaining('controls changed') },
        after: { unavailable: 'canonical read guard refused' } });
    expect(canonicalCalls).toBe(0);
    expect(historyCalls).toBe(1);
});

test('a delivery paused during a malformed canonical PR read retains its parse error and skips post-history', async () => {
    const f = await fixture('delivery'); usePatchApp(f.store);
    const execute = f.delivery.execute, prPath = `repos/${f.store.project.repository}/pulls/${f.pr.number}`;
    let entered!: () => void, release!: () => void, patches = 0, afterReads = 0;
    const pendingGet = new Promise<void>(done => { entered = done; });
    const resumeGet = new Promise<void>(done => { release = done; });
    f.delivery.execute = async (program, args, options) => {
        if (args.includes('PATCH')) patches++;
        else if (patches && args[1] === prPath) {
            entered();
            await resumeGet;
            return '{';
        } else if (patches && isHistory(args, options?.input)) afterReads++;
        return execute(program, args, options);
    };
    const pending = f.publish();
    try {
        await Promise.race([pendingGet, pending.then(() => { throw new Error('canonical GET was skipped'); })]);
        f.store.state.paused = true;
    } finally { release(); }
    await expect(pending).rejects.toThrow(/^SyntaxError:/);
    const row = f.store.getEffect(f.id)!;
    expect(row).toMatchObject({ status: 'uncertain', receipt: null, error: expect.stringMatching(/^SyntaxError:/) });
    const first = row.patchObservation!.firstRead!;
    expect(first).not.toHaveProperty('response');
    expect(first).toMatchObject({ status: 'incomplete', content: { outcome: 'failed', detail: row.error },
        after: { unavailable: expect.stringMatching(/^supplemental history guard refused: .*controls changed/) } });
    expect(patches).toBe(1);
    expect(afterReads).toBe(0);
});

test.each([false, true])('the marked PR response omits malformed fields and retains independent valid siblings, empty text=%s', async empty => {
    const f = await fixture('ci'); usePatchApp(f.store);
    const execute = f.delivery.execute;
    let patched = false;
    f.delivery.execute = async (program, args, options) => {
        if (args.includes('PATCH')) patched = true;
        else if (patched && args[1]?.endsWith(`/pulls/${f.pr.number}`)) {
            return JSON.stringify({ number: 0, html_url: 'invalid URL', head: { sha: 'not-a-sha', ref: '' },
                base: { ref: 'another/base', repo: { full_name: 'malformed' } }, ...(empty ? { title: '', body: '' } : {}) });
        }
        return execute(program, args, options);
    };
    await expect(f.publish()).rejects.toBeInstanceOf(EffectUncertainError);
    expect(f.store.getEffect(f.id)?.patchObservation?.firstRead?.response).toStrictEqual({ at: expect.any(String), base: 'another/base',
        ...(empty ? { contentSha256: digest({ title: '', body: '' }) } : {}) });
});

test('a late dispatch observer completes its reservation without overwriting settlement', async () => {
    const f = await fixture('delivery'); usePatchApp(f.store);
    const execute = f.delivery.execute;
    let entered!: () => void, release!: () => void, patches = 0, afterReads = 0;
    const suspended = new Promise<void>(done => { entered = done; });
    const proceed = new Promise<void>(done => { release = done; });
    const settledAt = '2026-11-24T10:05:00.000Z', lateAt = '2026-11-24T10:06:00.000Z';
    let time = '2026-11-24T10:04:00.000Z';
    f.store.clock = { ...f.store.clock, now: () => new Date(time) };
    f.delivery.execute = async (program, args, options) => {
        if (args.includes('PATCH')) patches++;
        const result = await execute(program, args, options);
        if (patches && isHistory(args, options?.input)) {
            afterReads++;
            entered(); await proceed;
        }
        return result;
    };
    const pending = f.publish();
    await Promise.race([suspended, pending.then(() => { throw new Error('dispatch did not reserve the observation'); })]);
    const reserved = f.store.getEffect(f.id)!.patchObservation!.firstRead!;
    expect(reserved).toMatchObject({ source: 'dispatch', status: 'incomplete', content: { outcome: 'matched' } });
    expect(reserved.after).toBeUndefined();
    let settled: EffectIntent;
    try {
        time = settledAt;
        await f.publish();
        settled = f.store.getEffect(f.id)!;
        expect(settled).toMatchObject({ status: 'verified', verifiedAt: settledAt });
        expect(settled.receipt).toStrictEqual(receiptOf(f, 'delivery'));
        expect(settled.patchObservation?.firstRead).toStrictEqual(reserved);
    } finally {
        time = lateAt;
        release();
        await pending;
    }
    const finished = f.store.getEffect(f.id)!;
    expect(finished).toMatchObject({ status: 'verified', verifiedAt: settled.verifiedAt, elapsedMs: settled.elapsedMs, error: settled.error });
    expect(finished.receipt).toStrictEqual(settled.receipt);
    expect(finished.qualification).toBeUndefined();
    expect(finished.patchObservation?.firstRead).toMatchObject({ ...reserved, status: 'observed',
        after: { at: lateAt }, comparison: 'multiple-new-edits' });
    expect(patches).toBe(1);
    expect(afterReads).toBe(1);
});

test('a legacy prepared App intent dispatches without a marker or extra reads', async () => {
    const f = await fixture('delivery'); usePatchApp(f.store);
    const execute = f.delivery.execute;
    let prepared: EffectIntent | undefined, historyCalls = 0;
    const patchPrincipals: string[] = [];
    f.delivery.execute = async (program, args, options) => {
        if (args.includes('PATCH')) patchPrincipals.push(currentPrincipal());
        if (isHistory(args, options?.input)) {
            historyCalls++;
            prepared = f.store.getEffect(f.id);
        } else if (prepared && args[1]?.endsWith('/issues/5')) {
            throw new Error('fixture stops before the claim');
        }
        return execute(program, args, options);
    };
    await expect(f.publish()).rejects.toThrow('fixture stops before the claim');
    const legacy = prepared!;
    expect(legacy).toMatchObject({ status: 'prepared', dispatchedAt: '', writer: { principal: 'app' } });
    expect(patchPrincipals).toEqual([]);
    delete legacy.patchObservation;
    f.store.putEffect(legacy);
    prepared = undefined;
    historyCalls = 0;
    await f.publish();
    expect(historyCalls).toBe(0);
    expect(patchPrincipals).toEqual([app]);
    expect(f.store.getEffect(f.id)).not.toHaveProperty('patchObservation');
    expect(f.store.getEffect(f.id)?.receipt).toStrictEqual(receiptOf(f, 'delivery'));
});

test('trial pre-state and subsequent verified-content reads leave the dispatch observation alone', async () => {
    const f = metadataFixture(true), { record } = f;
    const id = `harness:${f.job.id}:pr-metadata:${record.id}`, operation = 'github-pr-metadata', target = f.job.prUrl;
    const { workerId, resultSha256, proposalSha256, selected } = record.assessment!;
    const payload = { binding: record.binding, origin: record.origin, original: null, workerId, resultSha256, proposalSha256, selected };
    const beforeDigest = canonicalDigest(null);
    usePatchApp(f.store, { mode: 'qualify', effectId: id, adapter: operation, target, beforeDigest,
        expectedDigest: canonicalDigest({ operation, target, payload }), installationId: APP.installationId, repositoryId: APP.repositoryId });
    const execute = f.delivery.execute, stages: string[] = [];
    f.delivery.execute = (program, args, options) => {
        const row = f.store.getEffect(id);
        if (args.includes('PATCH')) {
            expect(row?.patchObservation).not.toHaveProperty('firstRead');
            expect(row?.writer).toMatchObject({ grant: { kind: 'trial' }, binding: { beforeDigest } });
        }
        if (isHistory(args, options?.input)) stages.push(row?.status ?? 'unprepared');
        return execute(program, args, options);
    };
    const publish = () => f.run(() => publishMetadata(f.delivery, f.job));
    await publish();
    const settled = f.store.getEffect(id)!;
    expect(settled).toMatchObject({ status: 'verified', patchObservation: { firstRead: { source: 'dispatch', status: 'observed' } } });
    expect(settled.qualification).toBeUndefined();
    await publish();
    expect(f.store.getEffect(id)).toStrictEqual(settled);
    expect(stages).toEqual(['prepared', 'dispatching']);
    expect(f.writes.patches).toBe(1);
});

test('the operator fallback and synthetic original recovery retain their uninstrumented write path', async () => {
    const operator = metadataFixture(true), original = originalMetadataFixture();
    usePatchApp(original.store);
    const check = async (f: typeof operator | typeof original, publish: () => Promise<unknown>, principal: string, origin: string) => {
        const execute = f.delivery.execute;
        let historyCalls = 0;
        const patchPrincipals: string[] = [];
        f.delivery.execute = (program, args, options) => {
            if (isHistory(args, options?.input)) historyCalls++;
            if (args.includes('PATCH')) patchPrincipals.push(currentPrincipal());
            return execute(program, args, options);
        };
        await publish();
        const r = f.job.prMetadataRepair!;
        expect(r.origin).toBe(origin);
        const effect = f.store.getEffect(`harness:${f.job.id}:pr-metadata:${r.id}`)!;
        expect(effect.receipt).toStrictEqual({ head: f.job.head, ...f.selected, issueUrl: f.issueUrl });
        expect(effect).not.toHaveProperty('patchObservation');
        expect(patchPrincipals).toEqual([principal]);
        expect(historyCalls).toBe(0);
    };
    await check(operator, () => operator.run(() => publishMetadata(operator.delivery, operator.job)), 'operator', 'lead-pr');
    await check(original, original.run, app, 'original-recovery');
});

test('writer refusal at the claim cannot commit the baseline or dispatch', async () => {
    const f = await fixture('delivery'); usePatchApp(f.store);
    const execute = f.delivery.execute, config = githubIdentity(f.store).config()!;
    let baselines = 0, patches = 0;
    f.delivery.execute = (program, args, options) => {
        if (isHistory(args, options?.input)) {
            baselines++;
            delete config.writes?.[f.store.project.id]?.['pr-edit'];
        }
        if (args.includes('PATCH')) patches++;
        return execute(program, args, options);
    };
    await expect(f.publish()).rejects.toBeInstanceOf(WriterRefused);
    const row = f.store.getEffect(f.id)!;
    expect(row).toMatchObject({ status: 'rejected', dispatchedAt: '', writerRefusedAt: expect.any(String) });
    expect(row.patchObservation).not.toHaveProperty('before');
    expect(baselines).toBe(1);
    expect(patches).toBe(0);
});

test('a changed stale-description revision after baseline capture still prevents dispatch', async () => {
    const f = metadataFixture();
    usePatchApp(f.store);
    recordEdits(f.pr, oldEdit);
    const { revision } = await readDescriptionHistory(f.store, f.delivery.execute, f.pr.number);
    const { binding } = f.record;
    binding.staleDescription = { route: 'stale-own-description', head: 'd'.repeat(40), contentSha256: binding.beforeSha256,
        source: { kind: 'effect', effectId: 'fixture-original-create', operation: 'github-pr-create' }, revision };
    f.record.bindingSha256 = digest(binding);
    const execute = f.delivery.execute;
    let changed = false;
    f.delivery.execute = async (program, args, options) => {
        const result = await execute(program, args, options);
        if (isHistory(args, options?.input)) {
            recordEdits(f.pr, newEdit, oldEdit);
            changed = true;
        }
        return result;
    };
    await expect(f.run(() => publishMetadata(f.delivery, f.job))).rejects.toThrow('changed after its stale-description proof');
    expect(changed).toBe(true);
    expect(f.writes.patches).toBe(0);
    const row = f.store.getEffect(`harness:${f.job.id}:pr-metadata:${f.record.id}`)!;
    expect(row).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(row.patchObservation).not.toHaveProperty('before');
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
