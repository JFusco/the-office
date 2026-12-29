import { afterEach, expect, test, vi } from 'vitest';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { projectOutbox } from '../../../../../server/conversations/outbox';
import { majorTurn } from '../../../../../server/delivery/intake/dependency-bots/major-lane';
import { observeReservations } from '../../../../../server/delivery/intake/dependency-bots/observe-reservations';
import { adoptDependencyBot } from '../../../../../server/delivery/intake/dependency-bots/adopt';
import { pinCourier } from '../../../../../server/delivery/intake/dependency-bots/pin-courier';
import { officeTime } from '../../../../../src/contracts/office-time';
import type { AssignmentReview, DependabotAdoption, TicketJob } from '../../../../../src/shared';
import type { Store } from '../../../../../server/store/store';
import { BASE, cleanupFakes, fakeGitHub, HEAD, REPOSITORY } from '../../support/fake-github';

afterEach(cleanupFakes);
const start = '2026-01-02T12:00:00Z';
const later = '2026-01-02T12:02:00Z';
const clockAt = (store: Store, time: string) => { store.clock = { ...store.clock, now: () => new Date(time) }; };
const persistedOutbox = (store: Store) => (store.db.prepare("SELECT body FROM state_parts WHERE key='outbox'").get() as { body: string }).body;
function saveOutbox(store: Store) {
    store.state.outbox = currentOutbox(store);
    store.save();
    return store.state.outbox;
}

function fixture() {
    const f = fakeGitHub(5, { onDisk: true }), store = f.store;
    clockAt(store, start);
    const record: DependabotAdoption = { id: 'adoption', bot: 'pin-courier', majorBranch: 'renovate/office-major-example',
        status: 'adopted', pr: 3, issue: 5, title: '', url: `https://github.com/${REPOSITORY}/pull/3`, detail: '', at: '2026-01-01T00:00:00Z' };
    store.state.coordination!.adoptions = [record];
    const repo = { full_name: REPOSITORY };
    const pull = { number: 3, html_url: record.url, title: 'Upgrade a dependency', body: 'Closes #5', state: 'closed', closed_at: record.at, merged: true,
        merged_at: record.at, merge_commit_sha: 'f'.repeat(40), user: { login: 'pin-courier[bot]', id: 351979519 },
        head: { ref: record.majorBranch, sha: HEAD, repo }, base: { ref: 'main', repo } };
    const openPull = () => ({ ...pull, state: 'open', closed_at: null, merged: false, merged_at: null, merge_commit_sha: null });
    const tracker = { ...f.state.issue, user: { login: 'JFusco' }, body: '<!-- office-pin-courier-pr:3 -->', state: 'closed' };
    const execute = vi.fn(async (_program: string, args: string[], _options?: any) =>
        JSON.stringify(args[1].endsWith('pulls/3') ? pull : tracker));
    const reads = () => execute.mock.calls.map(([, args]) => args[1].replace(`repos/${REPOSITORY}/`, ''));
    const job = (overrides: Partial<TicketJob> = {}) => f.candidate({ status: 'cancelled', branch: record.majorBranch, existingPR: true,
        pr: 3, prUrl: record.url, worktree: '', head: HEAD, ...overrides });
    const observe = (inventory: any[] = []) => observeReservations(store, execute, inventory);
    const actions = () => currentOutbox(store).filter(a => a.status !== 'resolved');
    const recoverOutbox = (time = later) => {
        const saved = persistedOutbox(store);
        const reopened = f.reopen().store;
        clockAt(reopened, time);
        expect(persistedOutbox(reopened)).toBe(saved);
        reopened.recover(true);
        expect(persistedOutbox(reopened)).toBe(saved);
        return reopened;
    };
    return { f, store, record, pull, openPull, tracker, execute, reads, job, observe, actions, recoverOutbox };
}

test.each([HEAD, BASE])('a cancelled handoff still explains the hold at head %s', async head => {
    const { store, job, record, pull, observe, actions } = fixture();
    const stopped = job(), before = structuredClone(stopped);
    pull.head.sha = head;
    await observe();
    expect(stopped).toEqual(before);
    expect(record.reservationObservation).toMatchObject({ head, pull: 'merged', tracker: 'closed', job: { head: HEAD, status: 'cancelled', retired: false } });
    expect(actions()).toMatchObject([{ status: 'watching', title: expect.stringContaining('PR #3'), ticket: 'GH-5',
        detail: expect.stringContaining('The Office stopped its delivery.') }]);
    expect(majorTurn([record], store.state.coordination!.jobs!, 9)).toBe(false);
});

