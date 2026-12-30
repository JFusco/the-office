import { afterEach, expect, test, vi } from 'vitest';
import { currentOutbox } from '../../../../../server/conversations/current-outbox';
import { projectOutbox } from '../../../../../server/conversations/outbox';
import { writerOutbox } from '../../../../../server/conversations/writer-outbox';
import { deliveryRetryDecision } from '../../../../../server/delivery/attempts/delivery-retry';
import { majorTurn } from '../../../../../server/delivery/intake/dependency-bots/major-lane';
import { majorReservation } from '../../../../../server/delivery/intake/dependency-bots/major-reservation';
import { observeReservations } from '../../../../../server/delivery/intake/dependency-bots/observe-reservations';
import { adoptDependencyBot } from '../../../../../server/delivery/intake/dependency-bots/adopt';
import { pinCourier } from '../../../../../server/delivery/intake/dependency-bots/pin-courier';
import { HOLDS } from '../../../../../server/office/config';
import { outboxAction } from '../../../../../src/conversations/outbox-action';
import { outboxSummary } from '../../../../../src/conversations/outbox-summary';
import { officeTime } from '../../../../../src/contracts/office-time';
import type { AssignmentReview, DependabotAdoption, TicketJob, WorkTime } from '../../../../../src/shared';
import type { Store } from '../../../../../server/store/store';
import { deliveryTeamQueue } from '../../../../../server/scheduling/delivery-team-queue';
import { markAwaitingRepair, unmark } from '../../../incidents/repair/mark-fixture';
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

test.each(['open', 'closed'] as const)('a cancelled handoff explains the hold for an unmerged %s PR', async state => {
    const { store, job, record, pull, openPull, observe, actions } = fixture();
    const stopped = job(), before = structuredClone(stopped);
    Object.assign(pull, { merged: false, merged_at: null, merge_commit_sha: null });
    const inventory = state === 'open' ? [openPull()] : [];
    await observe(inventory);
    const observation = structuredClone(record.reservationObservation);
    const outbox = actions();
    expect(observation).toMatchObject({ pull: state, reason: state === 'open' ? 'wait' : 'evidence' });
    expect(outbox).toMatchObject([{ id: 'major-reservation:3', status: 'watching',
        detail: expect.stringContaining('verified closeout of a matching merge or a verified withdrawal'),
        nextAction: expect.stringMatching(state === 'open'
            ? /next poll.*Morgan.*route any decision to the project owner/
            : /Morgan.*verify who closed the pull request.*route any decision to the project owner/) }]);
    expect(outbox[0].detail).toContain(state === 'open' ? 'still open' : 'closed without a merge');
    clockAt(store, later);
    await observe(inventory);
    expect(record.reservationObservation).toStrictEqual(observation);
    expect(actions()).toStrictEqual(outbox);
    expect(stopped).toStrictEqual(before);
    expect(majorTurn([record], store.state.coordination!.jobs!, 9)).toBe(false);
});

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
    expect(original).toMatchObject([{ status: 'watching', title: 'PR #3 holds the major upgrade slot',
        detail: expect.stringContaining('no delivery job') }]);
    expect(original[0].detail).toContain('Later major upgrades in this project wait until it clears.');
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
    const { store, record, pull, tracker, execute, reads, observe, actions } = fixture();
    if (changed === 'legacy') tracker.state = 'open';
    await observe();
    if (changed === 'adoption') record.id = 'replacement';
    if (changed === 'branch') pull.head.ref = record.majorBranch = 'renovate/office-major-replacement';
    if (changed === 'target') pull.base.ref = store.project.target = 'release';
    if (changed === 'legacy') {
        expect(actions()[0].status).toBe('open');
        delete record.reservationObservation!.target;
        expect(actions()).toMatchObject([{ status: 'watching', nextAction: expect.not.stringContaining('close it') }]);
    }
    execute.mockResolvedValueOnce(JSON.stringify({ ...pull, merged_at: null }));
    await observe();
    expect(reads()).toEqual(['pulls/3', 'issues/5', 'pulls/3']);
    expect(record.reservationObservation?.pull).toBe('unknown');
    await observe();
    expect(reads().slice(3)).toEqual(['pulls/3', 'issues/5']);
    expect(record.reservationObservation).toMatchObject({ pull: 'merged', tracker: tracker.state, target: store.project.target });
    if (changed === 'legacy') expect(actions()[0].status).toBe('open');
});

test.each([
    ['pulls/3', new Error('unreadable PR'), { pull: 'unknown' }],
    ['issues/5', new SyntaxError('unreadable tracker'), { pull: 'closed', tracker: 'conflict' }],
] as const)('a rejected %s read preserves the saved owner decision', async (rejected, error, malformed) => {
    const { store, pull, tracker, record, execute, reads, observe, actions } = fixture();
    Object.assign(pull, { merged: false, merged_at: null });
    tracker.state = 'open';
    await observe();
    const saved = structuredClone(record.reservationObservation);
    const original = actions();
    expect(saved).toMatchObject({ pull: 'closed', tracker: 'open', reason: 'decision', at: new Date(start).toISOString() });
    expect(original).toMatchObject([{ status: 'open', updatedAt: new Date(start).toISOString() }]);
    clockAt(store, later);
    if (rejected === 'issues/5') execute.mockResolvedValueOnce(JSON.stringify(pull));
    execute.mockRejectedValueOnce(error);
    await observe();
    expect(reads().at(-1)).toBe(rejected);
    expect(record.reservationObservation).toStrictEqual(saved);
    expect(actions()).toStrictEqual(original);
    await observe();
    expect(reads().slice(-2)).toEqual(['pulls/3', 'issues/5']);
    expect(record.reservationObservation).toStrictEqual(saved);
    expect(actions()).toStrictEqual(original);
    if (rejected === 'issues/5') execute.mockResolvedValueOnce(JSON.stringify(pull));
    execute.mockResolvedValueOnce('incomplete JSON');
    await observe();
    expect(record.reservationObservation).toMatchObject({ ...malformed, at: new Date(later).toISOString(), reason: 'evidence' });
    expect(actions()).toMatchObject([{ status: 'watching', updatedAt: new Date(later).toISOString() }]);
});

test('a tracker read failure still records a newly observed PR head', async () => {
    const { store, pull, tracker, record, execute, observe, actions } = fixture();
    Object.assign(pull, { merged: false, merged_at: null });
    tracker.state = 'open';
    await observe();
    clockAt(store, later);
    pull.head.sha = BASE;
    execute.mockResolvedValueOnce(JSON.stringify(pull)).mockRejectedValueOnce(new Error('unreadable tracker'));
    await observe();
    expect(record.reservationObservation).toMatchObject({ pull: 'closed', head: BASE, tracker: 'unknown',
        reason: 'evidence', at: new Date(later).toISOString() });
    expect(actions()).toMatchObject([{ status: 'watching', detail: expect.stringContaining('matching tracker') }]);
});

