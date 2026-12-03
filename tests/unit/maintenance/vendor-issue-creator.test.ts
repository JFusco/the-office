import { afterEach, expect, test, vi } from 'vitest';
import { cleanupFakes } from '../delivery/support/fake-github';
import { APP } from '../github/identity/support/route-fixture';
import { createId, vendorAppFixture } from '../../fixtures/cms-vendor-app';
import { GitHubIssuePublisher } from '../../../server/github/issue-publication';
import { finding, vendorFixture } from '../../fixtures/cms-vendor';
import { vendorIssueDraft } from '../../../server/maintenance/vendor-finding';
import { resolveVendorIssue } from '../../../server/maintenance/vendor-issue';

afterEach(cleanupFakes);

test('normal CMS App publication persists independently verified POST origin', async () => {
    const f = vendorAppFixture();
    expect((await f.create()).issue?.number).toBe(5);
    const { store } = f.reopen();
    expect(store.getEffect(createId)).toMatchObject({
        status: 'verified', receipt: { key: 'GH-5', url: f.issueUrl, cmsCreateOrigin: 'post' },
    });
    expect(store.getEffect(createId)?.qualification).toBeUndefined();
    expect(f.posts()).toBe(1);
});

test('ordinary create preserves its POST receipt when the exact creator ID conflicts', async () => {
    const f = vendorAppFixture();
    const exactPath = `repos/${f.store.project.repository}/issues/5`;
    const runner: typeof f.execute = async (program, args, options) => {
        const response = await f.execute(program, args, options);
        if (args[1] !== exactPath) return response;
        const issue = JSON.parse(response);
        return JSON.stringify({ ...issue, user: { ...issue.user, id: APP.botId + 1 } });
    };
    await expect(f.create(runner)).rejects.toThrow('Independent read-back did not verify the saved operation');
    const { store } = f.reopen();
    expect(store.getEffect(createId)).toMatchObject({
        status: 'uncertain', receipt: { key: 'GH-5', url: f.issueUrl, cmsCreateOrigin: 'post' },
    });
    expect(f.posts()).toBe(1);
});

test.each(['post', 'discovery'] as const)('restart retains %s origin under the saved writer', async origin => {
    const f = vendorAppFixture();
    f.control.losePost = origin === 'discovery';
    f.control.interruptVerify = origin === 'post';
    await expect(f.create()).rejects.toThrow();
    expect(f.store.getEffect(createId)?.receipt).toEqual(origin === 'post' ? { key: 'GH-5', url: f.state.issue.html_url, cmsCreateOrigin: 'post' } : null);
    f.run.status = 'blocked'; f.store.save();
    const { store, maintenance, run } = f.reopen();
    f.control.interruptVerify = false;
    f.reads.length = 0;
    await maintenance.reconcile(run.id);
    expect(store.getEffect(createId)).toMatchObject({ status: 'verified', receipt: { key: 'GH-5', url: f.state.issue.html_url, cmsCreateOrigin: origin } });
    expect(store.getEffect(createId)?.qualification).toBeUndefined();
    expect(f.reads).toEqual(['app:' + APP.installationId, 'app:' + APP.installationId]);
    expect(f.posts()).toBe(1);
});

test('restart refuses discovery in a different repository after a lost POST response', async () => {
    const f = vendorAppFixture();
    const { id: projectId, repository: originalRepository } = f.store.project;
    f.control.losePost = true;
    await expect(f.create()).rejects.toThrow('Lost POST');
    const attempted = f.store.getEffect(createId);
    expect(attempted).toMatchObject({
        status: 'uncertain', receipt: null, target: originalRepository,
        writer: { principal: 'app', repository: originalRepository, binding: { target: originalRepository } },
    });
    f.run.status = 'blocked';
    f.store.save();

    const repository = 'another/repo';
    const endpoint = `repos/${repository}/issues`;
    const issue = { ...f.state.issue, html_url: `https://github.com/${repository}/issues/5` };
    const runner: typeof f.execute = async (program, args, options) => {
        if (args[1] === `${endpoint}?state=all&per_page=100`) return JSON.stringify([[issue]]);
        if (args[1] === `${endpoint}/5`) return JSON.stringify(issue);
        return f.execute(program, args, options);
    };
    const { store, maintenance, run } = f.reopen({ repository, runner });
    expect(store.project).toMatchObject({ id: projectId, repository });
    expect(store.getEffect(createId)).toEqual(attempted);
    await expect(maintenance.reconcile(run.id)).rejects.toThrow('remains unverified after readback');
    expect(store.getEffect(createId)).toEqual(attempted);
    expect(f.posts()).toBe(1);
});