test('a no-job explanation retains the recorded check and owner action across clock, drain and recovery', async () => {
    const { store, record, execute, reads, observe, tracker, recoverOutbox } = fixture();
    expect(projectOutbox(store.state)).toMatchObject([{ title: expect.stringContaining('PR #3') }]);
    const check = '2026-01-02T12:01:00Z';
    store.state.coordination!.listener.nextCheckAt = check;
    await observe();
    expect(reads()).toEqual(['pulls/3', 'issues/5']);
    const first = structuredClone(record.reservationObservation);
    const original = saveOutbox(store);
    const bytes = persistedOutbox(store);
    expect(original).toMatchObject([{ status: 'watching', detail: expect.stringContaining('no delivery job') }]);
    expect(original[0].detail).toContain('verified closeout for this merge or a verified withdrawal');
    expect(original[0].detail).toContain(`The listener scheduled a project check for ${officeTime(check)}.`);
    clockAt(store, later);
    for (const [paused, draining] of [[false, false], [false, true], [true, true], [false, false]]) {
        Object.assign(store.state, { paused, draining });
        expect(saveOutbox(store)).toStrictEqual(original);
        expect(persistedOutbox(store)).toBe(bytes);
    }
    await observe();
    expect(reads()).toEqual(['pulls/3', 'issues/5', 'issues/5']);
    expect(record.reservationObservation).toStrictEqual(first);
    const reopened = recoverOutbox();
    expect(currentOutbox(reopened)).toStrictEqual(original);
    tracker.state = 'open';
    await observeReservations(reopened, execute, []);
    expect(reads()).toEqual(['pulls/3', 'issues/5', 'issues/5', 'issues/5']);
    const decision = currentOutbox(reopened);
    expect(decision).toMatchObject([{ status: 'open', updatedAt: new Date(later).toISOString(),
        nextAction: expect.stringContaining('tracker #5 and close it') }]);
    reopened.state.draining = true;
    expect(currentOutbox(reopened)).toStrictEqual(decision);
    expect(reopened.state.coordination!.jobs ?? []).toHaveLength(0);
    expect(majorTurn([reopened.state.coordination!.adoptions![0]], [], 9)).toBe(false);
    expect(execute.mock.calls.every(([program, args, options]) => program === 'gh' && args[0] === 'api' &&
        args.length === 2 && options.readOnly)).toBe(true);
});

test.each(['adoption', 'branch', 'target', 'legacy'] as const)('a saved merge gets a fresh PR read after %s changes', async changed => {
    const { store, record, pull, execute, reads, observe } = fixture();
    await observe();
    if (changed === 'adoption') record.id = 'replacement';
    if (changed === 'branch') pull.head.ref = record.majorBranch = 'renovate/office-major-replacement';
    if (changed === 'target') pull.base.ref = store.project.target = 'release';
    if (changed === 'legacy') delete record.reservationObservation!.target;
    execute.mockResolvedValueOnce(JSON.stringify({ ...pull, merged_at: null }));
    await observe();
    expect(reads()).toEqual(['pulls/3', 'issues/5', 'pulls/3']);
    expect(record.reservationObservation?.pull).toBe('unknown');
    await observe();
    expect(reads().slice(3)).toEqual(['pulls/3', 'issues/5']);
    expect(record.reservationObservation).toMatchObject({ pull: 'merged', tracker: 'closed', target: store.project.target });
});

test.each(['delivery', 'adoption'] as const)('a coalesced %s stop survives startup recovery byte for byte', async kind => {
    const { store, job, observe, record, recoverOutbox } = fixture();
    let id = 'dependabot:3';
    if (kind === 'delivery') id = 'ticket-job:' + job({ status: 'blocked', detail: 'Delivery stopped.' }).id;
    else Object.assign(record, { status: 'blocked', detail: 'Adoption stopped.' });
    await observe();
    const original = saveOutbox(store);
    const active = original.filter(item => item.status !== 'resolved');
    expect(active).toMatchObject([{ id, status: 'open', detail: expect.stringContaining('Later major upgrades') }]);
    expect(active[0]).not.toHaveProperty('nextAction');
    const reopened = recoverOutbox();
    expect(currentOutbox(reopened)).toStrictEqual(original);
});

test('coalescing both stops preserves the delivery instructions and the resolved adoption history', async () => {
    const { store, job, observe, actions, record, recoverOutbox } = fixture();
    Object.assign(record, { status: 'blocked', detail: 'The tracker linkage could not be verified.' });
    await observe();
    expect(actions()).toMatchObject([{ id: 'dependabot:3' }]);
    const stopped = job({ status: 'blocked', detail: 'Decision needed after failed checks.',
        parked: { stage: 'review', reason: 'The regression test failed.', instruction: 'Confirm the expected result.', at: start, published: true } });
    const adoption = store.state.outbox.find(item => item.id === 'dependabot:3')!;
    expect(adoption.status).toBe('open');
    const original = saveOutbox(store);
    expect(original).toHaveLength(2);
    const [delivery, history] = original;
    expect(delivery).toMatchObject({ id: 'ticket-job:' + stopped.id, ticket: stopped.key, url: stopped.prUrl, status: 'open' });
    expect(delivery.detail).toContain('The regression test failed.\n\nConfirm the expected result.');
    expect(delivery.detail).toContain(record.detail);
    expect(delivery.detail.match(/Later major upgrades/g)).toHaveLength(1);
    expect(history).toEqual({ ...adoption, status: 'resolved', updatedAt: new Date(start).toISOString() });
    const saved = persistedOutbox(store);
    clockAt(store, later);
    expect(saveOutbox(store)).toStrictEqual(original);
    expect(persistedOutbox(store)).toBe(saved);
    const reopened = recoverOutbox();
    expect(currentOutbox(reopened)).toStrictEqual(original);
});