test('a rejected read of a PR missing from the open inventory replaces the saved open state', async () => {
    const { store, record, openPull, execute, reads, observe, actions } = fixture();
    await observe([openPull()]);
    expect(record.reservationObservation).toMatchObject({ pull: 'open', reason: 'wait' });
    expect(actions()[0].detail).toContain('The pull request is still open.');

    clockAt(store, later);
    execute.mockRejectedValue(new Error('unreadable PR'));
    await observe();
    const at = new Date(later).toISOString();
    const saved = structuredClone(record.reservationObservation);
    expect(saved).toMatchObject({ pull: 'unknown', reason: 'evidence', at });
    const missing = actions();
    expect(missing).toMatchObject([{ status: 'watching', updatedAt: at,
        detail: expect.stringContaining('GitHub has not confirmed the state of this pull request.') }]);
    expect(missing[0].detail).not.toContain('The pull request is still open.');

    clockAt(store, '2026-01-02T12:04:00Z');
    await observe();
    expect(reads()).toEqual(['pulls/3', 'pulls/3']);
    expect(record.reservationObservation).toStrictEqual(saved);
    expect(actions()).toStrictEqual(missing);
});

test.each(['reservation', 'delivery stop', 'delivery wait'] as const)('a new open PR head advances the %s time with identical text', async kind => {
    const { store, record, job, openPull, observe, actions, recoverOutbox } = fixture();
    const delivery = kind === 'reservation' ? undefined : job({
        status: kind === 'delivery stop' ? 'blocked' : 'queued', detail: 'Delivery stopped.',
        updatedAt: '2026-01-01T00:00:00Z', stop: { kind: 'unclassified', at: start },
    });
    const served = (source: Store) => {
        const team = deliveryTeamQueue(source, kind === 'delivery wait' && delivery ? [{
            stage: delivery.stage, work: { kind: 'delivery', projectId: source.project.id, id: delivery.id },
            eligibility: { state: 'waiting', owner: 'Morgan', reason: 'Waiting for a prerequisite', cause: 'dependency', nextCheckAt: null },
        }] : []);
        return writerOutbox(source, source.state, team).filter(item => item.status !== 'resolved');
    };
    const open = openPull();
    await observe([open]);
    const first = actions();
    const savedId = kind === 'delivery stop' ? 'ticket-job:' + delivery!.id : 'major-reservation:3';
    const servedId = delivery ? 'ticket-job:' + delivery.id : savedId;
    expect(first).toMatchObject([{ id: savedId, updatedAt: new Date(start).toISOString() }]);
    const shown = served(store);
    expect(shown).toMatchObject([{ id: servedId, status: kind === 'delivery stop' ? 'open' : 'watching',
        updatedAt: new Date(start).toISOString() }]);

    clockAt(store, later);
    open.head.sha = BASE;
    await observe([open]);
    const at = new Date(later).toISOString();
    expect(record.reservationObservation).toMatchObject({ head: BASE, pull: 'open', at });
    const updated = [{ ...first[0], updatedAt: at }];
    expect(actions()).toStrictEqual(updated);
    const shownUpdated = [{ ...shown[0], updatedAt: at }];
    expect(served(store)).toStrictEqual(shownUpdated);

    const after = '2026-01-02T12:04:00Z';
    clockAt(store, after);
    await observe([open]);
    expect(record.reservationObservation?.at).toBe(at);
    expect(actions()).toStrictEqual(updated);
    expect(served(store)).toStrictEqual(shownUpdated);
    const saved = currentOutbox(store);
    const reopened = recoverOutbox(after);
    expect(currentOutbox(reopened)).toStrictEqual(saved);
    expect(served(reopened)).toStrictEqual(shownUpdated);
});

test.each(['delivery', 'adoption'] as const)('a coalesced %s stop survives startup recovery byte for byte', async kind => {
    const { store, job, observe, record, recoverOutbox } = fixture();
    let id = 'dependabot:3';
    if (kind === 'delivery') id = 'ticket-job:' + job({ status: 'blocked', detail: 'Delivery stopped.' }).id;
    else Object.assign(record, { status: 'blocked', detail: 'Adoption stopped.' });
    await observe();
    const original = saveOutbox(store);
    const active = original.filter(item => item.status !== 'resolved');
    expect(active).toMatchObject([{ id, status: 'open', detail: expect.stringContaining('PR #3 holds the major upgrade slot') }]);
    expect(active[0]).not.toHaveProperty('nextAction');
    const reopened = recoverOutbox();
    expect(currentOutbox(reopened)).toStrictEqual(original);
});

test('moving the listener check keeps the timestamp of an unobserved reservation stop', () => {
    const { store, job, record } = fixture();
    const stopped = job({ status: 'blocked', detail: 'Delivery stopped.' });
    const listener = store.state.coordination!.listener;
    listener.nextCheckAt = '2026-01-02T12:01:00Z';
    const id = 'ticket-job:' + stopped.id;
    const saveStop = () => saveOutbox(store).find(item => item.id === id)!;
    const original = saveStop();
    expect(record.reservationObservation).toBeUndefined();
    expect(original.updatedAt).toBe(new Date(start).toISOString());

    clockAt(store, later);
    listener.nextCheckAt = '2026-01-02T12:05:00Z';
    const schedule = 'The listener scheduled a project check for ' + officeTime(listener.nextCheckAt) + '.';
    expect(saveStop()).toMatchObject({ updatedAt: original.updatedAt, detail: expect.stringContaining(schedule),
        reservationDetail: expect.stringContaining(schedule) });

    stopped.detail = 'The tracker now needs a decision.';
    expect(saveStop()).toMatchObject({ updatedAt: new Date(later).toISOString(), detail: expect.stringContaining(stopped.detail) });
});

