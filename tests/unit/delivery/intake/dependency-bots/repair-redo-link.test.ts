import { afterEach, expect, test, vi } from 'vitest';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { outstandingBodyEdit } from '../../../../../server/delivery/intake/dependency-bots/relink-pin-courier';
import { linkRepairPending, MISSING_NATIVE_LINK } from '../../../../../server/delivery/repairs/bot-redo/link-wait';
import { scheduleStoppedCards } from '../../../../../server/delivery/stopped-card/schedule';
import { QuotaHeld } from '../../../../../server/github/quota-hold';
import { cleanupFakes } from '../../support/fake-github';
import { H1, H2, H3 } from '../../support/fake-bot-pr';
import { pinReplacement } from '../../support/fake-pin-replacement';

afterEach(cleanupFakes);
type Fixture = Awaited<ReturnType<typeof pinReplacement>>;
const waiting = (f: Fixture) => linkRepairPending(f.store.state, f.job, f.store.clock.now());
const actions = (f: Fixture) => currentOutbox(f.store).filter(a => a.ticket === f.job.key && a.status === 'open');
const patches = (f: Fixture) => f.writes().filter(m => m.method === 'PATCH');
const adoptedEvents = (f: Fixture) => f.store.state.events.filter(e => e.kind === 'pin-courier-adopted');
const blockedEvents = (f: Fixture) => f.store.state.events.filter(e => e.kind === 'pin-courier-blocked');
const pullRead = (args: string[]) => args[1]?.endsWith('/pulls/200');

function expectNoEscalation(f: Fixture) {
    scheduleStoppedCards(f.store);
    expect(actions(f)).toEqual([]);
    expect(f.job.stoppedCard).toBeUndefined();
    expect(f.state.cards[0].status).toBe('review');
    expect(f.state.comments).toEqual([]);
}

test('the strict reader still refuses a blocked adoption until a fresh qualification and native read-back', async () => {
    const f = await pinReplacement();
    f.adoption.status = 'blocked';
    f.store.state.coordination!.listener.nextCheckAt = '2026-11-26T01:00:00Z';
    await f.observe();
    expect(f.job.detail).toBe('PR observation unavailable: ' + MISSING_NATIVE_LINK);
    expect(waiting(f)).toBe(true);
    expect(f.store.state.coordination!.listener.nextCheckAt).toBe('');
    expect(actions(f)).toHaveLength(0);
    await f.poll();
    expect(f.adoption.status).toBe('adopted');
    expect(adoptedEvents(f)).toHaveLength(1);
    expect(f.job).toMatchObject({ status: 'blocked', head: H1 });
    expect(patches(f)).toHaveLength(2);
    await f.observe();
    expect(f.job).toMatchObject({ status: 'queued', head: H2 });
    expect(f.redo.linkWait).toBeUndefined();
});

test.each([1, 2, 4])('stale inventory and %i mixed reads retain the original wait', async mixedReads => {
    const f = await pinReplacement();
    await f.observe();
    const wait = structuredClone(f.redo.linkWait);
    const old = structuredClone(f.pr);
    old.head.sha = H3;
    let reads = 0;
    f.state.fail = (_, args) => {
        if (args[1]?.includes('/commits?')) (f.state.prCommits[200][0] as any).sha = ++reads <= mixedReads ? H1 : H2;
        return false;
    };
    const inventory = { read: async () => [old], invalidate: vi.fn() };
    await f.poll(inventory);
    expect(inventory.invalidate).toHaveBeenCalled();
    expect(f.adoption.status).toBe('adopted');
    expect(f.redo.linkWait?.deadline).toBe(wait?.deadline);
    if (mixedReads > 1) {
        expect(f.redo.linkWait).toEqual(wait);
        expect(patches(f)).toHaveLength(1);
        expectNoEscalation(f);
        if (mixedReads === 4) {
            f.advance(180);
            await f.poll(inventory);
            expect(actions(f).map(a => a.id)).toEqual(['ticket-job:' + f.job.id]);
            expect(patches(f)).toHaveLength(1);
        }
        f.state.fail = () => false;
        (f.state.prCommits[200][0] as any).sha = H2;
        await f.poll(inventory);
    }
    expect(f.adoption.relinkError).toBeUndefined();
    expect(patches(f)).toHaveLength(2);
    expect(f.job).toMatchObject({ head: H1, status: 'blocked', detail: MISSING_NATIVE_LINK });
    await f.observe();
    expect(f.redo.settled?.replacement).toBe(H2);
});