test('a combined stop retains a writer action and a withdrawn adoption no longer claims the queue', async () => {
    const { store, job, observe, actions, record } = fixture();
    const stopped = job({ status: 'blocked', detail: 'The regression test failed.' });
    Object.assign(record, { status: 'blocked', detail: 'The tracker linkage could not be verified.' });
    await observe();
    expect(currentOutbox(store, store.state, () => ({
        phase: 'Writer stopped', detail: 'The original writer stopped.', owner: 'Morgan', next: 'Reconcile the original writer.',
    })).filter(item => item.status !== 'resolved')).toMatchObject([{ id: 'ticket-job:' + stopped.id, title: 'GH-5 · Writer stopped',
        nextAction: 'Reconcile the original writer.', detail: expect.stringContaining(record.detail) }]);
    expect(saveOutbox(store).some(item => item.id === 'dependabot:3')).toBe(false);
    record.status = 'withdrawn';
    expect(actions()).toMatchObject([{ id: 'ticket-job:' + stopped.id, detail: expect.not.stringContaining('Later major') }]);
});

test('missing PR data or contradictory adoption records cannot prove closure or admission', async () => {
    const { store, record, execute, observe, actions, recoverOutbox } = fixture();
    execute.mockRejectedValueOnce(new Error('unreadable'));
    await observe();
    expect(record.reservationObservation).toMatchObject({ pull: 'unknown', reason: 'evidence' });
    record.status = 'blocked';
    store.state.coordination!.adoptions!.push({ ...record, id: 'conflicting', majorBranch: 'renovate/office-major-other' });
    await observe();
    expect(actions()).toMatchObject([{ id: 'dependabot:3', detail: expect.stringContaining('do not identify one adoption') }]);
    expect(actions()[0].detail.match(/Later major upgrades/g)).toHaveLength(1);
    expect(execute).toHaveBeenCalledTimes(1);
    const original = saveOutbox(store);
    const reopened = recoverOutbox();
    expect(currentOutbox(reopened)).toStrictEqual(original);
    const [saved] = reopened.state.coordination!.adoptions!;
    saved.status = 'refused';
    reopened.state.coordination!.adoptions = [saved];
    expect(currentOutbox(reopened).filter(a => a.status === 'open')).toMatchObject([{ id: 'dependabot:3' }]);
});

test('an unclaimed closeout owns the tracker while its merge commit matches', async () => {
    const { store, job, tracker, pull, observe, actions, reads } = fixture();
    const closeout = job({ status: 'queued', stage: 'closeout', mergeCommit: pull.merge_commit_sha });
    const before = structuredClone(closeout);
    tracker.state = 'open';
    expect(store.activeClaims()).toHaveLength(0);
    await observe();
    expect(actions()).toMatchObject([{ status: 'watching', nextAction: expect.stringContaining('during closeout') }]);
    expect(closeout).toStrictEqual(before);
    closeout.status = 'cancelled';
    await observe();
    expect(actions()).toMatchObject([{ status: 'open', nextAction: expect.stringContaining('tracker #5 and close it') }]);
    expect(reads()).toEqual(['pulls/3', 'issues/5', 'issues/5']);
    expect(tracker.state).toBe('open');
});

test.each(['queued', 'working'] as const)('a %s intake review owns the tracker even without a job', async status => {
    const { store, tracker, observe, actions, reads } = fixture();
    tracker.state = 'open';
    const review: AssignmentReview = { id: 'intake', key: 'GH-5', summary: 'Intake review', url: tracker.html_url,
        queuedAt: start, startedAt: '', endedAt: '', status, detail: '', owner: 'Morgan' };
    store.state.coordination!.listener.reviews = [review];
    const before = structuredClone(review);
    await observe();
    expect(actions()).toMatchObject([{ status: 'watching', detail: expect.stringContaining('Another assignment') }]);
    expect(review).toStrictEqual(before);
    review.status = 'cancelled';
    await observe();
    expect(actions()).toMatchObject([{ status: 'open', nextAction: expect.stringContaining('tracker #5 and close it') }]);
    expect(store.state.coordination!.jobs ?? []).toHaveLength(0);
    expect(reads()).toEqual(['pulls/3', 'issues/5', 'issues/5']);
    expect(tracker.state).toBe('open');
});