test('a replacement owns the reservation and keeps its first stop time through recovery', async () => {
    const { store, record, job, openPull, observe, actions, recoverOutbox } = fixture();
    const cancelled = job();
    const replacement = job({ status: 'queued' });
    expect(replacement.id).not.toBe(cancelled.id);
    expect(majorReservation(store.state, record)).toMatchObject({ job: replacement, conflict: '' });
    await observe([openPull()]);
    expect(saveOutbox(store)).toMatchObject([{ id: 'major-reservation:3', status: 'watching' }]);

    clockAt(store, later);
    Object.assign(replacement, { status: 'blocked', detail: 'Delivery stopped.' });
    const combined = saveOutbox(store);
    const stoppedAt = new Date(later).toISOString();
    expect(actions()).toMatchObject([{ id: 'ticket-job:' + replacement.id, status: 'open',
        detail: expect.stringContaining('PR #3 holds the major upgrade slot'), createdAt: stoppedAt, updatedAt: stoppedAt }]);
    const after = '2026-01-02T12:04:00Z';
    clockAt(store, after);
    expect(saveOutbox(store)).toStrictEqual(combined);
    const reopened = recoverOutbox(after);
    expect(currentOutbox(reopened)).toStrictEqual(combined);
    const [saved] = reopened.state.coordination!.adoptions!;
    reopened.state.coordination!.jobs!.push({ ...replacement, id: 'competing-delivery', status: 'queued' });
    expect(majorReservation(reopened.state, saved)).toMatchObject({
        job: undefined, conflict: expect.stringContaining('delivery history does not match'),
    });
    expect(currentOutbox(reopened)).toContainEqual(expect.objectContaining({ id: 'major-reservation:3', status: 'watching',
        detail: expect.stringContaining('delivery history does not match') }));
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
    expect(delivery.detail.match(/holds the major upgrade slot/g)).toHaveLength(1);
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
    expect(actions()).toMatchObject([{ id: 'ticket-job:' + stopped.id, detail: expect.not.stringContaining('major upgrade slot') }]);
});

test('a published delivery park keeps its own card move instruction when combined with a reservation', () => {
    const { store, job, actions } = fixture();
    store.state.coordination!.pickup = { enabled: true, status: 'Ready' };
    const stopped = job({ status: 'blocked', detail: 'Decision needed after failed checks.',
        parked: { stage: 'review', reason: 'The regression test failed.', at: start, published: true } });
    const [action] = saveOutbox(store);
    expect(actions()).toMatchObject([{ id: 'ticket-job:' + stopped.id, status: 'open' }]);
    expect(outboxAction(store.state, action)).toEqual({ owner: 'Joe', recorded: 'Move the card back to Ready to resume review.' });
    clockAt(store, later);
    expect(actions()).toStrictEqual([action]);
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
    expect(actions()[0].detail.match(/holds the major upgrade slot/g)).toHaveLength(1);
    expect(execute).toHaveBeenCalledTimes(1);
    const original = saveOutbox(store);
    const reopened = recoverOutbox();
    expect(currentOutbox(reopened)).toStrictEqual(original);
    const [saved] = reopened.state.coordination!.adoptions!;
    saved.status = 'refused';
    reopened.state.coordination!.adoptions = [saved];
    expect(currentOutbox(reopened).filter(a => a.status === 'open')).toMatchObject([{ id: 'dependabot:3' }]);
});

test('the enqueue transaction explains a discovered PR before discovery fills its branch', async () => {
    const { f, record, openPull, observe, store, actions } = fixture();
    await observe([openPull()]);
    f.delivery.enqueue('GH-5', record.pr);
    const [job] = f.delivery.jobs;
    expect(job.branch).toBe('');
    const saved = JSON.parse(persistedOutbox(store));
    expect(saved).toMatchObject([{ status: 'watching', url: record.url, detail: expect.stringContaining('still working on this upgrade') }]);
    clockAt(store, later);
    job.branch = record.majorBranch!;
    expect(actions()).toMatchObject([{ detail: saved[0].detail, updatedAt: saved[0].updatedAt, url: record.url }]);
    job.branch = 'other-branch';
    expect(actions()).toMatchObject([{ detail: expect.stringContaining('delivery history does not match'), url: '' }]);
});

test('a live matching job explains work in progress before a new observation', async () => {
    const { job, openPull, observe, actions, execute } = fixture();
    const inventory = [openPull()];
    await observe(inventory);
    const delivery = job({ status: 'queued' });
    const ongoing = [{ status: 'watching', detail: expect.stringContaining('still working on this upgrade'),
        nextAction: expect.stringContaining('next poll') }];
    expect(actions()).toMatchObject(ongoing);
    await observe(inventory);
    delivery.status = 'working';
    expect(actions()).toMatchObject(ongoing);
    const branch = delivery.branch;
    delivery.branch = 'other-branch';
    expect(actions()).toMatchObject([{ status: 'watching', detail: expect.stringContaining('delivery history does not match') }]);
    delivery.branch = branch;
    delivery.status = 'cancelled';
    expect(actions()).toMatchObject([{ status: 'watching', detail: expect.stringContaining('has not verified how this upgrade ended') }]);
    expect(execute).not.toHaveBeenCalled();
});

test.each([
    ['merge', 'watching'],
    ['ci-recovery', 'watching'],
    ['closeout', 'queued'],
    ['closeout', 'blocked'],
] as const)('an unclaimed %s job in %s owns the tracker while its merge commit matches', async (stage, status) => {
    const { store, job, tracker, pull, observe, actions, reads } = fixture();
    const closeout = job({ status, stage, mergeCommit: pull.merge_commit_sha,
        ...(status === 'blocked' && { detail: 'Error: gh exited 1: gh: HTTP 499', stop: { kind: 'transient', at: start } }) });
    if (status === 'blocked')
        expect(deliveryRetryDecision(store, closeout, store.clock.now())).toMatchObject({ state: 'pending', mode: 'read' });
    const before = structuredClone(closeout);
    expect(store.activeClaims()).toHaveLength(0);
    for (const state of ['closed', 'open']) {
        tracker.state = state;
        await observe();
        expect(actions()).toMatchObject([{ id: 'major-reservation:3', status: 'watching',
            nextAction: expect.stringContaining('during closeout') }]);
        expect(closeout).toStrictEqual(before);
    }
    closeout.status = 'cancelled';
    await observe();
    expect(actions()).toMatchObject([{ status: 'open', nextAction: expect.stringContaining('tracker #5 and close it') }]);
    expect(reads()).toEqual(['pulls/3', 'issues/5', 'issues/5', 'issues/5']);
    expect(tracker.state).toBe('open');
});