test('a quota deferral keeps the original deadline even across observation errors', async () => {
    const f = await pinReplacement();
    await f.observe();
    const wait = structuredClone(f.redo.linkWait);
    f.state.fail = (_, args) => {
        if (args[1]?.endsWith('/pulls/200')) throw new QuotaHeld({ until: '2026-11-26T00:05:00Z' });
        return false;
    };
    f.advance(179);
    await f.poll(); await f.observe();
    expect(f.redo.linkWait).toEqual(wait);
    expect(waiting(f)).toBe(true);
    expect(actions(f)).toHaveLength(0);
    f.advance(1);
    expect(actions(f)).toHaveLength(1);
    expect(patches(f)).toHaveLength(1);
});

test.each(['author', 'commit', 'tracker', 'editor'])('a conflicting %s is surfaced immediately and never authorizes a repair', async change => {
    const f = await pinReplacement();
    await f.observe();
    f.adoption.status = 'blocked';
    if (change === 'author') f.pr.user = { login: 'another-bot', id: 12 };
    if (change === 'commit') (f.state.prCommits[200][0] as any).author = { login: 'human' };
    if (change === 'tracker') f.state.issue.body = 'different tracker';
    if (change === 'editor') f.pr.editor = { __typename: 'User', login: 'human' };
    await f.poll();
    expect(f.adoption.status).toBe('blocked');
    expect(f.adoption.relinkError).toBeTruthy();
    expect(waiting(f)).toBe(false);
    expect(actions(f).map(a => a.id)).toContain('dependabot:200');
    expect(patches(f)).toHaveLength(1);
    expect(f.job.status).toBe('blocked');
});

test('an intervening human edit between qualification and dispatch preserves the new body and reports the change', async () => {
    const f = await pinReplacement();
    await f.observe();
    let reads = 0;
    f.state.fail = (_, args) => {
        if (args[1]?.endsWith('/pulls/200') && ++reads === 2) {
            f.pr.body = 'Keep this human change.';
            f.pr.editor = { __typename: 'User', login: 'human' };
        }
        return false;
    };
    await f.poll();
    expect(f.pr.body).toBe('Keep this human change.');
    expect(patches(f)).toHaveLength(1);
    expect(actions(f).length).toBeGreaterThan(0);
    expect(f.job.status).toBe('blocked');
});

test('a pre-dispatch hold sends nothing and a later poll can use the original guarded repair', async () => {
    const f = await pinReplacement();
    await f.observe();
    let reads = 0;
    f.state.fail = (_, args) => {
        if (args[1]?.endsWith('/pulls/200') && ++reads === 2) f.store.state.paused = true;
        return false;
    };
    await f.poll();
    expect(patches(f)).toHaveLength(1);
    expect(waiting(f)).toBe(true);
    f.store.state.paused = false;
    await f.poll();
    expect(patches(f)).toHaveLength(2);
    expect(f.job.status).toBe('blocked');
});