test('verified external retirement explains the reservation without granting delivery credit', async () => {
    const { f, store, record, job, observe, actions, reads } = fixture();
    const retired = job();
    retired.steps.push({ stage: 'external-delivery-readback', result: { outcome: 'passed', summary: 'External delivery verified',
        commit: retired.head, evidence: [], findings: [], receipts: [{ id: `external-delivery:${retired.id}`, action: 'external-delivery-readback',
            target: f.issueUrl, verified: true, uncertain: false, detail: 'Verified matching external delivery' }],
        previewUrl: '', worktree: '', branch: retired.branch, prId: retired.pr, qaRunDir: '', paidRuns: 0, blocker: '' } });
    const before = structuredClone(retired);
    await observe();
    expect(record.reservationObservation?.job?.retired).toBe(true);
    expect(actions()).toMatchObject([{ status: 'watching', detail: expect.stringContaining('retired after verified external delivery') }]);
    expect(actions()[0].detail).toContain('verified closeout for this merge or a verified withdrawal');
    expect(actions()[0].detail).not.toContain('stopped its delivery');
    expect(majorTurn([record], store.state.coordination!.jobs!, 9)).toBe(false);
    expect(record.status).toBe('adopted');
    expect(retired).toStrictEqual(before);
    expect(reads()).toEqual(['pulls/3', 'issues/5']);
});

test('conflicting inventory rows are order-independent and override an older verified merge', async () => {
    const { openPull, record, execute, observe, actions, store } = fixture();
    await observe();
    execute.mockClear();
    const open = openPull();
    const conflicting = { ...open, head: { ...open.head, sha: BASE } };
    await observe([open, conflicting]);
    const observation = structuredClone(record.reservationObservation);
    const outbox = actions();
    expect(observation).toMatchObject({ pull: 'conflict', reason: 'evidence' });
    expect(outbox).toMatchObject([{ status: 'watching', detail: expect.stringContaining('details conflict') }]);
    clockAt(store, later);
    await observe([conflicting, open]);
    expect(record.reservationObservation).toStrictEqual(observation);
    expect(actions()).toStrictEqual(outbox);
    await observe([{ ...open, merged: true }]);
    expect(record.reservationObservation?.pull).toBe('conflict');
    await observe([open]);
    expect(record.reservationObservation).toMatchObject({ pull: 'open', reason: 'wait' });
    expect(actions()).toMatchObject([{ status: 'watching', detail: expect.stringContaining('still open') }]);
    expect(execute).not.toHaveBeenCalled();
});

test('the normal poll checks a Ready successor and keeps its place behind the earlier reservation', async () => {
    const { f, store, record, openPull, job, actions } = fixture();
    const earlier = job(), jobs = store.state.coordination!.jobs!;
    const originalJobs = structuredClone(jobs);
    const open = openPull();
    const successor = { ...open, number: 9, html_url: `https://github.com/${REPOSITORY}/pull/9`,
        head: { ...open.head, ref: 'renovate/office-major-successor', sha: BASE }, body: 'A later major upgrade' };
    f.state.prs.push(open, successor);
    f.state.cards.push({ id: 'successor-card', kind: 'PullRequest', number: successor.number, status: 'ready' });
    f.state.prCommits[successor.number] = [{ sha: BASE, author: successor.user, committer: { login: 'web-flow' },
        commit: { message: 'Office-Update-Type: major', verification: { verified: true } } }];
    expect(await pinCourier.refusal(store, f.execute, successor)).toBe('');
    const execute = vi.fn(f.execute);
    const refusal = vi.fn(pinCourier.refusal);
    await adoptDependencyBot(store, execute, jobs, store.state.coordination!.pickup!, { ...pinCourier, refusal });
    expect(execute.mock.calls.some(([, args, options]) =>
        args[1] === 'graphql' && options?.readOnly && JSON.parse(options.input).variables?.item === 'successor-card')).toBe(true);
    expect(refusal).not.toHaveBeenCalled();
    expect(execute.mock.calls.every(([, args, options]) => options?.readOnly && !args[1].endsWith('/pulls/3'))).toBe(true);
    expect(record.reservationObservation?.pull).toBe('open');
    expect(actions()).toMatchObject([{ status: 'watching', detail: expect.stringContaining('still open') }]);
    expect(store.state.coordination!.adoptions!.map(adoption => adoption.id)).toEqual([record.id]);
    expect(jobs).toStrictEqual(originalJobs);
    expect(jobs[0]).toBe(earlier);
    expect(f.state.mutations).toEqual([]);
});