test('conflicting tracker proof stays visible during Office closeout until a matching read', async () => {
    const { record, job, tracker, pull, execute, observe, actions } = fixture();
    job({ status: 'queued', stage: 'closeout', mergeCommit: pull.merge_commit_sha });
    await observe();
    expect(actions()).toMatchObject([{ status: 'watching', nextAction: expect.stringContaining('during closeout') }]);
    for (const trackerResponse of [{ ...tracker, number: 9 }, { ...tracker, assignees: {} }]) {
        execute.mockResolvedValueOnce(JSON.stringify(trackerResponse));
        await observe();
        expect(record.reservationObservation).toMatchObject({ pull: 'merged', tracker: 'conflict', reason: 'evidence' });
        expect(actions()).toMatchObject([{ status: 'watching', detail: expect.stringContaining('tracker details conflict'),
            nextAction: expect.stringContaining('matching records') }]);
    }
    await observe();
    expect(record.reservationObservation).toMatchObject({ tracker: 'closed', reason: 'wait' });
    expect(actions()).toMatchObject([{ status: 'watching', nextAction: expect.stringContaining('during closeout') }]);
});

test.each(['queued', 'working', 'watching', 'blocked'] as const)('an unclaimed %s delivery keeps tracker closure informational', async status => {
    const { store, record, job, pull, tracker, observe, actions } = fixture();
    Object.assign(pull, { merged: false, merged_at: null });
    tracker.state = 'open';
    const delivery = job({ status, stage: 'review',
        ...(status === 'blocked' && { detail: 'Error: gh exited 1: gh: HTTP 499', stop: { kind: 'transient', at: start } }) });
    expect(store.activeClaims()).toHaveLength(0);
    if (status === 'blocked')
        expect(deliveryRetryDecision(store, delivery, store.clock.now())).toMatchObject({ state: 'pending', mode: 'read' });
    await observe();
    expect(actions()).toMatchObject([{ id: 'major-reservation:3', status: 'watching' }]);
    expect(actions()[0].nextAction).not.toContain('and close it');
    delivery.status = 'cancelled';
    await observe();
    expect(record.reservationObservation?.reason).toBe('decision');
    expect(actions()).toMatchObject([{ status: 'open', nextAction: expect.stringContaining('tracker #5 and close it') }]);
});

test.each(['merged', 'closed', 'open', 'unknown'] as const)('a recorded merge is compared with a %s PR', async state => {
    const { job, record, pull, openPull, tracker, execute, observe, actions } = fixture();
    tracker.state = 'open';
    const delivery = job({ status: state === 'merged' ? 'watching' : 'cancelled', stage: 'closeout', mergeCommit: BASE });
    if (state === 'closed') Object.assign(pull, { merged: false, merged_at: null });
    if (state === 'unknown') execute.mockRejectedValueOnce(new Error('Unavailable'));
    const inventory = state === 'open' ? [{ ...openPull(), head: { ...pull.head, sha: BASE } }] : [];
    await observe(inventory);
    expect(record.reservationObservation).toMatchObject({ pull: state, reason: 'evidence', job: { mergeCommit: BASE } });
    expect(actions()).toMatchObject([{ status: 'watching', detail: expect.stringContaining(state === 'unknown'
        ? 'has not confirmed the state' : 'recorded merge conflicts') }]);
    expect(actions()[0].nextAction).not.toContain('and close it');
    if (state === 'unknown') return;
    if (state === 'merged') delivery.mergeCommit = pull.merge_commit_sha;
    else delete delivery.mergeCommit;
    await observe(inventory);
    expect(actions()).toMatchObject([{ status: state === 'closed' ? 'open' : 'watching',
        ...(state === 'open' ? { detail: expect.stringContaining('still open') } :
            { nextAction: expect.stringContaining(state === 'merged' ? 'during closeout' : 'tracker #5 and close it') }) }]);
});

test('tracker and PR holds replace a saved closure decision at a stable time', async () => {
    const { store, record, pull, tracker, observe, actions, reads } = fixture();
    Object.assign(pull, { merged: false, merged_at: null });
    tracker.state = 'open';
    await observe();
    const saved = structuredClone(record.reservationObservation);
    for (const key of ['GH-3', 'GH-5']) {
        const before = HOLDS[key];
        try {
            HOLDS[key] = 'Synthetic hold';
            const held = actions();
            expect(held).toMatchObject([{ status: 'open', detail: expect.stringContaining('project hold applies'),
                nextAction: 'The project owner must lift the hold first.' }]);
            clockAt(store, later);
            expect(actions()).toStrictEqual(held);
        } finally {
            if (before === undefined) delete HOLDS[key];
            else HOLDS[key] = before;
        }
    }
    expect(record.reservationObservation).toStrictEqual(saved);
    expect(reads()).toEqual(['pulls/3', 'issues/5']);
    for (const key of ['GH-3', 'GH-5']) {
        try {
            HOLDS[key] = 'Synthetic hold';
            await observe();
            expect(record.reservationObservation?.reason).toBe('decision');
            expect(actions()[0].nextAction).toContain('lift the hold');
        } finally { delete HOLDS[key]; }
        expect(actions()).toMatchObject([{ status: 'watching', nextAction: expect.stringContaining('next poll') }]);
        await observe();
        expect(actions()[0].nextAction).toContain('close it');
    }
});

test.each(['adoption', 'delivery', 'tracker'] as const)('unsettled writes on the %s suppress a saved closure decision', async binding => {
    const { store, record, job, pull, tracker, observe, actions, reads, execute } = fixture();
    Object.assign(pull, { merged: false, merged_at: null });
    tracker.state = 'open';
    const stopped = job();
    const project = store.project.id;
    const relevant = binding === 'tracker' ? `${project}:issue:5` : `${project}:delivery:${binding === 'adoption' ? record.id : stopped.id}`;
    const add = store.db.prepare('INSERT INTO effects(id, work_key, status, body) VALUES (?, ?, ?, ?)');
    const update = store.db.prepare('UPDATE effects SET status = ? WHERE id = ?');
    const rejected = JSON.stringify({ dispatchedAt: start, notLandedAt: start });
    add.run('write', relevant, 'rejected', rejected);
    await observe();
    const saved = structuredClone(record.reservationObservation);
    const original = actions();
    expect(original).toMatchObject([{ status: 'open', nextAction: expect.stringContaining('tracker #5 and close it') }]);
    add.run('other-issue', `${project}:issue:6`, 'uncertain', '{}');
    add.run('other-project', 'other-project:issue:5', 'dispatching', '{}');
    expect(actions()).toStrictEqual(original);
    for (const status of ['dispatching', 'uncertain']) {
        update.run(status, 'write');
        expect(actions()).toMatchObject([{ status: 'watching', detail: expect.stringContaining('earlier change is still unconfirmed'),
            nextAction: 'The Office must verify the original change before moving on.' }]);
    }
    expect(record.reservationObservation).toStrictEqual(saved);
    expect(reads()).toEqual(['pulls/3', 'issues/5']);
    await observe();
    expect(record.reservationObservation).toMatchObject({ reason: 'evidence', detail: 'An earlier change is still unconfirmed.' });
    update.run('rejected', 'write');
    expect(actions()[0].nextAction).toContain('next poll');
    await observe();
    expect(actions()).toStrictEqual(original);
    expect(execute.mock.calls.every(([, , options]) => options.readOnly)).toBe(true);
    expect(majorTurn([record], [stopped], 9)).toBe(false);
});