test('a previously verified untagged issue remains unattributed when reused', async () => {
    const f = vendorAppFixture(); await f.create();
    f.store.updateEffect(createId, 'verified', row => { delete (row.receipt as Record<string, unknown>).cmsCreateOrigin; });
    const { store, run } = f.reopen();
    expect((await resolveVendorIssue(store, run, finding, f.execute)).issue?.number).toBe(5);
    expect(store.getEffect(createId)?.receipt).not.toHaveProperty('cmsCreateOrigin');
    expect(f.posts()).toBe(1);
});

test('markerless human issue can be adopted independently without a create Effect', async () => {
    const f = vendorFixture(), { marker, body } = vendorIssueDraft(finding);
    Object.assign(f.state.issue, { body: body.replace(marker, ''), node_id: 'human-issue', user: { login: 'human', id: 42 } });
    expect((await resolveVendorIssue(f.store, f.run, finding, f.execute)).issue?.node_id).toBe('human-issue');
    expect(f.posts()).toBe(0);
    expect(f.store.getEffect(createId)).toBeUndefined();
});

test('each incomplete or contradictory App observation refuses the same attempted create', async () => {
    const f = vendorAppFixture();
    f.control.losePost = true;
    await expect(f.create()).rejects.toThrow();
    const original = f.store.getEffect(createId)!, raw = f.state.issue;
    type Issue = typeof raw;
    const read = async (pages: Issue[][], exact = raw, intent = original) => {
        const get = vi.fn(async () => JSON.stringify(exact));
        const reader = new GitHubIssuePublisher(f.store, { id: f.run.id, marker: () => '' },
            async (_, args) => args.includes('--paginate') ? JSON.stringify(pages) : get());
        const result = await reader.readBack(intent);
        expect(get.mock.calls.length).toBeLessThanOrEqual(1);
        return result;
    };
    const owner = { ...raw.user, id: APP.botId + 1 };
    const other = { ...raw, number: 6, html_url: raw.html_url.replace(/5$/, '6') };
    const good = [[raw]];
    for (const [pages, exact] of [
        [[[raw], [{ ...other, state: 'closed' }]], raw],
        [[[raw], [{}]], raw],
        [[[{ ...raw, title: 'Other title' }]], raw],
        [[[{ ...raw, user: owner }]], raw],
        [good, { ...raw, user: { login: APP.botLogin } }],
        [good, { ...raw, user: owner }],
        [[[{ ...raw, user: { login: 'wrong[bot]', id: APP.botId } }]], raw],
        [good, other],
    ] as [Issue[][], Issue][]) expect((await read(pages, exact)).verified).toBe(false);
    expect((await read([[raw], [{ body: null }]])).receipt.cmsCreateOrigin).toBe('discovery');
    for (const receipt of [{ key: 'GH-6', url: raw.html_url }, { key: 'GH-5', url: other.html_url }])
        expect((await read(good, raw, { ...original, receipt })).verified).toBe(false);
    expect((await read(good, raw, { ...original, target: 'another/repo' })).verified).toBe(false);
    expect((await read(good, raw, { ...original, writer: { ...original.writer!, repository: 'another/repo' } })).verified).toBe(false);
    for (const botId of [undefined, 0]) {
        const issue = { ...raw, user: { login: APP.botLogin, id: botId } };
        expect((await read([[issue]], issue, { ...original, writer: { ...original.writer!, botId } })).verified).toBe(false);
    }
    const operator = { ...raw, user: { login: 'JFusco', id: APP.botId } };
    expect((await read([[operator]], operator, { ...original, writer: { ...original.writer!, login: '' } })).verified).toBe(false);
    f.store.updateEffect(createId, 'uncertain', row => { Reflect.deleteProperty(row.writer!, 'login'); });
    const missingLogin = f.store.getEffect(createId)!;
    expect(missingLogin.writer).not.toHaveProperty('login');
    expect((await read([[operator]], operator, missingLogin)).verified).toBe(false);
    expect(f.store.getEffect(createId)).toMatchObject({ status: 'uncertain', receipt: null });
    expect(f.posts()).toBe(1);
});