test('a hold at the synchronous dispatch claim rejects only the prepared attempt', async () => {
    const f = await pinReplacement();
    await f.observe();
    const wait = structuredClone(f.redo.linkWait);
    const get = f.store.getEffect.bind(f.store);
    let prepared = '';
    const atClaim = vi.spyOn(f.store, 'getEffect').mockImplementation(id => {
        const effect = get(id);
        if (f.store.db.isTransaction && effect?.status === 'prepared' && id.startsWith(`harness:${f.adoption.id}:pr-body:200:${H2}:`)) {
            prepared = id;
            f.store.state.draining = true;
        }
        return effect;
    });
    await f.poll();
    atClaim.mockRestore();
    expect(prepared).toBeTruthy();
    expect(get(prepared)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
    expect(f.redo.linkWait).toEqual(wait);
    expect(patches(f)).toHaveLength(1);
    f.store.state.draining = false;
    await f.poll();
    expect(get(prepared + ':retry-1')?.status).toBe('verified');
    expect(patches(f)).toHaveLength(2);
    expect(f.redo.linkWait?.deadline).toBe(wait?.deadline);
});

test('an uncertain PATCH stays on the original body intent through another revision and native restoration', async () => {
    const f = await pinReplacement();
    await f.observe();
    f.state.loseResponse = (_, args) => args.includes('PATCH');
    await f.poll();
    expect(outstandingBodyEdit(f.store, f.adoption)).toBe(true);
    f.state.loseResponse = () => false;
    f.pr.body = 'A new bot revision';
    f.state.nativeLinks[200] = false;
    for (let n = 0; n < 2; n++) {
        await f.poll(); await f.observe(); scheduleStoppedCards(f.store);
        expect(f.job.stoppedCard).toBeUndefined();
        expect(f.job.status).toBe('blocked');
        expect(patches(f)).toHaveLength(2);
    }
    f.state.nativeLinks[200] = true;
    await f.poll(); await f.observe();
    expect(outstandingBodyEdit(f.store, f.adoption)).toBe(false);
    expect(f.redo.settled?.replacement).toBe(H2);
    expect(patches(f)).toHaveLength(2);
});

test('a changed original wait cannot fall through to ordinary relinking or renew its deadline', async () => {
    const f = await pinReplacement();
    await f.observe();
    f.redo.linkWait!.adoption = 'another-adoption';
    await f.poll();
    expect(patches(f)).toHaveLength(1);
    expect(f.adoption.status).toBe('blocked');
    expect(actions(f).length).toBeGreaterThan(0);
    expect(blockedEvents(f)).toHaveLength(1);
    expect(f.adoption.at).toBe(f.store.clock.now().toISOString());
    await f.poll();
    expect(blockedEvents(f)).toHaveLength(1);
});

test('a lagging commit list after the original job was cancelled defers adoption checks without escalating', async () => {
    const f = await pinReplacement();
    await f.observe();
    f.job.status = 'cancelled';
    const successor = f.candidate({ existingPR: true, pr: 200, prUrl: f.pr.html_url, stage: 'merge',
        status: 'watching', head: H1, branch: f.job.branch, worktree: '' });
    const before = patches(f).length;
    (f.state.prCommits[200][0] as any).sha = H1;
    await f.poll();
    expect(f.adoption.status).toBe('adopted');
    expect(f.adoption.relinkError).toContain('PR and commits do not agree');
    expect(currentOutbox(f.store).some(a => a.id === 'dependabot:200' && a.status === 'open')).toBe(false);
    expect(patches(f)).toHaveLength(before);
    expect(f.redo.settled).toBeUndefined();
    expect(successor.head).toBe(H1);
    f.state.nativeLinks[200] = true;
    const writes = structuredClone(f.state.mutations);
    await f.observe();
    scheduleStoppedCards(f.store);
    expect(successor).toMatchObject({ status: 'watching', head: H1 });
    expect(successor.stoppedCard).toBeUndefined();
    expect(actions(f)).toEqual([]);
    expect(f.redo.linkWait).toBeUndefined();
    expect(f.redo.settled).toBeUndefined();
    expect(f.state.mutations).toEqual(writes);

    (f.state.prCommits[200][0] as any).sha = H2;
    await f.poll();
    await f.observe();
    expect(f.adoption.relinkError).toBeUndefined();
    expect(f.adoption.status).toBe('adopted');
    expect(f.redo.settled?.replacement).toBe(H2);
    expect(successor.head).toBe(H2);
    expect(patches(f)).toHaveLength(before);
});

test.each([false, true])('a cancelled original job releases the wait without transferring its delay or spent request (observe first=%s)', async observeFirst => {
    const f = await pinReplacement();
    await f.observe();
    const effect = f.store.getEffect(f.redo.effectId!);
    f.job.status = 'cancelled';
    const successor = f.candidate({ existingPR: true, pr: 200, prUrl: f.pr.html_url, stage: 'merge',
        status: 'watching', head: H1, branch: f.job.branch, worktree: '' });
    expect(successor.id).not.toBe(f.job.id);
    if (observeFirst) {
        const wait = structuredClone(f.redo.linkWait), writes = structuredClone(f.state.mutations);
        await f.observe();
        expect(successor).toMatchObject({ status: 'blocked', head: H1, detail: MISSING_NATIVE_LINK });
        expect(linkRepairPending(f.store.state, successor, f.store.clock.now())).toBe(false);
        expect(f.redo.linkWait).toEqual(wait);
        expect(f.redo.settled).toBeUndefined();
        expect(f.state.mutations).toEqual(writes);
        f.state.nativeLinks[200] = true;
    }
    await f.poll();
    expect(f.adoption.status).toBe('adopted');
    expect(f.redo.linkWait).toBeUndefined();
    expect(f.store.getEffect(f.redo.effectId!)).toEqual(effect);
    expect(patches(f)).toHaveLength(1);
    f.state.nativeLinks[200] = true;
    await f.observe();
    expect(f.redo.settled?.replacement).toBe(H2);
    expect(f.redo.linkWait).toBeUndefined();
    expect(successor.head).toBe(H2);
});

test('a quota-deferred blocked adoption yields one ordinary escalation when its original deadline passes', async () => {
    const f = await pinReplacement();
    f.adoption.status = 'blocked';
    await f.observe();
    expect(actions(f)).toHaveLength(0);
    const detail = 'PR observation unavailable: ' + MISSING_NATIVE_LINK;
    expect(f.job.detail).toBe(detail);
    f.advance(180);
    await f.observe();
    expect(actions(f)).toMatchObject([{ id: 'ticket-job:' + f.job.id,
        title: 'PR #' + f.job.pr + ' is missing its link to ' + f.job.key,
        nextAction: 'GitHub needs to list this issue under the pull request’s linked issues before delivery can continue.' }]);
    expect(f.job.detail).toBe(detail);
});

test.each(['unchanged', 'other editor', 'same editor, different body'])('a delayed native link with %s checks the saved edit', async change => {
    const f = await pinReplacement();
    await f.observe();
    const wait = structuredClone(f.redo.linkWait);
    f.state.loseResponse = (_, args) => {
        if (args.includes('PATCH')) {
            f.pr.editor = { __typename: 'User', login: 'JFusco' };
            f.state.nativeLinks[200] = false;
        }
        return false;
    };
    await f.poll();
    const outstanding = () => f.store.db.prepare("SELECT id FROM effects WHERE status = 'uncertain'").all();
    const [effect] = outstanding();
    expect(effect?.id).toMatch(/^harness:adoption-200:pr-body:200:/);
    if (change === 'other editor') f.pr.editor = { __typename: 'User', login: 'human' };
    if (change === 'same editor, different body') f.pr.body = 'Keep this manual edit.\n\nCloses #5';
    const body = f.pr.body;
    f.advance(60);
    await f.poll();
    await f.observe();
    expect(patches(f)).toHaveLength(2);
    expect(f.pr.body).toBe(body);
    expect(outstanding()).toEqual([effect]);
    if (change !== 'unchanged') {
        expect(f.adoption.status).toBe('blocked');
        expect(f.redo.linkWait?.conflict).toBe(true);
        expect(actions(f).map(a => a.id)).toContain('dependabot:200');
        return;
    }
    expect(f.adoption.status).toBe('adopted');
    expect(f.redo.linkWait).toEqual(wait);
    expectNoEscalation(f);
    f.state.nativeLinks[200] = true;
    await f.poll();
    expect(f.store.getEffect(String(effect.id))?.status).toBe('verified');
    await f.observe();
    expect(f.redo.settled?.replacement).toBe(H2);
    expect(patches(f)).toHaveLength(2);
});

test.each([false, true])('one 502 observation preserves the wait with the native link restored=%s', async linked => {
    const f = await pinReplacement();
    await f.observe();
    const wait = structuredClone(f.redo.linkWait);
    f.state.nativeLinks[200] = linked;
    f.state.fail = (_, args) => pullRead(args) ? 'HTTP 502 Bad Gateway' : false;
    f.advance(60);
    await f.observe();
    expect(f.job.detail).toBe(MISSING_NATIVE_LINK);
    expect(f.adoption.status).toBe('adopted');
    expect(f.redo.linkWait).toEqual(wait);
    expectNoEscalation(f);
    f.state.fail = () => false;
    await f.poll();
    await f.observe();
    expect(f.redo.settled?.replacement).toBe(H2);
    expect(patches(f)).toHaveLength(linked ? 1 : 2);
});

test('a changed stop detail on a verified binding does not block adoption or authorize relinking', async () => {
    const f = await pinReplacement();
    await f.observe();
    const wait = structuredClone(f.redo.linkWait);
    f.job.detail = 'PR observation unavailable: HTTP 502 Bad Gateway';
    await f.poll();
    expect(f.adoption.status).toBe('adopted');
    expect(f.redo.linkWait).toEqual(wait);
    expect(patches(f)).toHaveLength(1);
    await f.observe();
    expect(waiting(f)).toBe(true);
});

test.each([false, true])('a later qualified head with native link=%s settles without renewing the wait', async linked => {
    const f = await pinReplacement();
    await f.observe();
    const { replacement, firstSeenAt, deadline } = f.redo.linkWait!;
    f.advance(60);
    f.publish(H3, { checks: 'pass' });
    f.state.nativeLinks[200] = linked;
    await f.poll();
    expect(f.redo.linkWait).toMatchObject({ replacement, firstSeenAt, deadline });
    expect(waiting(f)).toBe(true);
    expectNoEscalation(f);
    expect(f.adoption.status).toBe('adopted');
    expect(patches(f)).toHaveLength(linked ? 1 : 2);
    await f.observe();
    expect(f.redo.settled?.replacement).toBe(H3);
    expect(f.redo.linkWait).toBeUndefined();
});

test.each(['blocked', 'cancelled'] as const)('a closed unmerged PR withdraws its blocked adoption with a %s job', async status => {
    const f = await pinReplacement();
    await f.observe();
    f.pr.editor = { __typename: 'User', login: 'human' };
    await f.poll();
    expect(actions(f).map(a => a.id)).toContain('dependabot:200');
    f.pr.state = 'closed';
    f.job.status = status;
    await f.poll();
    expect(f.adoption.status).toBe('withdrawn');
    expect(currentOutbox(f.store).find(a => a.id === 'dependabot:200')?.status).toBe('resolved');
    expect(patches(f)).toHaveLength(1);
});

test('an external merge with an unsettled wait does not reopen the adoption', async () => {
    const f = await pinReplacement();
    await f.observe();
    f.state.nativeLinks[200] = true;
    Object.assign(f.pr, { state: 'closed', merged: true, merged_at: f.store.clock.now().toISOString(), merge_commit_sha: 'f'.repeat(40) });
    await f.observe();
    expect(f.job.mergeCommit).toBe(f.pr.merge_commit_sha);
    expect(f.redo.linkWait).toBeDefined();
    await f.poll();
    expect(f.adoption.status).toBe('adopted');
    expect(actions(f).map(a => a.id)).not.toContain('dependabot:200');
});

test('repeated refusal of the original link receipt emits no qualification event', async () => {
    const f = await pinReplacement();
    f.adoption.status = 'blocked';
    f.store.db.prepare('DELETE FROM effects WHERE id = ?').run(`harness:adoption-200:pr-body:200:${H1}`);
    await f.observe();
    for (let poll = 0; poll < 3; poll++) await f.poll();
    expect(f.adoption.status).toBe('blocked');
    expect(f.adoption.relinkError).toContain('No verified original Office link');
    expect(adoptedEvents(f)).toHaveLength(0);
    expect(blockedEvents(f)).toHaveLength(1);
    expect(patches(f)).toHaveLength(1);
});

test('a successful original-head poll clears a transient error and allows the next failure to be reported', async () => {
    const f = await pinReplacement();
    f.publish(H1, { mergeable: false });
    const fail = (_: string, args: string[]) => args[1]?.includes('/commits?') ? 'HTTP 502 Bad Gateway' : false;
    f.state.fail = fail;
    await f.poll();
    expect(f.adoption.relinkError).toContain('HTTP 502');
    f.state.fail = () => false;
    await f.poll();
    expect(f.adoption.relinkError).toBeUndefined();
    f.state.fail = fail;
    await f.poll();
    expect(blockedEvents(f)).toHaveLength(2);
});

test.each([false, true])('a snapshot change followed by a mixed reread=%s defers without a conflict', async mixed => {
    const f = await pinReplacement();
    await f.observe();
    const wait = structuredClone(f.redo.linkWait);
    let snapshots = 0, commits = 0;
    f.state.fail = (_, args) => {
        if (args[1] === 'graphql' && ++snapshots === 2) f.pr.body = 'A new Pin Courier description.';
        if (mixed && args[1]?.includes('/commits?') && ++commits === 3) (f.state.prCommits[200][0] as any).sha = H1;
        return false;
    };
    const inventory = { read: async () => [structuredClone(f.pr)], invalidate: vi.fn() };
    await f.poll(inventory);
    expect(snapshots).toBeGreaterThanOrEqual(3);
    expect(inventory.invalidate).toHaveBeenCalled();
    expect(f.adoption.status).toBe('adopted');
    expect(f.redo.linkWait).toEqual(wait);
    expect(patches(f)).toHaveLength(1);
    expectNoEscalation(f);
    f.state.fail = () => false;
    (f.state.prCommits[200][0] as any).sha = H2;
    await f.poll();
    expect(patches(f)).toHaveLength(2);
    await f.observe();
    expect(f.redo.settled?.replacement).toBe(H2);
});

test.each([
    { edit: 'rewrite', restored: false },
    { edit: 'rewrite', restored: true },
    { edit: 'uncertain PATCH', restored: false },
    { edit: 'uncertain PATCH', restored: true },
] as const)('same-head link loss records the wait after $edit, previously restored=$restored', async ({ edit, restored }) => {
    const f = await pinReplacement();
    f.state.nativeLinks[200] = true;
    if (restored) {
        f.state.nativeLinks[200] = false;
        await f.observe();
        f.state.nativeLinks[200] = true;
        await f.poll();
        expect(f.redo.linkWait?.restored).toBe(true);
    }
    f.advance(40);
    const now = f.store.clock.now();
    const firstSeenAt = f.redo.linkWait?.firstSeenAt ?? now.toISOString();
    const deadline = f.redo.linkWait?.deadline ?? new Date(now.getTime() + 180_000).toISOString();
    const rewrite = edit === 'rewrite';
    let snapshots = 0;
    f.state.fail = (_, args) => {
        if (args[1] === 'graphql' && ++snapshots === 2) {
            f.state.nativeLinks[200] = false;
            if (rewrite) f.pr.body = 'A new Pin Courier description.';
        }
        return false;
    };
    f.state.loseResponse = (_, args) => {
        if (rewrite || !args.includes('PATCH')) return false;
        f.state.nativeLinks[200] = false;
        return true;
    };
    const inventory = { read: async () => [structuredClone(f.pr)], invalidate: vi.fn() };
    await f.poll(inventory);
    expect(snapshots).toBeGreaterThanOrEqual(3);
    expect(inventory.invalidate).toHaveBeenCalled();
    expect(f.job).toMatchObject({ head: H1, status: 'blocked', detail: MISSING_NATIVE_LINK });
    expect(f.redo.linkWait).toMatchObject({ replacement: H2, firstSeenAt, deadline });
    expect(f.redo.linkWait?.restored).toBeUndefined();
    expect(waiting(f)).toBe(true);
    expectNoEscalation(f);
    expect(patches(f)).toHaveLength(rewrite ? 1 : 2);
    if (rewrite) {
        expect(f.adoption.relinkError).toContain('Only a current Pin Courier body rewrite');
    } else {
        expect(outstandingBodyEdit(f.store, f.adoption)).toBe(true);
        const wait = structuredClone(f.redo.linkWait);
        for (let poll = 0; poll < 2; poll++) {
            f.advance(30);
            await f.poll(inventory);
            expect(f.redo.linkWait).toEqual(wait);
            expect(patches(f)).toHaveLength(2);
        }
        expect(outstandingBodyEdit(f.store, f.adoption)).toBe(true);
    }
});

test.each(['human edit', 'wrong target'])('a %s confirmed before the first observation stays actionable', async change => {
    const f = await pinReplacement();
    expect(f.redo.linkWait).toBeUndefined();
    if (change === 'human edit') f.pr.editor = { __typename: 'User', login: 'human' };
    else f.state.nativeIssueRefs[200] = [{ number: 6, url: f.issueUrl.replace(/5$/, '6') }];
    await f.poll();
    expect(f.adoption.status).toBe('blocked');
    expect(f.redo.linkWait).toMatchObject({ replacement: H2, conflict: true });
    for (let observation = 0; observation < 2; observation++) {
        await f.observe();
        expect(waiting(f)).toBe(false);
        expect(actions(f).map(a => a.id)).toContain('dependabot:200');
        expect(patches(f)).toHaveLength(1);
    }
});

test.each([
    { source: 'relink', mismatch: '' },
    { source: 'checkbox', mismatch: '' },
    { source: 'relink', mismatch: 'body' },
    { source: 'relink', mismatch: 'editor' },
])('a verified $source edit with mismatch="$mismatch" is checked when its link drops', async ({ source, mismatch }) => {
    const f = await pinReplacement();
    await f.observe();
    const wait = structuredClone(f.redo.linkWait);
    if (source === 'checkbox') {
        f.pr.editor = { __typename: 'User', login: 'JFusco' };
        f.state.nativeLinks[200] = true;
    } else {
        f.state.loseResponse = (_, args) => {
            if (args.includes('PATCH')) f.pr.editor = { __typename: 'User', login: 'JFusco' };
            return false;
        };
    }
    await f.poll();
    expect(f.redo.linkWait?.restored).toBe(true);
    const writes = patches(f).length;
    f.state.nativeLinks[200] = false;
    if (mismatch === 'body') f.pr.body += '\nAn intervening manual edit.';
    if (mismatch === 'editor') f.pr.editor.login = 'human';
    f.advance(130);
    await f.observe();
    await f.poll();
    expect(patches(f)).toHaveLength(writes);
    if (mismatch) {
        expect(f.adoption.status).toBe('blocked');
        expect(f.redo.linkWait?.conflict).toBe(true);
        expect(actions(f).map(a => a.id)).toContain('dependabot:200');
        return;
    }
    expect(f.adoption.status).toBe('adopted');
    expect(f.redo.linkWait).toEqual(wait);
    expectNoEscalation(f);
    f.advance(50);
    await f.poll();
    expect(actions(f).map(a => a.id)).toEqual(['ticket-job:' + f.job.id]);
    expect(patches(f)).toHaveLength(writes);
});

test.each(['delivery', 'adoption', 'cancelled delivery'])('the wait requires unique ownership with a second %s', async duplicate => {
    const f = await pinReplacement();
    await f.observe();
    if (duplicate === 'adoption')
        f.store.state.coordination!.adoptions!.push({ ...f.adoption, id: 'other-adoption', issue: 6, redos: [] });
    else
        f.delivery.jobs.push({ ...f.job, id: 'other-delivery', key: 'GH-6', status: duplicate === 'delivery' ? 'watching' : 'cancelled' });
    expect(waiting(f)).toBe(duplicate === 'cancelled delivery');
    if (duplicate === 'cancelled delivery') {
        expectNoEscalation(f);
        await f.poll();
        expect(patches(f)).toHaveLength(2);
        return;
    }
    await f.poll();
    expect(f.redo.linkWait?.conflict).toBe(true);
    expect(actions(f).map(a => a.id)).toContain('dependabot:200');
    expect(patches(f)).toHaveLength(1);
});

test.each([H2, H3])('a failed observation after restoration on %s surfaces its own error at the original deadline', async head => {
    const f = await pinReplacement();
    await f.observe();
    const stop = f.job.detail, { deadline } = f.redo.linkWait!;
    f.advance(130);
    if (head === H3) {
        f.publish(H3, { checks: 'pass' });
        f.state.nativeLinks[200] = true;
    }
    await f.poll();
    expect(f.redo.linkWait).toMatchObject({ deadline, restored: true });
    const sends = patches(f).length;
    f.state.fail = (_, args) => {
        if (pullRead(args)) throw Error('Replacement observation timed out');
        return false;
    };
    f.advance(49);
    await f.observe();
    expect(f.job.detail).toBe(stop);
    expectNoEscalation(f);
    f.advance(1);
    await f.observe();
    expect(f.job.detail).toContain('Replacement observation timed out');
    expect(f.job.detail).not.toContain(MISSING_NATIVE_LINK);
    expect(waiting(f)).toBe(false);
    expect(actions(f).map(a => a.id)).toEqual(['ticket-job:' + f.job.id]);
    scheduleStoppedCards(f.store);
    expect(f.job.stoppedCard?.phase).toBe('pending');
    expect(patches(f)).toHaveLength(sends);
    expect(f.redo.settled).toBeUndefined();
});

test.each([
    { head: H2, drops: false },
    { head: H2, drops: true },
    { head: H3, drops: true },
])('restoration on $head retires escalation pending observation, link drops again=$drops', async ({ head, drops }) => {
    const f = await pinReplacement();
    await f.observe();
    const { firstSeenAt, deadline } = f.redo.linkWait!;
    f.advance(179);
    if (head === H3) f.publish(H3, { checks: 'pass' });
    await f.poll();
    expect(f.redo.linkWait).toMatchObject({ firstSeenAt, deadline, restored: true });
    f.advance(2);
    expectNoEscalation(f);
    expect(f.job).toMatchObject({ stage: 'merge', status: 'blocked', head: H1 });
    expect(f.redo.settled).toBeUndefined();
    if (drops) f.state.nativeLinks[200] = false;
    await f.observe();
    if (drops) {
        expect(f.redo.linkWait).toMatchObject({ replacement: H2, firstSeenAt, deadline });
        expect(f.redo.linkWait?.restored).toBeUndefined();
        if (head === H3) expect(f.redo.linkWait?.conflict).toBe(true);
        expect(actions(f).map(a => a.id)).toEqual(['ticket-job:' + f.job.id]);
        scheduleStoppedCards(f.store);
        expect(f.job.stoppedCard?.phase).toBe('pending');
    } else {
        expect(f.redo.linkWait).toBeUndefined();
        expect(f.redo.settled?.replacement).toBe(H2);
        expect(f.job).toMatchObject({ status: 'queued', head: H2 });
    }
});