test('a write or hold keeps conflicting provider identity visible on the same item', async () => {
    const { store, record, openPull, observe, actions, reads } = fixture();
    store.db.prepare('INSERT INTO effects(id, work_key, status, body) VALUES (?, ?, ?, ?)').run(
        'write', `${store.project.id}:delivery:${record.id}`, 'uncertain', '{}');
    const open = openPull();
    const bad = { ...open, head: { ...open.head, ref: 'different-branch' } };
    await observe([bad]);
    expect(record.reservationObservation).toMatchObject({ reason: 'evidence',
        detail: expect.stringMatching(/unconfirmed.*pull request details conflict/) });
    expect(actions()).toMatchObject([{ status: 'watching', detail: expect.stringMatching(/unconfirmed.*pull request details conflict/) }]);
    try {
        HOLDS['GH-3'] = 'Synthetic hold';
        expect(actions()).toMatchObject([{ status: 'open', detail: expect.stringMatching(/hold applies.*pull request details conflict/),
            nextAction: 'The project owner must lift the hold first.' }]);
        await observe([bad]);
        expect(record.reservationObservation).toMatchObject({ reason: 'decision',
            detail: expect.stringMatching(/hold applies.*pull request details conflict/) });
    } finally { delete HOLDS['GH-3']; }
    await observe([open]);
    expect(actions()).toMatchObject([{ status: 'watching', detail: expect.stringContaining('still unconfirmed') }]);
    expect(actions()[0].detail).not.toContain('conflict');
    expect(reads()).toEqual([]);
});

test('matching cancelled replacements keep the latest handoff and still check the tracker', async () => {
    const { store, record, job, observe, reads } = fixture();
    const first = job(), latest = job();
    expect(first.id).not.toBe(latest.id);
    expect(majorReservation(store.state, record)).toMatchObject({ job: latest, conflict: '' });
    await observe();
    expect(reads()).toEqual(['pulls/3', 'issues/5']);
    for (const stopped of [first, latest]) {
        stopped.branch = 'different-branch';
        expect(majorReservation(store.state, record)).toMatchObject({ job: undefined,
            conflict: expect.stringContaining('delivery history does not match') });
        stopped.branch = record.majorBranch!;
    }
    latest.status = 'blocked';
    first.branch = 'different-branch';
    expect(majorReservation(store.state, record)?.job).toBeUndefined();
    first.branch = record.majorBranch!;
    expect(majorReservation(store.state, record)?.job).toBe(latest);
});

test.each(['dispatching', 'uncertain', 'board', 'receipt', 'merge', 'delivery attempt', 'adoption attempt'] as const)('an earlier cancelled delivery still owns its %s change', async source => {
    const { store, record, pull, tracker, job, observe, actions, reads } = fixture();
    Object.assign(pull, { merged: false, merged_at: null });
    tracker.state = 'open';
    const earlier = job(), latest = job();
    await observe();
    expect(actions()).toMatchObject([{ status: 'open', nextAction: expect.stringContaining('tracker #5') }]);
    if (source === 'board') {
        earlier.boardUpdates = [{ stage: 'validate', head: earlier.head, project: 'board', item: 'card', field: 'lane',
            option: 'ready', target: 'Ready', at: start, status: 'pending', detail: 'Waiting for verification' }];
    } else if (source === 'receipt') {
        earlier.steps.push({ stage: 'validate', result: { outcome: 'blocked', summary: 'Waiting for verification',
            commit: earlier.head, evidence: [], findings: [], receipts: [{ id: 'write', action: 'update PR',
                target: earlier.prUrl, verified: false, uncertain: true, detail: 'No response' }],
            previewUrl: '', worktree: '', branch: earlier.branch, prId: earlier.pr, qaRunDir: '', paidRuns: 0, blocker: '' } });
    } else if (source === 'merge') {
        earlier.mergeIntentId = 'prepared';
        expect(actions()[0].status).toBe('open');
        earlier.mergeAttempt = { head: earlier.head, at: start };
    } else if (source === 'delivery attempt' || source === 'adoption attempt') {
        const attemptId = source === 'delivery attempt' ? earlier.id : record.id;
        store.db.prepare('INSERT INTO effects(id, work_key, status, body) VALUES (?, ?, ?, ?)').run(
            'write', store.project.id + ':issue:999', 'uncertain', JSON.stringify({ attemptId }));
    } else {
        store.db.prepare('INSERT INTO effects(id, work_key, status, body) VALUES (?, ?, ?, ?)').run(
            'write', store.project.id + ':delivery:' + earlier.id, source, '{}');
    }
    const detail = 'An earlier change is still unconfirmed.';
    expect(actions()).toMatchObject([{ status: 'watching', detail: expect.stringContaining(detail) }]);
    expect(reads()).toEqual(['pulls/3', 'issues/5']);
    await observe();
    expect(record.reservationObservation).toMatchObject({ job: { id: latest.id }, reason: 'evidence', detail });
    expect(majorTurn([record], [earlier, latest], 9)).toBe(false);
});

test.each(['running', 'stopping'] as const)('an earlier %s handoff takes precedence over tracker closure', async status => {
    const { store, record, pull, tracker, job, observe, actions } = fixture();
    Object.assign(pull, { merged: false, merged_at: null });
    tracker.state = 'open';
    const earlier = job(), latest = job();
    await observe();
    const decision = actions();
    const unrelated = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: 'unrelated' }, 'Sam', 'review');
    expect(actions()).toStrictEqual(decision);
    store.finishClaim(unrelated!.id, 'completed');
    const claim = store.claimWork({ projectId: store.project.id, kind: 'delivery', id: earlier.id }, 'Sam', 'review');
    if (status === 'stopping') store.finishClaim(claim!.id, status);
    expect(actions()[0].status).toBe('watching');
    await observe();
    expect(record.reservationObservation).toMatchObject({ reason: 'wait', job: { id: latest.id } });
    store.finishClaim(claim!.id, 'completed');
    await observe();
    expect(actions()[0].status).toBe('open');
    for (const handoff of [earlier, latest]) {
        store.state.workLog = [{ id: 'worker', requestId: handoff.id, status } as WorkTime];
        expect(actions()[0].status).toBe('watching');
        await observe();
        expect(record.reservationObservation).toMatchObject({ reason: 'wait', job: { id: latest.id } });
        store.state.workLog = [];
        await observe();
    }
    expect(actions()[0].status).toBe('open');
});

