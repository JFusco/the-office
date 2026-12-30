import { afterEach, expect, test } from 'vitest';
import { cleanupFakes, fakeGitHub, BASE, HEAD } from '../support/fake-github';
import { CARD_ADD_RETRY_MS, settleCardAdds } from '../../../../server/delivery/intake/settle-card-adds';
import { adoptDependabot } from '../../../../server/delivery/intake/dependabot/adopt';
import { intakeUnderWay } from '../../../../server/delivery/intake/intake-under-way';
import { currentGitHubSource } from '../../../../server/github/call-scope';
import { IDLE_POLL_INTERVAL_MS, POLL_INTERVAL_MS, nextPollDelay } from '../../../../server/scheduling/assignment-poll-interval';
import type { DependabotAdoption, DependabotAlertIssue, EffectIntent } from '../../../../src/shared';
afterEach(cleanupFakes);

const REPO = 'JFusco/cms-field-vocabulary', BOARD = 'PVT_saved', T0 = '2026-12-02T18:44:46.000Z';

/** The fake GitHub runner, counting card-add mutations and board item reads, and recording each read's board and source. */
function fixture() {
    const f = fakeGitHub();
    f.store.state.coordination!.enabled = true;
    let at = Date.parse('2026-12-13T12:00:00Z');
    f.store.clock = { now: () => new Date(at), monotonic: () => 0 };
    const seen = { adds: 0, reads: [] as { board: string; source: string }[], lose: false, failReads: false, onRead: () => {} };
    const execute = async (program: string, args: string[], options: any = {}) => {
        const input = typeof options.input === 'string' ? JSON.parse(options.input) : undefined;
        if (input?.query?.includes('items(first')) {
            seen.reads.push({ board: input.variables.project, source: currentGitHubSource() });
            seen.onRead();
            if (seen.failReads) throw new Error('HTTP 502');
        }
        const out = await f.execute(program, args, options);
        if (input?.query?.includes('addProjectV2ItemById')) {
            seen.adds++;
            if (seen.lose) throw new Error('Synthetic lost response: addProjectV2ItemById');
        }
        return out;
    };
    return { f, seen, execute: execute as any, advance: (ms: number) => { at += ms; } };
}

const adoption = (id: string, status: DependabotAdoption['status'], extra: Partial<DependabotAdoption> = {}): DependabotAdoption =>
    ({ id, pr: 7, url: '', title: 'Bump', issue: 5, status, detail: '', at: '2026-12-02T19:00:04Z', ...extra });
const alertRecord = (id: string, status: DependabotAlertIssue['status']): DependabotAlertIssue =>
    ({ id, alert: 9, package: 'eslint', issue: 5, status, detail: '', at: '2026-12-02T19:00:04Z' });

/** An uncertain card add saved exactly as `harnessEffect` saves one for `card:<issue>`. */
function uncertainAdd(f: ReturnType<typeof fakeGitHub>, attemptId: string, issue = 5, overrides: Partial<EffectIntent> = {}) {
    const intent: EffectIntent = {
        id: `harness:${attemptId}:card:${issue}`, work: { projectId: f.store.project.id, kind: 'delivery', id: attemptId }, attemptId,
        operation: 'github-project-add', target: `${BOARD}:issue-${issue}`, authorization: 'office-harness', payload: { issue },
        expectedState: { key: `card:${issue}` }, status: 'uncertain', createdAt: T0, dispatchedAt: T0, verifiedAt: '', receipt: null,
        error: 'Interrupted after dispatch; independent read-back required.', elapsedMs: null, ...overrides,
    };
    f.store.putEffect(intent);
    return intent.id;
}
const status = (f: ReturnType<typeof fakeGitHub>, id: string) => f.store.getEffect(id)?.status;

