import { expect, test, vi } from 'vitest';
import { followProduction } from '../../../../server/jira-azure/production/follow-production';
import { promotionEffects, promotions } from './promotion-fixture';

function gate() {
    let resolve!: () => void;
    const promise = new Promise<void>(done => { resolve = done; });
    return { promise, resolve };
}

test.each([405, 499])('an interrupted dispatch stays single after reordering and retains its settled receipt over late ID %i', async lateId => {
    const { store, first, second, provider, row, rows, poll, writes } = promotions();
    let finish!: (value: { pullRequestId: number }) => void, sent!: () => void;
    const reachedAzure = new Promise<void>(resolve => { sent = resolve; });
    provider.send = () => new Promise(resolve => { finish = resolve; sent(); });
    const original = poll();
    await reachedAzure;
    const [intent] = promotionEffects(store);
    expect(intent).toMatchObject({ status: 'dispatching', work: { id: first.key }, authorization: first.runId });
    store.state.tickets.reverse();
    await poll();
    store.recover();
    expect(store.getEffect(intent.id)?.status).toBe('uncertain');
    store.state.tickets.pop();
    second.commit = 'c'.repeat(40);
    second.runId = 'later-run';
    await poll();
    expect(writes).toHaveLength(1);
    rows.push(row(405, writes[0]));
    await poll();
    expect(second.production).toMatchObject({ pr: 405, prSource: 'joined' });
    const settled = store.getEffect(intent.id);
    expect(settled).toMatchObject({ status: 'verified', work: intent.work, authorization: intent.authorization, receipt: { id: 405 } });
    finish({ pullRequestId: lateId });
    await original;
    expect(promotionEffects(store)).toEqual([settled]);
    expect(first.production?.pr).toBeUndefined();
    expect(writes).toHaveLength(1);
    expect(store.state.events.filter(event => event.kind === 'effect-reconciled')).toHaveLength(1);
});

test('a late successful response is saved on the recovered effect and verified by ID without a marker', async () => {
    const { store, poll, rows, row, provider, writes, reads } = promotions();
    let finish!: (result: { pullRequestId: number }) => void, sent!: () => void;
    const dispatched = new Promise<void>(resolve => { sent = resolve; });
    provider.send = () => new Promise(resolve => { finish = resolve; sent(); });
    const original = poll();
    await dispatched;
    const [intent] = promotionEffects(store);
    store.recover();
    expect(store.getEffect(intent.id)).toMatchObject({ status: 'uncertain', receipt: null });

    rows.push({ ...row(401), description: 'Edited description' });
    finish({ pullRequestId: 401 });
    await original;
    await poll();
    expect(reads).toContainEqual(['repos', 'pr', 'show', '--id', '401', '--detect', 'false']);
    expect(promotionEffects(store)).toMatchObject([{ id: intent.id, status: 'verified', receipt: { id: 401 } }]);
    expect(store.state.events.filter(event => event.kind === 'effect-reconciled')).toHaveLength(1);
    expect(writes).toHaveLength(1);
});

test('a saved creation ID cannot be replaced by a different PR, even with matching text; it reconciles after the tickets leave', async () => {
    const { store, provider, row, rows, writes, poll, clock } = promotions();
    provider.send = async () => ({ pullRequestId: 407 });
    await poll();
    const [intent] = promotionEffects(store);
    expect(intent).toMatchObject({ status: 'uncertain', receipt: { id: 407 } });
    rows.push(row(406, writes[0]));
    await poll();
    expect(store.getEffect(intent.id)).toEqual(intent);
    clock.advance(31 * 86400000);
    rows.push({ ...row(407), status: 'completed' });
    await poll();
    expect(store.getEffect(intent.id)).toMatchObject({ status: 'verified', receipt: { id: 407 } });
    expect(writes).toHaveLength(1);
});