test('the retained merge of an earlier handoff must agree with the provider', async () => {
    const { record, pull, tracker, job, observe, actions } = fixture();
    tracker.state = 'open';
    const earlier = job(), latest = job();
    await observe();
    earlier.mergeCommit = pull.merge_commit_sha;
    expect(actions()[0].status).toBe('open');
    earlier.mergeCommit = BASE;
    const conflict = expect.stringContaining('recorded merge conflicts');
    expect(actions()).toMatchObject([{ status: 'watching', detail: conflict }]);
    try {
        HOLDS['GH-5'] = 'Synthetic hold';
        expect(actions()).toMatchObject([{ status: 'open', detail: conflict,
            nextAction: 'The project owner must lift the hold first.' }]);
        await observe();
        expect(record.reservationObservation).toMatchObject({ reason: 'decision', detail: conflict, job: { id: latest.id } });
    } finally { delete HOLDS['GH-5']; }
    expect(actions()).toMatchObject([{ status: 'watching', detail: conflict }]);
    await observe();
    expect(record.reservationObservation).toMatchObject({ reason: 'evidence', detail: conflict, job: { id: latest.id } });
});

test('a current unconfirmed stop keeps its instructions and accounts for the original worker', async () => {
    const { store, record, pull, tracker, job, observe, actions } = fixture();
    Object.assign(pull, { merged: false, merged_at: null });
    tracker.state = 'open';
    const stopped = job({ status: 'blocked', stage: 'implement', detail: 'Original stop.' });
    await observe();
    store.state.outbox = currentOutbox(store);
    stopped.stop = { kind: 'uncertain-effect', at: start };
    const check = (detail: string) => expect(actions()).toMatchObject([{ id: 'ticket-job:' + stopped.id,
        detail: expect.stringContaining(detail) }]);
    check('still unconfirmed');
    expect(actions()[0].detail).not.toContain('close it');
    saveOutbox(store);
    clockAt(store, later);
    stopped.detail = 'Updated original stop.';
    const [changed] = saveOutbox(store);
    expect(changed).toMatchObject({ detail: expect.stringContaining(stopped.detail), updatedAt: new Date(later).toISOString() });
    await observe();
    expect(record.reservationObservation?.reason).toBe('evidence');
    store.state.workLog = [{ id: 'writer', requestId: stopped.id, stage: 'github-implement', status: 'failed',
        failure: { category: 'uncertain-effect', dispatched: true, detail: 'Process failed' } } as WorkTime];
    await observe();
    check('close it');
    stopped.status = 'cancelled';
    store.state.workLog = [];
    await observe();
    expect(actions().find(item => item.id === 'major-reservation:3')?.nextAction).toContain('close it');
});

test.each(['missing ID', 'empty ID', 'duplicate ID', 'projectId', 'jobId', 'key', 'reference'] as const)('a conflicting delivery %s cannot own the reservation', async binding => {
    const { store, record, job, observe, actions, pull, tracker } = fixture();
    Object.assign(pull, { merged: false, merged_at: null });
    tracker.state = 'open';
    const delivery = job({ status: 'blocked' });
    expect(majorReservation(store.state, record)?.job).toBe(delivery);
    delivery.admission = { kind: 'linked-pr', projectId: store.project.id, jobId: delivery.id, key: delivery.key,
        at: start, reference: record.url };
    expect(majorReservation(store.state, record)?.job).toBe(delivery);
    if (binding === 'missing ID') Reflect.deleteProperty(delivery, 'id');
    else if (binding === 'empty ID') delivery.id = '';
    else if (binding === 'duplicate ID') {
        store.state.coordination!.jobs!.push({ ...delivery, pr: 41, key: 'GH-42' });
    } else {
        delivery.admission[binding] = binding === 'reference' ? `https://github.com/${REPOSITORY}/pull/4` : 'other';
    }
    expect(majorReservation(store.state, record)?.job).toBeUndefined();
    await observe();
    expect(record.reservationObservation).toMatchObject({ pull: 'unknown', reason: 'evidence',
        detail: expect.stringContaining('delivery history does not match') });
    expect(actions()).toContainEqual(expect.objectContaining({ id: 'major-reservation:3', status: 'watching',
        detail: expect.stringContaining('delivery history does not match') }));
});

test('local controls are visible before observation and after a change of handoff', async () => {
    const { store, record, job, observe, actions } = fixture();
    for (const phase of ['before first observation', 'after replacement']) {
        if (phase === 'after replacement') {
            await observe();
            job();
        }
        try {
            HOLDS['GH-5'] = 'Synthetic hold';
            expect(actions()).toMatchObject([{ status: 'open', nextAction: expect.stringContaining('lift the hold') }]);
        } finally { delete HOLDS['GH-5']; }
        store.db.prepare('INSERT INTO effects(id, work_key, status, body) VALUES (?, ?, ?, ?)').run(
            'write', store.project.id + ':delivery:' + record.id, 'dispatching', '{}');
        expect(actions()).toMatchObject([{ status: 'watching', detail: expect.stringContaining('still unconfirmed') }]);
        store.db.prepare("DELETE FROM effects WHERE id = 'write'").run();
        expect(actions()).toMatchObject([{ status: 'watching', detail: expect.stringContaining('has not verified') }]);
    }
});

test('an adoption without a job explains an outstanding parent PR dependency', async () => {
    const { store, record, job, observe, actions } = fixture();
    const child = job({ status: 'queued', pr: 4, key: 'GH-6', dependsOnPR: 4 });
    expect(actions()[0].detail).not.toContain('Other delivery work');
    child.dependsOnPR = record.pr;
    await observe();
    expect(record.reservationObservation).toMatchObject({ dependentPull: true });
    expect(actions()[0].detail).toContain('Other delivery work is still waiting for this pull request.');
    child.status = 'completed';
    expect(actions()[0].detail).not.toContain('Other delivery work');
    child.status = 'queued';
    delete child.dependsOnPR;
    await observe();
    expect(record.reservationObservation).not.toHaveProperty('dependentPull');
    expect(actions()[0].detail).not.toContain('Other delivery work');
    expect(majorReservation(store.state, record)?.job).toBeUndefined();
});