test('reproduces the gap: a lost add response, then a later adoption that reads the card first, leaves the add uncertain until it is read back', async () => {
    const { f, seen, execute } = fixture();
    delete f.store.project.autoAdopt;
    f.state.cards = [{ id: 'pr-card', kind: 'PullRequest', number: 121, status: 'ready' }];
    Object.assign(f.state.issue, { title: '', body: '', assignees: [] });
    f.state.prs.push({ number: 121, html_url: `https://github.com/${REPO}/pull/121`, state: 'open', draft: false, mergeable: true, user: { login: 'dependabot[bot]' },
        title: 'chore(deps-dev): bump eslint', body: 'Updates `eslint` from 10.3.0 to 10.4.0', head: { sha: HEAD, ref: 'dependabot/npm_and_yarn/eslint', repo: { full_name: REPO } },
        base: { ref: 'main', sha: BASE, repo: { full_name: REPO } }, merged_at: null, merge_commit_sha: null, updated_at: '2026-11-02T14:00:00Z' });
    f.state.prFiles[121] = ['package.json', 'pnpm-lock.yaml'];
    f.state.prCommits[121] = ['dependabot[bot]'];
    const adopt = () => adoptDependabot(f.store, execute, f.delivery.jobs, f.store.state.coordination!.pickup!);
    // The add lands but its response is lost: the Effect is uncertain and the adoption stops.
    seen.lose = true;
    await adopt();
    const record = f.store.state.coordination!.adoptions![0], id = `harness:${record.id}:card:5`;
    expect(record.status).toBe('blocked');
    expect(status(f, id)).toBe('uncertain');
    // The next adoption reads the card first and never returns to the add.
    seen.lose = false;
    await adopt();
    expect(record.status).toBe('adopted');
    expect(status(f, id)).toBe('uncertain');
    expect(intakeUnderWay(f.store, f.delivery.jobs).adoption(record)).toBe(true);
    // The read-back settles it without a second add.
    await settleCardAdds(f.store, execute);
    expect(f.store.getEffect(id)).toMatchObject({ status: 'verified', receipt: { kind: 'Issue', number: 5 } });
    expect(seen.adds).toBe(1);
    expect(intakeUnderWay(f.store, f.delivery.jobs).adoption(record)).toBe(false);
});

test('an add a finished adoption left uncertain earlier is verified by reading the board it targeted, with nothing sent', async () => {
    const { f, seen, execute } = fixture();
    const record = adoption('earlier', 'adopted', { bot: 'wiki-sync' });
    f.store.state.coordination!.adoptions = [record];
    f.store.state.coordination!.jobs = [{ key: 'GH-5', pr: 7, status: 'completed' } as any];
    f.store.state.coordination!.listener.lastCheckedAt = '2026-12-13T11:59:00Z';
    const id = uncertainAdd(f, 'earlier');
    const mutations = f.state.mutations.length;
    expect(intakeUnderWay(f.store, f.store.state.coordination!.jobs).adoption(record)).toBe(true);
    expect(nextPollDelay(f.store, 'completed')).toBe(POLL_INTERVAL_MS);
    await settleCardAdds(f.store, execute);
    expect(f.store.getEffect(id)).toMatchObject({ status: 'verified', receipt: { id: 'issue-card', kind: 'Issue', number: 5 }, error: '' });
    expect(seen.reads).toEqual([{ board: BOARD, source: 'bot-adoption' }]);
    expect(seen.adds).toBe(0);
    expect(f.state.mutations).toHaveLength(mutations);
    expect(f.store.state.events.some(event => event.kind === 'effect-reconciled')).toBe(true);
    expect(intakeUnderWay(f.store, f.store.state.coordination!.jobs).adoption(record)).toBe(false);
    expect(nextPollDelay(f.store, 'completed')).toBe(IDLE_POLL_INTERVAL_MS);
    // Settled: later sweeps read nothing.
    await settleCardAdds(f.store, execute);
    expect(seen.reads).toHaveLength(1);
});

test('a card that cannot be read leaves the add uncertain and unsent; it is read again only after the interval', async () => {
    const { f, seen, execute, advance } = fixture();
    f.store.state.coordination!.adoptions = [adoption('earlier', 'adopted')];
    f.state.cards = [];
    const id = uncertainAdd(f, 'earlier');
    await settleCardAdds(f.store, execute);
    expect(status(f, id)).toBe('uncertain');
    advance(CARD_ADD_RETRY_MS - 1000);
    await settleCardAdds(f.store, execute);
    expect(seen.reads).toHaveLength(1);
    f.state.cards = [{ id: 'issue-card', kind: 'Issue', number: 5, status: 'ready' }];
    advance(1000);
    await settleCardAdds(f.store, execute);
    expect(seen.reads).toHaveLength(2);
    expect(status(f, id)).toBe('verified');
    expect(seen.adds).toBe(0);
    expect(f.state.mutations).toEqual([]);
});

