import { afterEach, expect, test } from 'vitest';
import { GitHubIssuePublisher } from '../../../server/github/issue-publication';
import { reconcileGitHubWrite } from '../../../server/github/identity/write-boundary';
import { resolveVendorIssue } from '../../../server/maintenance/vendor-issue';
import { vendorIssueDraft } from '../../../server/maintenance/vendor-finding';
import { GitHubMaintenance } from '../../../server/maintenance/maintenance';
import { finding, vendorFixture } from '../../fixtures/cms-vendor';
import { cleanupFakes } from '../delivery/support/fake-github';

afterEach(cleanupFakes);

const { marker } = vendorIssueDraft(finding);
const id = 'cms-issue:' + marker;

function operatorFixture() {
    const f = vendorFixture();
    const endpoint = `repos/${f.store.project.repository}/issues`;
    const counts = { viewer: 0, exact: 0, inventory: 0 };
    const override: Partial<Record<keyof typeof counts, () => unknown | Promise<unknown>>> = {};
    const execute: typeof f.execute = async (program, args, options) => {
        if (f.posts() && f.store.getEffect(id)?.status !== 'verified') {
            const read = args[1] === 'user' ? 'viewer' : args[1] === endpoint + '/5' ? 'exact' :
                args[1] === endpoint + '?state=all&per_page=100' ? 'inventory' : undefined;
            if (read) {
                expect(options?.cwd).toBe(f.store.project.repo);
                counts[read]++;
                if (override[read]) return JSON.stringify(await override[read]());
            }
        }
        return f.execute(program, args, options);
    };
    const publisher = new GitHubIssuePublisher(f.store, { id: f.run.id, marker: () => marker }, execute);
    const create = () => resolveVendorIssue(f.store, f.run, finding, execute);
    const receipt = { key: 'GH-5', url: f.issueUrl };
    return { ...f, endpoint, counts, override, execute, publisher, create, receipt };
}

type Fixture = ReturnType<typeof operatorFixture>;
const pages = (f: Fixture, changed: Record<string, unknown>) => [[{ ...f.state.issue, ...changed }]];
const denied = () => { throw new Error('gh: Not Found (HTTP 404)'); };

test.each([
    ['the current reader could not be read', 'reader-unavailable', (f: Fixture) => { f.override.viewer = denied; }],
    ['the current reader differs', 'reader-mismatch', (f: Fixture) => { f.override.viewer = () => ({ login: 'different' }); }],
    ['the exact issue read failed', 'exact-read-refused', (f: Fixture) => { f.override.exact = denied; }],
    ['the exact issue has another number', 'identity-mismatch', (f: Fixture) => { f.override.exact = () => ({ ...f.state.issue, number: 6 }); }],
    ['the exact issue has another URL', 'identity-mismatch', (f: Fixture) => { f.override.exact = () => ({ ...f.state.issue, html_url: f.issueUrl + '/extra' }); }],
    ['the exact issue has another author', 'author-mismatch', (f: Fixture) => { f.override.exact = () => ({ ...f.state.issue, user: { login: 'different' } }); }],
    ['the title differs', 'content-mismatch', (f: Fixture) => { f.override.exact = () => ({ ...f.state.issue, title: 'Different title' }); }],
    ['the body differs', 'content-mismatch', (f: Fixture) => { f.override.exact = () => ({ ...f.state.issue, body: f.state.issue.body + '\nEdited' }); }],
    ['the inventory command failed', 'inventory-read-refused', (f: Fixture) => { f.override.inventory = denied; }],
    ['the inventory page is malformed', 'malformed-coverage', (f: Fixture) => { f.override.inventory = () => [{}]; }],
    ['an inventory pull request lacks its number', 'malformed-coverage', (f: Fixture) => {
        f.override.inventory = () => [[{ pull_request: {} }]];
    }],
    ['an inventory issue lacks its body', 'malformed-coverage', (f: Fixture) => { f.override.inventory = () => pages(f, { body: undefined }); }],
    ['the saved number identifies a pull request in the inventory', 'identity-mismatch', (f: Fixture) => { f.override.inventory = () => pages(f, { pull_request: {} }); }],
    ['the saved issue lost its marker in the inventory', 'marker-mismatch', (f: Fixture) => { f.override.inventory = () => pages(f, { body: 'Changed' }); }],
    ['a different issue carries the marker', 'identity-mismatch', (f: Fixture) => { f.override.inventory = () => pages(f, { number: 6 }); }],
    ['the listed labels differ', 'content-mismatch', (f: Fixture) => { f.override.inventory = () => pages(f, { labels: [] }); }],
    ['a closed issue on a second page also carries the marker', 'duplicate-marker', (f: Fixture) => {
        f.override.inventory = () => [[f.state.issue], [{ ...f.state.issue, number: 6, state: 'closed' }]];
    }],
] as const)('%s refuses immediately and preserves the original POST receipt', async (_name, reason, change) => {
    const f = operatorFixture();
    change(f);
    const error = `Independent read-back did not verify the saved operation (${reason})`;
    await expect(f.create()).rejects.toMatchObject({ message: error });
    expect(f.store.getEffect(id)).toMatchObject({
        status: 'uncertain', firstVerification: 'returned-false', firstVerificationReason: reason,
        writer: { principal: 'operator', login: 'JFusco' }, receipt: f.receipt, error,
    });
    expect(f.store.getEffect(id)?.receipt).toEqual(f.receipt);
    expect(f.posts()).toBe(1);
    expect(f.counts.viewer).toBe(1);
    expect(f.counts.exact).toBeLessThanOrEqual(1);
    expect(f.counts.inventory).toBeLessThanOrEqual(1);
    if (reason === 'exact-read-refused') expect(f.counts).toEqual({ viewer: 1, exact: 1, inventory: 0 });
});