test.each([['3', false], ['pr:3', false], ['GH-3', false], ['issue:3', false], ['pr:3', true]] as const)(
    'the reservation explains a structured PR prerequisite for %s (cancelled handoff: %s)', async (id: string, cancelledHandoff) => {
    const { store, record, job, pull, openPull, observe, actions, reads } = fixture();
    if (cancelledHandoff) job();
    const target = { projectId: 'another-project', kind: 'pr' as const, id };
    const child = job({ status: 'queued', pr: 4, key: 'GH-6', prerequisites: [{
        target, condition: 'pr-merged', evidence: 'Requires the parent PR to merge', observedAt: start,
    }] });
    const open = openPull();
    const checkExcluded = async () => {
        await observe([open]);
        expect(record.reservationObservation).not.toHaveProperty('dependentPull');
        expect(actions()[0].detail).not.toContain('Other delivery work');
    };
    await checkExcluded();
    target.projectId = store.project.id;
    target.id = '9';
    await checkExcluded();
    target.id = id;

    clockAt(store, later);
    const jobs = store.state.coordination!.jobs!;
    const before = structuredClone(jobs);
    await observe([open]);
    const pending = structuredClone(record.reservationObservation);
    expect(pending).toMatchObject({ dependentPull: true, at: new Date(later).toISOString() });
    const explanation = actions();
    expect(explanation).toMatchObject([{ id: 'major-reservation:3', status: 'watching',
        detail: expect.stringContaining('Other delivery work is still waiting for this pull request.') }]);
    expect(explanation[0].detail).not.toContain('waiting for this job to complete');
    expect(pending?.job?.dependentWork).toBeUndefined();
    clockAt(store, '2026-01-02T12:03:00Z');
    await observe([open]);
    expect(record.reservationObservation).toStrictEqual(pending);
    expect(actions()).toStrictEqual(explanation);
    expect(jobs).toStrictEqual(before);
    expect(majorTurn([record], jobs, 9)).toBe(false);

    for (const status of ['completed', 'cancelled'] as const) {
        child.status = status;
        await checkExcluded();
    }
    expect(reads()).toEqual([]);

    child.status = 'queued';
    store.state.coordination!.dependencyObservations = [{
        target, condition: 'pr-merged', exists: true, complete: true, version: pull.merge_commit_sha, observedAt: later, error: '',
    }];
    expect(actions()[0].detail).not.toContain('Other delivery work');
    await observe();
    expect(record.reservationObservation).toMatchObject({ pull: 'merged' });
    expect(record.reservationObservation).not.toHaveProperty('dependentPull');
    expect(actions()[0].detail).not.toContain('Other delivery work');
    expect(reads()).toEqual(['pulls/3', 'issues/5']);
});

test('an old adoption missing its tracker keeps the same timestamp after reopening', async () => {
    const { record, execute, observe, actions, recoverOutbox } = fixture();
    Reflect.deleteProperty(record, 'issue');
    await observe();
    const saved = structuredClone(record.reservationObservation);
    const original = actions();
    expect(original).toMatchObject([{ status: 'watching', detail: expect.stringContaining('no confirmed tracker') }]);
    const reopened = recoverOutbox();
    await observeReservations(reopened, execute, []);
    const [adoption] = reopened.state.coordination!.adoptions!;
    expect(adoption).not.toHaveProperty('issue');
    expect(adoption.reservationObservation).toStrictEqual(saved);
    expect(currentOutbox(reopened)).toStrictEqual(original);
    expect(execute).not.toHaveBeenCalled();
});

test.each(['id', 'key'] as const)('a live job waiting on the stopped job’s %s stays visible in the explanation', async field => {
    const { store, record, job, pull, tracker, observe, actions, execute } = fixture();
    Object.assign(pull, { merged: false, merged_at: null });
    tracker.state = 'open';
    const stopped = job(), latest = job();
    const dependent: TicketJob = { ...stopped, id: 'dependent', key: 'GH-6', pr: 4, status: 'queued', prerequisites: [{
        target: { projectId: 'another-project', kind: 'delivery', id: stopped[field] }, condition: 'job-completed',
        evidence: '', observedAt: start,
    }] };
    const jobs = store.state.coordination!.jobs!;
    jobs.push(dependent);
    await observe();
    expect(actions()[0].detail).not.toContain('Other delivery work');
    dependent.prerequisites![0].target.projectId = store.project.id;
    const before = structuredClone(jobs);
    execute.mockRejectedValueOnce(new Error('unreadable PR'));
    await observe();
    expect(record.reservationObservation).toMatchObject({ pull: 'closed', tracker: 'open',
        job: { id: latest.id, dependentWork: true } });
    expect(actions()).toMatchObject([{ detail: expect.stringContaining('Other delivery work is still waiting') }]);
    expect(jobs).toStrictEqual(before);
    expect(majorTurn([record], jobs, 9)).toBe(false);
    dependent.status = field === 'id' ? 'completed' : 'cancelled';
    const observedAt = record.reservationObservation?.at;
    for (const time of [later, '2026-01-02T12:03:00Z']) {
        clockAt(store, time);
        expect(actions()).toMatchObject([{ status: 'open', updatedAt: observedAt,
            nextAction: expect.stringContaining('tracker #5 and close it') }]);
        expect(actions()[0].detail).not.toContain('Other delivery work');
    }
    execute.mockResolvedValueOnce(JSON.stringify(pull)).mockRejectedValueOnce(new Error('unreadable tracker'));
    await observe();
    expect(record.reservationObservation).toMatchObject({ pull: 'closed', tracker: 'open', job: { id: latest.id } });
    expect(record.reservationObservation?.job?.dependentWork).toBeUndefined();
    expect(actions()[0].detail).not.toContain('Other delivery work');
});

test('a combined stop keeps its original time after a temporary assignment clears', async () => {
    const { store, tracker, pull, job, observe, actions } = fixture();
    Object.assign(pull, { merged: false, merged_at: null });
    tracker.state = 'open';
    const delivery = job({ status: 'blocked', detail: 'The test run stopped.', stop: { kind: 'unclassified', at: start } });
    const decisionCount = () => {
        const teamQueue = deliveryTeamQueue(store, []);
        const outbox = writerOutbox(store, store.state, teamQueue);
        return outboxSummary({ ...store.state, teamQueue, outbox }).count;
    };
    await observe();
    const [original] = saveOutbox(store);
    expect(original).toMatchObject({ id: 'ticket-job:' + delivery.id, updatedAt: new Date(start).toISOString() });
    expect(decisionCount()).toBe(1);
    const review: AssignmentReview = { id: 'intake', key: delivery.key, summary: 'Intake review', url: tracker.html_url,
        queuedAt: start, startedAt: '', endedAt: '', status: 'queued', detail: '', owner: 'Morgan' };
    store.state.coordination!.listener.reviews = [review];
    clockAt(store, later);
    expect(saveOutbox(store)[0].detail).toContain('Another assignment');
    expect(decisionCount()).toBe(0);
    review.status = 'cancelled';
    for (const time of ['2026-01-02T12:03:00Z', '2026-01-02T12:04:00Z']) {
        clockAt(store, time);
        expect(actions()).toStrictEqual([original]);
        expect(decisionCount()).toBe(1);
    }
    tracker.state = 'closed';
    await observe();
    expect(decisionCount()).toBe(0);
    expect(actions()[0].updatedAt).toBe(store.clock.now().toISOString());
    clockAt(store, '2026-01-02T12:05:00Z');
    delivery.detail = 'The test could not read its input.';
    expect(actions()[0].updatedAt).toBe(store.clock.now().toISOString());
});