test('exact read-back refuses GH-6 in place of the saved GH-5 POST receipt', async () => {
    const f = vendorAppFixture();
    f.control.interruptVerify = true;
    await expect(f.create()).rejects.toThrow('Read interrupted');
    const intent = f.store.getEffect(createId)!;
    const receipt = { key: 'GH-5', url: f.issueUrl, cmsCreateOrigin: 'post' };
    expect(intent.receipt).toEqual(receipt);
    const repository = f.store.project.repository;
    const endpoint = `repos/${repository}/issues`;
    const other = { ...f.state.issue, number: 6, html_url: `https://github.com/${repository}/issues/6` };
    const exactPaths: string[] = [];
    const reader = new GitHubIssuePublisher(f.store, { id: f.run.id, marker: () => '' }, async (_, args) => {
        const path = args[1];
        if (path === `${endpoint}?state=all&per_page=100`) return JSON.stringify([[f.state.issue]]);
        exactPaths.push(path);
        if (path === `${endpoint}/5` || path === `${endpoint}/6`) return JSON.stringify(other);
        throw new Error(`Unexpected issue path: ${path}`);
    });
    expect(await reader.readBack(intent)).toEqual({ verified: false, receipt });
    expect(exactPaths).toEqual([`${endpoint}/5`]);
});

test.each([
    { timing: 'before snapshot', key: 'GH-5', firstPassVerified: true },
    { timing: 'before snapshot', key: 'GH-6', firstPassVerified: false },
    { timing: 'during list', key: 'GH-5', firstPassVerified: false },
])('restart handles a late $key POST receipt arriving $timing', async ({ timing, key, firstPassVerified }) => {
    const f = vendorAppFixture();
    f.control.losePost = true; await expect(f.create()).rejects.toThrow();
    f.run.status = 'blocked'; f.store.save();
    const { store, run, maintenance } = f.reopen();
    const late = { key, url: f.issueUrl };
    const verified = { status: 'verified', receipt: { ...late, cmsCreateOrigin: 'post' } };
    let reached!: () => void, release!: () => void;
    const ready = new Promise<void>(resolve => { reached = resolve; });
    const gate = new Promise<void>(resolve => { release = resolve; });
    const pause = async () => { reached(); await gate; };
    if (timing === 'before snapshot') f.control.beforeRecoveryToken = pause;
    else f.control.afterList = pause;
    const reconciliation = maintenance.reconcile(run.id);
    const recovery = firstPassVerified
        ? expect(reconciliation).resolves.toMatchObject({ status: 'queued' })
        : expect(reconciliation).rejects.toThrow('remains unverified after readback');
    await ready;
    const saved = store.updateEffect(createId, 'uncertain', row => { row.receipt = late; });
    release();
    await recovery;
    expect(saved?.receipt).toEqual(late);
    expect(store.getEffect(createId)).toMatchObject(firstPassVerified ? verified : { status: 'uncertain', receipt: late });
    if (timing === 'during list') {
        await maintenance.reconcile(run.id);
        expect(store.getEffect(createId)).toMatchObject(verified);
    }
    expect(f.posts()).toBe(1);
});

test('the shared feature-create reader retains its historical login-only receipt', async () => {
    const f = vendorAppFixture(); f.control.losePost = true;
    await expect(f.create()).rejects.toThrow();
    const attempted = f.store.getEffect(createId)!;
    const featureMarker = 'office-feature-demo-item-1';
    const draft = { ...vendorIssueDraft(finding), body: featureMarker };
    const operation = { id: 'feature-create:1', kind: 'create', payload: { title: draft.title, body: draft.body, labels: draft.labels, assignees: [] }, expected: {} };
    const intent = { ...attempted, id: operation.id, operation: 'feature-create', writer: { ...attempted.writer!, botId: undefined },
        payload: { marker: featureMarker, operation, key: '', additiveOwners: true } };
    f.state.issue.body = featureMarker;
    delete f.state.issue.user.id;
    const reader = new GitHubIssuePublisher(f.store, { id: 'demo', marker: () => featureMarker }, f.execute);
    const result = await reader.readBack(intent);
    expect(result).toMatchObject({ verified: true, receipt: { key: 'GH-5', url: f.state.issue.html_url } });
    expect(result.receipt).not.toHaveProperty('cmsCreateOrigin');
});