test('a lost response needs a unique Office reference in the original repository on the exact refs', async () => {
    const { store, provider, row, rows, writes, poll } = promotions();
    provider.send = async () => { throw new Error('Response lost'); };
    await poll();
    const [intent] = promotionEffects(store), matching = row(501, writes[0]);
    store.state.tickets.length = 0;
    for (const wrong of [{ repository: { id: 'foreign' } }, { sourceRefName: 'refs/heads/other' }, { targetRefName: 'refs/heads/other' }, { description: 'Opened by hand' }]) {
        rows.splice(0, rows.length, { ...matching, ...wrong });
        await poll();
        expect(store.getEffect(intent.id)).toEqual(intent);
    }
    rows.splice(0, rows.length, matching, row(502, writes[0]));
    await poll();
    expect(store.getEffect(intent.id)).toEqual(intent);
    rows.pop();
    await poll();
    expect(store.getEffect(intent.id)).toMatchObject({ status: 'verified', receipt: { id: 501 } });
    expect(writes).toHaveLength(1);
});

test.each(['completed', 'abandoned'])('a marker copied from a %s PR cannot prove the active PR belongs to the intent', async status => {
    const { store, provider, row, rows, writes, poll, first, reads } = promotions();
    provider.send = async () => { throw new Error('Lost response'); };
    await poll();
    const [intent] = promotionEffects(store);
    rows.push(row(502, writes[0]), ...Array.from({ length: 99 }, (_, i) => ({ ...row(700 + i), status: 'completed' })),
        { ...row(501, writes[0]), status });
    await poll();
    await poll();
    expect(first.production).toMatchObject({ pr: 502, prSource: 'joined' });
    expect(reads).toContainEqual(expect.arrayContaining(['--status', 'all', '--skip', '100']));
    expect(promotionEffects(store)).toEqual([intent]);
    expect(writes).toHaveLength(1);
});

test('a repeated history page cannot prove a marker is unique', async () => {
    const { store, provider, row, rows, writes, poll, io, reads } = promotions();
    provider.send = async () => { throw new Error('Lost response'); };
    await poll();
    const [intent] = promotionEffects(store);
    const original = row(501, writes[0]);
    rows.push(original);
    const read = io.read;
    io.read = async <T>(args: string[]) => {
        if (args.includes('all') && args.includes('--skip')) return [original] as T;
        return read<T>(args);
    };
    await poll();
    expect(promotionEffects(store)).toEqual([intent]);
    io.read = read;
    await poll();
    expect(reads).toContainEqual(expect.arrayContaining(['--status', 'all', '--skip', '1']));
    expect(promotionEffects(store)).toMatchObject([{ id: intent.id, status: 'verified', receipt: { id: 501 } }]);
    expect(writes).toHaveLength(1);
});

test.each([null, { id: 608 }])('a legacy promotion keeps ownership when its lead is gone, with saved receipt %j', async receipt => {
    const { store, first, rows, row, writes, poll, second, reads } = promotions();
    const id = `promotion-pr:${first.key}:${first.commit}:0`;
    const now = store.clock.now().toISOString();
    store.putEffect({
        id, work: { projectId: store.project.id, kind: 'delivery', id: first.key }, attemptId: `${first.commit}:0`,
        operation: 'azure-pr-create', target: 'staging->production', authorization: first.runId,
        payload: { lead: first.key, commit: first.commit }, expectedState: { source: 'refs/heads/staging', target: 'refs/heads/production', open: 0 },
        status: 'uncertain', createdAt: now, dispatchedAt: now, verifiedAt: '', error: 'Interrupted', elapsedMs: null, receipt,
    });
    store.state.tickets.shift();
    await poll();
    rows.push({ ...row(608), description: `Verified on staging by the Office: * ${first.key}: test` });
    await poll();
    expect(second.production).toMatchObject({ pr: 608, prSource: 'joined' });
    expect(promotionEffects(store)).toMatchObject([{ id, status: receipt ? 'verified' : 'uncertain', receipt }]);
    const count = reads.length;
    await poll();
    expect(reads).toHaveLength(count);
    expect(writes).toEqual([]);
});