test('a combined delivery stop gets a new time when it returns after a repair wait', async () => {
    const { store, record, job, openPull, observe, recoverOutbox } = fixture();
    const delivery = job({ status: 'blocked', detail: 'Delivery stopped.', stop: { kind: 'unclassified', at: start } });
    await observe([openPull()]);
    const saved = structuredClone(record.reservationObservation);
    const [original] = saveOutbox(store);
    expect(original).toMatchObject({ id: 'ticket-job:' + delivery.id, status: 'open', updatedAt: new Date(start).toISOString() });

    clockAt(store, later);
    markAwaitingRepair(store.state, store.project.id, { kind: 'delivery', id: delivery.id }, delivery.stage,
        { since: later, progressAt: later });
    expect(saveOutbox(store)).toContainEqual({ ...original, status: 'resolved', updatedAt: new Date(later).toISOString() });

    const resumed = '2026-01-02T12:03:00Z';
    clockAt(store, resumed);
    unmark(store.state);
    const returned = saveOutbox(store);
    expect(returned).toContainEqual({ ...original, updatedAt: new Date(resumed).toISOString() });
    expect(record.reservationObservation).toStrictEqual(saved);
    const after = '2026-01-02T12:04:00Z';
    clockAt(store, after);
    expect(saveOutbox(store)).toStrictEqual(returned);
    expect(currentOutbox(recoverOutbox(after))).toStrictEqual(returned);
});

test.each(['queued', 'working'] as const)('a %s intake review owns the tracker even without a job', async status => {
    const { store, record, tracker, pull, observe, actions, reads } = fixture();
    Object.assign(pull, { merged: false, merged_at: null });
    tracker.state = 'open';
    await observe();
    const [decision] = saveOutbox(store);
    const saved = structuredClone(record.reservationObservation);
    expect(decision).toMatchObject({ status: 'open', nextAction: expect.stringContaining('tracker #5 and close it') });
    const review: AssignmentReview = { id: 'intake', key: 'GH-9', summary: 'Intake review', url: tracker.html_url,
        queuedAt: start, startedAt: '', endedAt: '', status, detail: '', owner: 'Morgan' };
    store.state.coordination!.listener.reviews = [review];
    expect(actions()).toStrictEqual([decision]);
    review.key = 'GH-5';
    const before = structuredClone(review);
    const wait = [{ id: 'major-reservation:3', status: 'watching', detail: expect.stringContaining('Another assignment'),
        nextAction: expect.stringContaining('after that assignment finishes') }];
    expect(actions()).toMatchObject(wait);
    expect(record.reservationObservation).toStrictEqual(saved);
    expect(reads()).toEqual(['pulls/3', 'issues/5']);
    clockAt(store, later);
    saveOutbox(store);
    review.status = 'cancelled';
    expect(actions()).toStrictEqual([decision]);
    clockAt(store, '2026-01-02T12:03:00Z');
    expect(actions()).toStrictEqual([decision]);
    review.status = status;
    await observe();
    expect(actions()).toMatchObject(wait);
    expect(review).toStrictEqual(before);
    review.status = 'cancelled';
    await observe();
    expect(actions()).toMatchObject([{ status: 'open', nextAction: expect.stringContaining('tracker #5 and close it') }]);
    expect(store.state.coordination!.jobs ?? []).toHaveLength(0);
    expect(reads()).toEqual(['pulls/3', 'issues/5', 'pulls/3', 'issues/5', 'pulls/3', 'issues/5']);
    expect(tracker.state).toBe('open');
});

test.each(['merged', 'open', 'closed', 'tracker-only'] as const)(
    'verified external retirement and a %s provider result explain the reservation without granting delivery credit', async state => {
    const { f, store, record, job, pull, openPull, tracker, observe, actions, reads } = fixture();
    const retired = job();
    retired.steps.push({ stage: 'external-delivery-readback', result: { outcome: 'passed', summary: 'External delivery verified',
        commit: retired.head, evidence: [], findings: [], receipts: [{ id: `external-delivery:${retired.id}`, action: 'external-delivery-readback',
            target: f.issueUrl, verified: true, uncertain: false, detail: 'Verified matching external delivery' }],
        previewUrl: '', worktree: '', branch: retired.branch, prId: state === 'tracker-only' ? 0 : retired.pr,
        qaRunDir: '', paidRuns: 0, blocker: '' } });
    const before = structuredClone(retired);
    if (state === 'closed' || state === 'tracker-only') {
        Object.assign(pull, { merged: false, merged_at: null, merge_commit_sha: null });
        tracker.state = 'open';
    }
    await observe(state === 'open' ? [openPull()] : []);
    expect(record.reservationObservation?.job?.retired).toBe(true);
    const outbox = actions();
    expect(outbox).toMatchObject([{ status: state === 'tracker-only' ? 'open' : 'watching',
        detail: expect.stringContaining('retired after verified external delivery') }]);
    if (state === 'tracker-only') {
        expect(record.reservationObservation).toMatchObject({ pull: 'closed', reason: 'decision' });
        expect(outbox[0].nextAction).toContain('tracker #5 and close it');
    } else if (state === 'merged') {
        expect(outbox[0].detail).toContain('verified closeout for this merge or a verified withdrawal');
    } else {
        const conflict = 'The verified external merge conflicts with GitHub’s pull request state.';
        expect(record.reservationObservation).toMatchObject({ pull: state, reason: 'evidence', detail: conflict });
        expect(outbox[0].detail).toContain(conflict);
        expect(outbox[0].detail).not.toContain('still open');
        expect(outbox[0].nextAction).not.toContain('and close it');
    }
    expect(outbox[0].detail).not.toContain('stopped its delivery');
    expect(majorTurn([record], store.state.coordination!.jobs!, 9)).toBe(false);
    expect(record.status).toBe('adopted');
    expect(retired).toStrictEqual(before);
    expect(reads()).toEqual(state === 'open' ? [] : ['pulls/3', 'issues/5']);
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