test('a failed read, two matching cards or an intent changed during the read leave the add uncertain', async () => {
    const { f, seen, execute, advance } = fixture();
    f.store.state.coordination!.adoptions = [adoption('earlier', 'adopted')];
    const id = uncertainAdd(f, 'earlier');
    seen.failReads = true;
    await expect(settleCardAdds(f.store, execute)).resolves.toBeUndefined();
    expect(status(f, id)).toBe('uncertain');
    seen.failReads = false;
    f.state.cards.push({ id: 'second-card', kind: 'Issue', number: 5, status: 'backlog' });
    advance(CARD_ADD_RETRY_MS);
    await settleCardAdds(f.store, execute);
    expect(status(f, id)).toBe('uncertain');
    f.state.cards.pop();
    seen.onRead = () => { f.store.updateEffect(id, 'uncertain', intent => { intent.error = 'Changed by another reader.'; }); };
    advance(CARD_ADD_RETRY_MS);
    await settleCardAdds(f.store, execute);
    expect(f.store.getEffect(id)).toMatchObject({ status: 'uncertain', error: 'Changed by another reader.' });
    expect(seen.reads).toHaveLength(3);
    expect(seen.adds).toBe(0);
});

test('an alert issue card add is settled the same way, under the alerts source, and a retry intent is its active one', async () => {
    const { f, seen, execute } = fixture();
    f.store.state.coordination!.alertIssues = [alertRecord('dependabot-alert-9', 'tracked')];
    // A first intent rejected in preflight, never dispatched: the retry is the active one.
    uncertainAdd(f, 'dependabot-alert-9', 5, { status: 'rejected', dispatchedAt: '', error: 'Office paused before dispatch' });
    const id = uncertainAdd(f, 'dependabot-alert-9', 5, { id: 'harness:dependabot-alert-9:card:5:retry-1' });
    await settleCardAdds(f.store, execute);
    expect(status(f, id)).toBe('verified');
    expect(seen.reads).toEqual([{ board: BOARD, source: 'alerts' }]);
});

test('only finished intake records with an exact card-add intent are read; everything else is left as it is', async () => {
    const { f, seen, execute } = fixture();
    const c = f.store.state.coordination!;
    c.adoptions = [adoption('blocked', 'blocked'), adoption('adopting', 'adopting'), adoption('done', 'adopted')];
    c.alertIssues = [alertRecord('tracking', 'tracking'), alertRecord('alert-blocked', 'blocked')];
    const ids = [
        uncertainAdd(f, 'blocked'), uncertainAdd(f, 'adopting'), uncertainAdd(f, 'tracking'), uncertainAdd(f, 'alert-blocked'),
        // A maintenance run's pickup card shares the id shape but no intake record owns it.
        uncertainAdd(f, 'maintenance-run'),
        uncertainAdd(f, 'done', 5, { status: 'dispatching' }),
        uncertainAdd(f, 'done', 6, { payload: { issue: 5 } }),
        uncertainAdd(f, 'done', 7, { expectedState: { key: 'card:8' } }),
        uncertainAdd(f, 'done', 8, { operation: 'github-project-status' }),
        uncertainAdd(f, 'done', 9, { target: `${BOARD}:issue-10` }),
        uncertainAdd(f, 'done', 10, { dispatchedAt: '' }),
        uncertainAdd(f, 'done', 11, { writer: { repository: 'someone/else' } as any }),
    ];
    const before = ids.map(id => f.store.getEffect(id));
    await settleCardAdds(f.store, execute);
    expect(seen.reads).toEqual([]);
    expect(ids.map(id => f.store.getEffect(id))).toEqual(before);
});

test('a settled card add leaves its record under way while another of its Effects is still uncertain', async () => {
    const { f, execute } = fixture();
    const record = adoption('earlier', 'adopted');
    f.store.state.coordination!.adoptions = [record];
    const id = uncertainAdd(f, 'earlier');
    uncertainAdd(f, 'earlier', 5, { id: 'harness:earlier:link:7', operation: 'github-pr-body', target: 'pr', payload: {}, expectedState: { key: 'link:7' } });
    await settleCardAdds(f.store, execute);
    expect(status(f, id)).toBe('verified');
    expect(intakeUnderWay(f.store, []).adoption(record)).toBe(true);
});