test('a saved legacy abandonment still covers previously followed participants after its lead leaves', async () => {
    const { store, clock, first, second, rows, row, writes, poll, add } = promotions();
    const since = clock.now().toISOString();
    first.production = { since };
    second.production = { since };
    clock.advance(1000);
    const id = `promotion-pr:${first.key}:${first.commit}:0`, now = clock.now().toISOString();
    store.putEffect({
        id, work: { projectId: store.project.id, kind: 'delivery', id: first.key }, attemptId: `${first.commit}:0`,
        operation: 'azure-pr-create', target: 'staging->production', authorization: first.runId,
        payload: { lead: first.key, commit: first.commit }, expectedState: { source: 'refs/heads/staging', target: 'refs/heads/production', open: 0 },
        status: 'uncertain', createdAt: now, dispatchedAt: now, verifiedAt: '', error: 'Interrupted', elapsedMs: null, receipt: { id: 608 },
    });
    store.state.tickets.shift();
    rows.push({ ...row(608), status: 'abandoned' });
    await poll();
    await poll();
    await poll();
    expect(promotionEffects(store)).toMatchObject([{ id, status: 'verified', receipt: { id: 608 } }]);
    expect(second.production?.pr).toBeUndefined();
    expect(writes).toEqual([]);

    clock.advance(1000);
    const later = add('QA-13', 'c');
    await poll();
    expect(writes).toHaveLength(1);
    expect(later.production?.pr).toBe(301);
    expect(second.production?.pr).toBeUndefined();
});

test.each(['abandoned', 'completed'])('reconciling a %s PR removes the original waiting note without linking it as open', async status => {
    const { store, first, second, poll, provider, rows, row, writes } = promotions();
    provider.send = async () => { throw new Error('Lost response'); };
    await poll();
    await poll();
    const [intent] = promotionEffects(store);
    expect(first.production?.note).toContain('Azure has not confirmed it');
    rows.push({ ...row(608, writes[0]), status });
    await poll();
    await poll();
    expect(promotionEffects(store)).toMatchObject([{ id: intent.id, status: 'verified', receipt: { id: 608, terminalStatus: status } }]);
    for (const t of [first, second]) {
        expect(t.production?.pr).toBeUndefined();
        if (status === 'abandoned') expect(t.production?.note).toContain('Pull request 608 was abandoned');
        else expect(t.production?.note).toBeUndefined();
    }
    expect(store.state.events.filter(event => event.kind === 'promotion-pr-abandoned')).toHaveLength(status === 'abandoned' ? 2 : 0);
    expect(writes).toHaveLength(1);
});

test('a response arriving after terminal reconciliation cannot open the PR or advance Jira readiness', async () => {
    const { store, azure, io, first, second, provider, rows, row, writes } = promotions();
    const jira = vi.fn(async () => { throw new Error('Unexpected Jira operation'); });
    let finish!: (value: { pullRequestId: number }) => void, sent!: () => void;
    const reachedAzure = new Promise<void>(resolve => { sent = resolve; });
    provider.send = () => new Promise(resolve => { finish = resolve; sent(); });
    const poll = () => followProduction(store, azure, io, jira);
    const original = poll();
    await reachedAzure;
    const [intent] = promotionEffects(store);
    rows.push({ ...row(610, writes[0]), status: 'abandoned' });
    await poll();
    const settled = store.getEffect(intent.id);
    expect(settled).toMatchObject({ status: 'verified', receipt: { id: 610, terminalStatus: 'abandoned' } });
    finish({ pullRequestId: 610 });
    await original;
    await poll();
    expect(promotionEffects(store)).toEqual([settled]);
    expect(writes).toHaveLength(1);
    for (const t of [first, second]) {
        expect(t.production?.pr).toBeUndefined();
        expect(t.production?.prUrl).toBeUndefined();
        expect(t.production?.note).toContain('Pull request 610 was abandoned');
    }
    expect(store.state.events.some(event => event.kind === 'promotion-pr-opened' || event.kind === 'production-ready')).toBe(false);
    expect(jira).not.toHaveBeenCalled();
});