test('unrelated pull requests and issues without descriptions can be present in complete coverage', async () => {
    const f = operatorFixture();
    f.override.inventory = () => [[f.state.issue, { number: 6, body: null }, { number: 7, pull_request: {}, body: marker }]];
    expect((await f.create()).issue?.number).toBe(5);
    expect(f.store.getEffect(id)).toMatchObject({ status: 'verified', receipt: f.receipt });
    expect(f.posts()).toBe(1);
});

test('only an absent writer takes the historical operator fallback', async () => {
    const f = operatorFixture();
    f.override.viewer = denied;
    await expect(f.create()).rejects.toThrow('reader-unavailable');
    delete f.override.viewer;
    const saved = f.store.getEffect(id)!;
    for (const login of ['', undefined]) {
        const malformed = { ...saved, writer: { ...saved.writer!, login: login! } };
        expect(await f.publisher.readBack(malformed)).toMatchObject({ verified: false, reason: 'invalid-intent', receipt: f.receipt });
    }
    expect(await f.publisher.readBack({ ...saved, receipt: { ...f.receipt, key: 'GH-6' } }))
        .toMatchObject({ verified: false, reason: 'invalid-receipt' });
    const changed = { ...saved, expectedState: { marker: 'different marker' } };
    expect(await f.publisher.readBack(changed)).toMatchObject({ verified: false, reason: 'invalid-intent' });
    expect(f.counts.viewer).toBe(1);
    const historical = { ...saved, writer: undefined, payload: { ...(saved.payload as Record<string, unknown>), additiveOwners: undefined } };
    f.state.issue.assignees = [{ login: 'different' }];
    expect(await f.publisher.readBack(historical)).toMatchObject({ verified: false, reason: 'content-mismatch' });
    f.state.issue.assignees = [];
    expect(await f.publisher.readBack(historical)).toMatchObject({ verified: true, receipt: f.receipt });
    expect(f.posts()).toBe(1);
});

test('a late POST receipt wins over receiptless discovery and is kept intact by fresh read-back', async () => {
    const f = operatorFixture();
    f.hooks.afterPost = () => { throw new Error('Lost POST receipt'); };
    await expect(f.create()).rejects.toThrow('Lost POST receipt');
    expect(f.store.getEffect(id)).toMatchObject({ receipt: null, status: 'uncertain' });
    let found!: () => void, resume!: () => void;
    const entered = new Promise<void>(resolve => { found = resolve; });
    const gate = new Promise<void>(resolve => { resume = resolve; });
    f.override.inventory = async () => { found(); await gate; return [[f.state.issue]]; };
    const reconcile = () => reconcileGitHubWrite(f.store, id, intent => f.publisher.readBack(intent));
    const stale = reconcile();
    await entered;
    const receipt = { ...f.receipt, originalProviderField: 'retained' };
    f.store.updateEffect(id, 'uncertain', row => { row.receipt = receipt; });
    resume();

    expect(await stale).toBe(false);
    expect(f.store.getEffect(id)).toMatchObject({ status: 'uncertain' });
    expect(f.store.getEffect(id)?.receipt).toEqual(receipt);
    delete f.override.inventory;
    expect(await reconcile()).toBe(true);
    expect(f.store.getEffect(id)).toMatchObject({ status: 'verified', error: '' });
    expect(f.store.getEffect(id)?.receipt).toEqual(receipt);
    expect(f.posts()).toBe(1);
});

test.each(['issue', 'pull request'] as const)('receiptless recovery refuses a second %s row at the matching number', async kind => {
    const f = operatorFixture();
    f.hooks.afterPost = () => { throw new Error('Lost POST receipt'); };
    await expect(f.create()).rejects.toThrow('Lost POST receipt');
    const original = f.store.getEffect(id)!;
    const duplicate = { number: 5, body: null, ...(kind === 'pull request' ? { pull_request: {} } : {}) };
    f.override.inventory = () => [[f.state.issue], [duplicate]];

    expect(await f.publisher.readBack(original)).toMatchObject({ verified: false, reason: 'identity-mismatch' });
    expect(await reconcileGitHubWrite(f.store, id, intent => f.publisher.readBack(intent))).toBe(false);
    expect(f.counts.exact).toBe(0);
    expect(f.store.getEffect(id)).toEqual(original);
    expect(f.posts()).toBe(1);
});

test.each(['payload', 'grant'] as const)('both CMS recovery callers classify a missing %s before provider reads', async field => {
    const f = operatorFixture();
    f.override.viewer = denied;
    await expect(f.create()).rejects.toThrow('reader-unavailable');
    delete f.override.viewer;
    f.store.updateEffect(id, 'uncertain', row => {
        if (field === 'payload') row.payload = null;
        else Reflect.deleteProperty(row.writer!, 'grant');
    });
    const original = f.store.getEffect(id)!;

    await expect(f.create()).rejects.toThrow('invalid-intent');
    f.run.status = 'blocked';
    const maintenance = new GitHubMaintenance(f.store, f.engine.agents, f.execute);
    await expect(maintenance.reconcile(f.run.id)).rejects.toThrow('invalid-intent');
    expect(f.counts).toEqual({ viewer: 1, exact: 0, inventory: 0 });
    expect(f.store.getEffect(id)).toEqual(original);
    expect(f.posts()).toBe(1);
});