test('a newly eligible add is read at once, while one that missed waits its interval', async () => {
    const { f, seen, execute, advance } = fixture();
    f.store.state.coordination!.adoptions = [adoption('first', 'adopted'), adoption('second', 'adopted', { pr: 8, issue: 6 })];
    f.state.cards = [];
    const first = uncertainAdd(f, 'first');
    await settleCardAdds(f.store, execute);
    f.state.cards = [{ id: 'issue-card', kind: 'Issue', number: 5, status: 'ready' }, { id: 'card-6', kind: 'Issue', number: 6, status: 'ready' }];
    const second = uncertainAdd(f, 'second', 6);
    advance(60_000);
    await settleCardAdds(f.store, execute);
    expect([status(f, first), status(f, second)]).toEqual(['uncertain', 'verified']);
    expect(seen.reads).toHaveLength(2);
});

test('adds read in the same sweep retry 15 minutes after their own reads', async () => {
    const { f, seen, execute, advance } = fixture();
    const secondBoard = 'PVT_second', readDuration = 30_000;
    f.store.state.coordination!.adoptions = [adoption('first', 'adopted'), adoption('second', 'adopted', { pr: 8, issue: 6 })];
    f.state.cards = [];
    uncertainAdd(f, 'first');
    uncertainAdd(f, 'second', 6, { target: `${secondBoard}:issue-6` });
    seen.onRead = () => { if (seen.reads.length === 1) advance(readDuration); };

    await settleCardAdds(f.store, execute);
    expect(seen.reads.map(read => read.board)).toEqual(expect.arrayContaining([BOARD, secondBoard]));
    expect(seen.reads).toHaveLength(2);
    const [firstRead, secondRead] = seen.reads;

    advance(CARD_ADD_RETRY_MS - readDuration);
    await settleCardAdds(f.store, execute);
    expect(seen.reads.slice(2)).toEqual([firstRead]);

    advance(readDuration);
    await settleCardAdds(f.store, execute);
    expect(seen.reads.slice(3)).toEqual([secondRead]);
    expect(seen.adds).toBe(0);
    expect(f.state.mutations).toEqual([]);
});

test('a malformed card add is skipped without stopping the sweep', async () => {
    const { f, seen, execute } = fixture();
    f.store.state.coordination!.adoptions = [adoption('broken', 'adopted', { pr: 8, issue: 6 }), adoption('earlier', 'adopted')];
    uncertainAdd(f, 'broken', 6, { target: null as unknown as string });
    const id = uncertainAdd(f, 'earlier');
    await expect(settleCardAdds(f.store, execute)).resolves.toBeUndefined();
    expect(status(f, id)).toBe('verified');
    expect(seen.reads).toHaveLength(1);
});

test.each([
    { status: 'blocked' as const, admitted: true, count: 1, verified: true },
    { status: 'refused' as const, admitted: true, count: 1, verified: true },
    { status: 'blocked' as const, admitted: true, count: 0, verified: false },
    { status: 'refused' as const, admitted: true, count: 2, verified: false },
    { status: 'blocked' as const, admitted: false, count: 1, verified: false },
])('card read-back for a $status major with admission $admitted and $count matching cards', async ({ status: saved, admitted, count, verified }) => {
    const { f, execute, seen } = fixture();
    f.store.state.coordination!.adoptions = [adoption('major', saved, {
        bot: 'pin-courier', majorBranch: 'renovate/office-major-upgrade', ...(admitted && { majorAdmission: { order: 1 } }),
    })];
    f.state.cards = Array.from({ length: count }, (_, index) => ({ id: 'card-' + index, kind: 'Issue', number: 5, status: 'review' }));
    const id = uncertainAdd(f, 'major');
    await settleCardAdds(f.store, execute);
    expect(status(f, id)).toBe(verified ? 'verified' : 'uncertain');
    expect(seen.reads).toHaveLength(admitted ? 1 : 0);
    expect(seen.adds).toBe(0);
});