test('a delayed open list from a prepared attempt cannot revive a reconciled abandonment', async () => {
    const { store, azure, io, first, second, provider, rows, row, writes } = promotions();
    const jira = vi.fn(async () => { throw new Error('Unexpected Jira operation'); });
    const poll = () => followProduction(store, azure, io, jira);
    const read = io.read;
    const prepared = gate(), resume = gate();
    const waiting = gate(), release = gate();
    let lists = 0;
    io.read = async <T>(args: string[]) => {
        if (args[2] === 'list' && args.includes('active')) {
            lists++;
            if (lists === 2) {
                prepared.resolve();
                await resume.promise;
                return [] as T;
            }
            if (lists === 3) {
                waiting.resolve();
                await release.promise;
                return [row(610, writes[0])] as T;
            }
        }
        return read<T>(args);
    };
    provider.send = async () => { throw new Error('Lost response'); };
    const original = poll();
    await prepared.promise;
    expect(promotionEffects(store)).toMatchObject([{ status: 'prepared' }]);
    const delayed = poll();
    await waiting.promise;
    resume.resolve();
    await original;
    rows.push({ ...row(610, writes[0]), status: 'abandoned' });
    await poll();
    const [terminal] = promotionEffects(store);
    expect(terminal).toMatchObject({ status: 'verified', receipt: { id: 610, terminalStatus: 'abandoned' } });
    release.resolve();
    await delayed;
    expect(promotionEffects(store)).toEqual([terminal]);
    expect(writes).toHaveLength(1);
    for (const t of [first, second]) {
        expect(t.production?.pr).toBeUndefined();
        expect(t.production?.prUrl).toBeUndefined();
        expect(t.production?.note).toContain('Pull request 610 was abandoned');
    }
    expect(store.state.events.some(e => ['promotion-pr-opened', 'promotion-pr-joined', 'production-ready'].includes(e.kind))).toBe(false);
    expect(jira).not.toHaveBeenCalled();
});

test('an intent that changes during history read-back cannot join the earlier active PR', async () => {
    const { store, azure, io, first, second, provider, rows, row, writes } = promotions();
    const jira = vi.fn(async () => { throw new Error('Unexpected Jira operation'); });
    const poll = () => followProduction(store, azure, io, jira);
    const dispatched = gate(), loseResponse = gate(), readingHistory = gate(), resumeHistory = gate();
    provider.send = async () => {
        dispatched.resolve();
        await loseResponse.promise;
        throw new Error('Lost response');
    };
    const original = poll();
    await dispatched.promise;
    const [intent] = promotionEffects(store);
    expect(intent.status).toBe('dispatching');
    rows.push(row(610, writes[0]));

    const read = io.read;
    io.read = async <T>(args: string[]) => {
        if (args[2] === 'list' && args.includes('all')) {
            readingHistory.resolve();
            await resumeHistory.promise;
        }
        return read<T>(args);
    };
    const delayed = poll();
    await readingHistory.promise;
    loseResponse.resolve();
    await original;
    expect(store.getEffect(intent.id)).toMatchObject({ status: 'uncertain', receipt: null });

    rows[0] = { ...rows[0], status: 'abandoned' };
    resumeHistory.resolve();
    await delayed;
    expect(store.getEffect(intent.id)?.status).toBe('uncertain');
    await poll();

    expect(writes).toHaveLength(1);
    expect(promotionEffects(store)).toMatchObject([{ id: intent.id, status: 'verified', receipt: { id: 610, terminalStatus: 'abandoned' } }]);
    for (const t of [first, second]) {
        expect(t.production?.pr).toBeUndefined();
        expect(t.production?.prUrl).toBeUndefined();
        expect(t.production?.note).toContain('Pull request 610 was abandoned');
    }
    expect(store.state.events.filter(e => e.kind === 'promotion-pr-abandoned')).toHaveLength(2);
    expect(store.state.events.some(e => ['promotion-pr-opened', 'promotion-pr-joined', 'production-ready'].includes(e.kind))).toBe(false);
    expect(jira).not.toHaveBeenCalled();
});
