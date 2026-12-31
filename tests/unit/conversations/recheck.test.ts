import { mkdtempSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { Conversations } from '../../../server/conversations/conversations';
import { actionableCount } from '../../../src/conversations/outbox-summary';
import { writerOutbox } from '../../../server/conversations/writer-outbox';
import { githubFollowupPrompt } from '../../../server/github/github-context';
import { GitHubMonitor } from '../../../server/github/github';
import { deliveryTeamQueue } from '../../../server/scheduling/delivery-team-queue';
import { currentOutbox } from '../../../server/conversations/current-outbox';
import { projectOutbox } from '../../../server/conversations/outbox';
import { trackerClosureDetail } from '../../../server/delivery/intake/dependency-bots/major-reservation';
import { observeProjects } from '../../../server/incidents/observe-projects';
import { outboxItems } from '../../../server/incidents/sources/outbox-items';
import { projectById } from '../../../server/office/projects';
import { coordination, type Coordinator } from '../../../server/scheduling/coordination';
import { Engine } from '../../../server/scheduling/engine';
import { enqueueRequest, executeRequest } from '../../../server/scheduling/requests';
import { Store } from '../../../server/store/store';
import { withAssignment } from '../../../server/workers/assignment-context';
import { conversationRecheck, githubCheckActivity } from '../../../src/conversations/recheck';
import { providerWall } from '../../../src/scene/provider-wall';
import { resumablePilots } from '../../../server/conversations/recheck';
import type { DependabotAdoption, Ticket } from '../../../src/shared';
import { MARKED_AT, markAwaitingRepair } from '../incidents/repair/mark-fixture';
import { supersessionFixture } from './slack/fixture';

const cleanup: (() => void)[] = [];
afterEach(() => { for (const close of cleanup.splice(0)) close(); });
const reply = { handoffProject: '', pickupChange: null, reply: 'Here is the status.', notifyRoles: [], question: '',
    goalChanges: [], slackRequests: [], notes: [], receipts: [] };
const request = (actionId: string, ticket = '') => ({ id: crypto.randomUUID(), role: 'pm' as const, ticket, actionId, body: 'What happened?', recheck: true });

function fixture(project = 'brain') {
    const root = mkdtempSync(resolve(tmpdir(), 'office-recheck-'));
    const store = new Store(':memory:', projectById(project), root);
    cleanup.push(() => { store.close(); rmSync(root, { recursive: true, force: true }); });
    const engine = new Engine(store), chat = new Conversations(store, engine, root);
    const followup = vi.spyOn(engine.agents, 'followup').mockResolvedValue(reply);
    const state = store.state;
    state.coordination = coordination();
    if (project === 'brain') {
        state.github = { status: 'blocked', observedAt: '2026-10-05T10:00:00Z', error: 'Inventory failed', issues: [], prs: [], runs: [] };
        state.tickets = [{ key: 'GH-12', stage: 'mailbox', status: 'open', results: {} } as Ticket];
        state.coordination.jobs = [{ id: 'stopped', key: 'GH-12', status: 'blocked', stage: 'implement', detail: 'Missing access',
            requestedAt: '', steps: [], head: '', pr: 0, prUrl: '', branch: '', worktree: '' }];
        state.coordination.time = { enabled: true, activatedAt: '', githubField: true, entries: [
            { id: 'hours', key: 'GH-12', status: 'uncertain', detail: 'Hours differ', seconds: 60, sourceIds: [], date: '', url: '' },
        ] };
    } else {
        state.tickets = [{ key: 'CEC-12', stage: 'qa', runId: 'pilot', activity: 'blocked', pilot: true, blocker: 'QA stopped', results: {} } as Ticket];
        Object.assign(state.intake, { status: 'blocked', error: 'Mailbox failed' });
    }
    state.outbox = currentOutbox(store);
    return { store, state, engine, chat, followup };
}

function majorAdoption(store: Store, status: 'adopted' | 'blocked', issue = 42): DependabotAdoption {
    const { id: project, repository, target } = store.project;
    const branch = 'renovate/office-major-synthetic', pr = 41;
    return { id: 'major', bot: 'pin-courier', majorBranch: branch, pr, issue, at: MARKED_AT, status, title: '',
        detail: 'The tracker linkage could not be verified.', url: `https://github.com/${repository}/pull/${pr}`,
        ...(status === 'adopted' && { reservationObservation: {
            at: MARKED_AT, project, repository, target, adoption: 'major', branch, pr, issue, pull: 'closed', tracker: 'open',
            reason: 'decision', detail: trackerClosureDetail, next: `Project owner, check tracker #${issue} and close it if appropriate.`,
        } }) };
}

test.each(['major', 'ordinary'])('a %s adoption stop stays separate during a repair or a matching prerequisite wait', kind => {
    const { store, state, chat } = fixture();
    const record = majorAdoption(store, 'blocked', 12);
    const job = state.coordination!.jobs![0];
    Object.assign(job, { pr: record.pr, prUrl: record.url, branch: record.majorBranch, existingPR: true,
        stop: { kind: 'unclassified', at: MARKED_AT } });
    if (kind === 'ordinary') delete record.majorBranch;
    state.coordination!.adoptions = [record];
    store.clock = { ...store.clock, now: () => new Date(MARKED_AT) };
    markAwaitingRepair(state, store.project.id, { kind: 'delivery', id: job.id }, job.stage);
    expect(projectOutbox(state).some(item => item.id === 'ticket-job:stopped' && item.status === 'open')).toBe(true);
    let scheduled: Parameters<typeof deliveryTeamQueue>[1] = [];
    const outbox = () => writerOutbox(store, state, deliveryTeamQueue(store, scheduled));
    chat.engine.agents.readWriterOutbox = outbox;
    const served = outbox().find(item => item.id === 'dependabot:41')!;
    expect(outbox().filter(item => item.status === 'open' && item.url === record.url)).toEqual([served]);
    expect(actionableCount({ ...state, outbox: outbox().filter(item => item.url === record.url) })).toBe(1);
    expect(served).toMatchObject({ ticket: 'GH-12', status: 'open' });
    const input = { ...request(served.id, served.ticket), role: served.role, recheck: false };
    const question = chat.enqueue(input);
    expect(question.actionId).toBe(served.id);
    const ledger = () => {
        const [observation] = observeProjects([{ store }], (_entry, lane) => lane === 'delivery' ? scheduled : [], store.clock.now()).observations;
        const adoptions = (items: ReturnType<typeof outboxItems>) => items.filter(item => item.subject.id === served.id);
        const direct = adoptions(outboxItems(observation));
        const withTray = { ...observation, readWriterOutbox: outbox };
        expect(adoptions(outboxItems(withTray))).toEqual(direct);
        return direct;
    };
    expect(ledger()).toHaveLength(1);
    delete state.coordination!.repairWaits!['delivery/stopped'];
    const parent = { ...job, id: 'parent', key: 'GH-13', pr: 0, prUrl: '', existingPR: false, status: 'queued' } as const;
    state.coordination!.jobs!.push(parent);
    job.prerequisites = [{ target: { kind: 'delivery', projectId: store.project.id, id: parent.id },
        condition: 'job-completed', evidence: '', observedAt: '' }];
    const wait = { work: { kind: 'delivery', projectId: store.project.id, id: job.id }, stage: job.stage,
        eligibility: { state: 'waiting', owner: 'Morgan', reason: 'Waiting for a prerequisite', nextCheckAt: MARKED_AT } } as const;
    scheduled = [{ ...wait, stage: 'validate' }, { ...wait, work: { ...wait.work, projectId: 'another-project' } },
        { ...wait, work: { ...wait.work, id: 'other-job' } }];
    expect(ledger()).toHaveLength(0);
    scheduled = [wait];
    expect(outbox().filter(item => item.status === 'open' && item.url === record.url).map(item => item.id)).toEqual([served.id]);
    expect(ledger()).toHaveLength(1);
    scheduled = [];
    // A prior reply can survive without the projected row in the stored tray.
    state.outbox = state.outbox.filter(item => item.id !== served.id);
    expect(outbox().filter(item => item.status === 'open' && item.url === record.url)).toMatchObject([
        { id: 'ticket-job:stopped', adoptionDecision: true },
    ]);
    expect(ledger()).toHaveLength(0);
    expect(outbox().filter(item => item.id === served.id)).toMatchObject([{ ticket: served.ticket, status: 'resolved' }]);
    expect(actionableCount({ ...state, outbox: outbox().filter(item => item.url === record.url) })).toBe(1);
    expect(state.messages.filter(message => message.actionId === served.id)).toEqual([question]);
    expect(() => chat.enqueue({ ...input, id: crypto.randomUUID() })).toThrow('already resolved');
    expect(state.messages).toEqual([question]);
    if (kind === 'ordinary') {
        const independent = () => {
            expect(outbox().some(item => item.id === served.id && item.status === 'open')).toBe(true);
            expect(ledger()).toHaveLength(1);
        };
        record.issue = 19;
        independent();
        record.issue = 12;
        job.prUrl += '/different';
        independent();
        job.prUrl = record.url;
        state.coordination!.jobs!.push({ ...job, id: 'ambiguous' });
        independent();
    }
});

test('a bound QA recovery keeps its major adoption decision in the live tray and incident ledger', () => {
    const { store, state } = fixture();
    const record = majorAdoption(store, 'blocked', 12);
    const job = state.coordination!.jobs![0];
    Object.assign(job, { stage: 'validate', head: 'abc1234', pr: record.pr, prUrl: record.url,
        branch: record.majorBranch, existingPR: true, stop: { kind: 'unclassified', at: MARKED_AT } });
    state.coordination!.adoptions = [record];
    state.workLog = [{ id: 'original-qa', requestId: job.id, ticket: job.key, role: 'qa',
        stage: 'github-validate', status: 'failed' } as NonNullable<typeof state.workLog>[number]];
    const recovery = enqueueRequest(store, 'reconcile-validation', job.key, 'original-qa');
    expect(recovery.deliveryVisit).toBeDefined();
    const outbox = () => writerOutbox(store, state, deliveryTeamQueue(store, []));
    const ledger = () => {
        const [observation] = observeProjects([{ store }], () => [], store.clock.now()).observations;
        const withTray = { ...observation, readWriterOutbox: outbox };
        return outboxItems(withTray).filter(item => item.subject.id === 'dependabot:41');
    };
    expect(outbox().find(item => item.id === 'ticket-job:stopped')).toMatchObject({
        status: 'watching', delivery: { state: 'queued', request: recovery.id },
    });
    const open = () => outbox().filter(item => item.url === record.url && item.status === 'open');
    expect(open()).toMatchObject([{ id: 'dependabot:41' }]);
    expect(ledger()).toHaveLength(1);

    recovery.status = 'blocked';
    expect(open()).toMatchObject([{ id: 'ticket-job:stopped', adoptionDecision: true }]);
    expect(actionableCount({ ...state, outbox: open() })).toBe(1);
    expect(ledger()).toEqual([]);
});

test('a queued major upgrade keeps its earlier question when the scheduler requests one decision', () => {
    const { store, state, chat } = fixture();
    const record = majorAdoption(store, 'blocked', 12), job = state.coordination!.jobs![0];
    Object.assign(job, { pr: record.pr, prUrl: record.url, branch: record.majorBranch, existingPR: true, status: 'queued' });
    state.coordination!.adoptions = [record];
    let scheduled: Parameters<typeof deliveryTeamQueue>[1] = [];
    const outbox = () => writerOutbox(store, state, deliveryTeamQueue(store, scheduled));
    chat.engine.agents.readWriterOutbox = outbox;
    const id = 'dependabot:41', input = { ...request(id, job.key), recheck: false };
    expect(outbox().find(item => item.id === id)?.status).toBe('open');
    const question = chat.enqueue(input);
    scheduled = [{ work: { kind: 'delivery', projectId: store.project.id, id: job.id }, stage: job.stage,
        eligibility: { state: 'blocked', owner: 'You', cause: 'needs-decision', reason: 'Choose a release.', nextCheckAt: null } }];
    expect(outbox().filter(item => item.id === id)).toMatchObject([{ status: 'resolved', ticket: job.key }]);
    expect(outbox().filter(item => item.url === record.url && item.status === 'open'))
        .toMatchObject([{ id: 'ticket-job:stopped', adoptionDecision: true }]);
    expect(() => chat.enqueue({ ...input, id: crypto.randomUUID() })).toThrow('already resolved');
    expect(state.messages).toEqual([question]);
});

test.each(['adopted', 'blocked', 'coalesced'] as const)('a %s major can be answered before its tracker exists locally', status => {
    const { store, state, chat } = fixture();
    const record = majorAdoption(store, status === 'adopted' ? 'adopted' : 'blocked');
    state.coordination!.adoptions = [record];
    if (status === 'coalesced') Object.assign(state.coordination!.jobs![0], {
        key: 'GH-42', pr: record.pr, prUrl: record.url, branch: record.majorBranch, existingPR: true,
    });
    const id = status === 'adopted' ? 'major-reservation:41' : status === 'blocked' ? 'dependabot:41' : 'ticket-job:stopped';
    const outbox = () => writerOutbox(store, state, deliveryTeamQueue(store, []));
    chat.engine.agents.readWriterOutbox = outbox;
    const action = () => outbox().find(item => item.id === id)!;
    const served = action();
    expect(served).toMatchObject({ ticket: '', status: 'open', detail: expect.stringContaining('Tracker #42'),
        role: 'pm', url: record.url });
    if (status !== 'adopted') expect(served.detail).toContain(record.detail);
    if (status === 'coalesced') expect(served.detail).toContain('Missing access');
    expect(() => chat.enqueue({ ...request(id, 'GH-12'), recheck: false })).toThrow('Outbox item does not match');
    expect(() => chat.enqueue(request(id))).toThrow('No check is available');
    const answer = (ticket: string) => chat.enqueue({ ...request(id, ticket), role: served.role,
        recheck: false, deliveryVisit: action().delivery?.visit });
    const cli = (messageId: string = crypto.randomUUID(), shown = outbox()) => {
        const snapshot = { outbox: shown, messages: state.messages };
        const preload = 'data:text/javascript,' + encodeURIComponent(`
            globalThis.fetch = async (_url, init) => init ? Response.json(JSON.parse(init.body)) : Response.json(${JSON.stringify(snapshot)});
        `);
        const result = spawnSync(process.execPath, ['--import', 'tsx', '--import', preload, 'server/cli.ts', 'reply', id,
            '--project', store.project.id, '--id', messageId], { encoding: 'utf8', input: 'What happened?', timeout: 20000 });
        expect(result.status, result.stderr).toBe(0);
        return JSON.parse(result.stdout);
    };
    const original = status === 'coalesced' ? answer('') : chat.enqueue(cli());
    expect(original).toMatchObject({ actionId: id, ticket: '' });
    expect(original.deliveryVisit).toBe(served.delivery?.visit);
    state.tickets.push({ ...state.tickets[0], key: 'GH-42' });
    expect(action().ticket).toBe('GH-42');
    expect(() => answer('')).toThrow('Outbox item does not match');
    if (status !== 'coalesced') {
        const retry = cli(original.id);
        expect(retry.ticket).toBe('');
        expect(chat.enqueue(retry)).toBe(original);
        const removed = cli(original.id, []);
        expect(removed).toMatchObject({ ticket: '', actionId: id, role: original.to });
        expect(removed).not.toHaveProperty('deliveryVisit');
        expect(chat.enqueue(removed)).toBe(original);
        expect(state.messages).toEqual([original]);
    }
    const tracked = status === 'coalesced' ? answer('GH-42') : chat.enqueue(cli());
    expect(tracked).toMatchObject({ actionId: id, ticket: 'GH-42' });
    expect(tracked.deliveryVisit).toBe(served.delivery?.visit);
    if (status === 'coalesced') {
        expect(served.delivery?.visit).toBeTruthy();
        const context = () => githubFollowupPrompt(store, 'pm', original, '', outbox);
        expect(context()).toContain(record.detail);
        expect(context()).not.toContain('This question concerns an earlier delivery stop.');
        state.coordination!.jobs![0].stop = { kind: 'unclassified', at: MARKED_AT };
        expect(context()).toContain('This question concerns an earlier delivery stop.');
    }
});

test('a delivery claim or an unbound legacy merge invalidates a saved reservation reply', () => {
    const { store, state, chat } = fixture();
    const record = majorAdoption(store, 'adopted', 12);
    const observation = record.reservationObservation!;
    const job = state.coordination!.jobs![0];
    Object.assign(job, { status: 'cancelled', pr: record.pr, prUrl: record.url, branch: record.majorBranch, existingPR: true });
    observation.job = { id: job.id, head: job.head, status: job.status, retired: false };
    state.coordination!.adoptions = [record];
    state.outbox = currentOutbox(store);
    const id = 'major-reservation:41', action = () => currentOutbox(store).find(item => item.id === id);
    const answer = () => chat.enqueue({ ...request(id, job.key), recheck: false });
    const claim = (id: string) => store.claimWork({ projectId: store.project.id, kind: 'delivery', id }, 'Sam', job.stage)!;
    const unrelated = claim('unrelated');
    expect(action()?.status).toBe('open');
    const matching = claim(job.id);
    expect(action()).toMatchObject({ status: 'watching', detail: expect.stringContaining('Another assignment') });
    expect(answer).toThrow('Refresh the outbox');
    store.finishClaim(matching.id, 'stopping');
    expect(answer).toThrow('Refresh the outbox');
    store.finishClaim(matching.id, 'completed');
    store.finishClaim(unrelated.id, 'completed');
    expect(action()?.status).toBe('open');
    observation.pull = 'merged';
    delete observation.target;
    expect(action()?.status).toBe('watching');
    expect(answer).toThrow('Refresh the outbox');
});

test.each(['ticket-job:stopped', 'time:hours', ''])('an old tab cannot request a check for "%s", but a queued old question remains readable', async action => {
    const { state, chat, followup } = fixture();
    const input = request(action, 'GH-12');
    const retired = action === 'time:hours';
    if (retired) {
        expect(state.outbox.some(item => item.id === action)).toBe(false);
        expect(() => chat.enqueue({ ...input, recheck: false })).toThrow('Outbox item does not match');
    } else if (action) expect(state.outbox.some(item => item.id === action && item.status === 'open')).toBe(true);
    expect(() => chat.enqueue(input)).toThrow('No check is available');
    expect(state.messages).toHaveLength(0);
    // Simulate an already saved question from the previous release. Retired items reject new replies.
    const legacy = chat.enqueue({ ...input, actionId: retired ? '' : action, recheck: false });
    legacy.actionId = action;
    legacy.recheck = true;
    expect(chat.enqueue(input)).toBe(legacy);
    expect(() => chat.enqueue({ ...input, recheck: false })).toThrow('different request');
    await chat.pump();
    expect(followup).toHaveBeenCalledOnce();
    expect(legacy).toMatchObject({ status: 'answered', recheck: true, recheckNote: expect.stringContaining('No check was queued') });
    expect(state.coordination?.requests ?? []).toEqual([]);
    expect(state.deliveryQueue ?? []).toEqual([]);
    expect(state.pendingMail).toBeUndefined();
});

test('a claimed GitHub inventory check admits one observation with the final answer, never a second message or request', async () => {
    const { state, store, chat, engine, followup } = fixture();
    const foreign = enqueueRequest(store, 'refresh');
    foreign.providerRefresh!.repository = 'other/repository';
    state.outbox = currentOutbox(store);
    const input = request('github');
    const data = { ...input, recheckRevision: conversationRecheck(state, input)!.revision };
    expect(() => chat.enqueue({ ...data, role: 'qa' })).toThrow('No check');
    const item = state.outbox.find(row => row.id === 'github')!;
    const before = item.updatedAt;
    item.updatedAt = 'changed';
    expect(() => chat.enqueue(data)).toThrow('No check');
    item.updatedAt = before;
    const message = chat.enqueue(data);
    expect(chat.enqueue(data)).toBe(message);
    expect(() => chat.enqueue({ ...data, id: crypto.randomUUID() })).toThrow('No check');
    for (const change of [{ role: 'it' }, { body: 'Other' }, { actionId: 'intake' }, { recheckRevision: 'different' }, { recheck: false }])
        expect(() => chat.enqueue({ ...data, ...change })).toThrow('different request');
    const claim = store.claimWork({ projectId: store.project.id, kind: 'conversation', id: message.id }, 'test', 'conversation:pm')!;
    const commits: boolean[] = [];
    store.listeners.add(event => { if (event.kind === 'message-answered') commits.push(state.coordination?.requests?.length === 2); });
    await withAssignment(claim, 'delivery', () => chat.pump(message.id));
    store.finishClaim(claim.id, 'completed');
    expect(commits).toEqual([true]);
    const current = state.coordination!.requests![1];
    expect(current).toMatchObject({ action: 'refresh', lane: 'operations', key: '',
        providerRefresh: { project: store.project.id, provider: 'github', repository: store.project.repository } });
    expect(enqueueRequest(store, 'refresh')).toBe(current);
    const read = vi.spyOn(engine, 'observe').mockResolvedValue(undefined);
    await executeRequest(store, engine, {} as Coordinator, current);
    expect(read).toHaveBeenCalledOnce();
    state.github!.status = 'idle';
    expect(chat.enqueue(data)).toBe(message);
    await chat.pump();
    expect(followup).toHaveBeenCalledOnce();
    expect(state.coordination?.requests).toEqual([foreign, current]);
    expect(foreign).toMatchObject({ status: 'queued', providerRefresh: { repository: 'other/repository' } });
});

test('a queued refresh keeps its Azure repository binding through execution', async () => {
    const { state, store, engine } = fixture('cec');
    state.tickets = [];
    Object.assign(state.intake, { status: 'idle', error: '' });
    const previous = enqueueRequest(store, 'refresh');
    const original = store.project;
    store.project = state.project = { ...original, repository: 'example/replacement' };
    const observe = vi.spyOn(engine, 'observe').mockImplementation(async attempt => {
        if (attempt) attempt.read = 'failed';
        Object.assign(state.azure, { status: 'blocked', error: 'Azure timed out', failedRefreshId: attempt?.requestId,
            readOrigin: { project: store.project.id, repository: store.project.repository } });
        return undefined;
    });
    await executeRequest(store, engine, {} as Coordinator, previous);
    expect(observe).not.toHaveBeenCalled();
    expect(previous).toMatchObject({ status: 'completed', observation: { outcome: 'unknown' }, providerRefresh: { repository: original.repository } });
    expect(state.azure.failedRefreshId).toBeUndefined();
    const current = enqueueRequest(store, 'refresh');
    const claim = store.claimWork({ projectId: store.project.id, kind: 'reconciliation', id: current.id }, 'test', 'refresh')!;
    await withAssignment(claim, 'operations', () => executeRequest(store, engine, {} as Coordinator, current));
    expect(observe).toHaveBeenCalledOnce();
    expect(currentOutbox(store).filter(row => row.id === 'azure')).toMatchObject([{ title: 'Azure timed out',
        observation: { repository: store.project.repository, state: 'failed' } }]);
    const legacy = enqueueRequest(store, 'refresh');
    delete legacy.providerRefresh;
    await executeRequest(store, engine, {} as Coordinator, legacy);
    expect(observe).toHaveBeenCalledTimes(2);
});

test('a second identical direct mailbox timeout replaces the offered check even at the same clock time', async () => {
    const { state, store, engine, chat, followup } = fixture();
    vi.useFakeTimers({ toFake: ['Date'] });
    try {
        vi.setSystemTime(new Date('2026-10-05T10:00:00Z'));
        const fresh = enqueueRequest(store, 'refresh');
        Object.assign(fresh, { status: 'completed', observation: { request: fresh.id, claim: 'fixture', outcome: 'fresh',
            observedAt: state.github!.observedAt, prior: null } });
        Object.assign(state.github!, { status: 'idle', error: '' });
        state.outbox = [];
        engine.github = new GitHubMonitor(store, async () => { throw new Error('Request timed out'); });
        const input = request('github');
        const read = (offset = 0) => ({ ...state, messages: state.messages.filter(message => message.id !== input.id),
            outbox: projectOutbox(state, new Date(Date.now() + offset)) });
        const offered: string[] = [];
        const emit = store.emit.bind(store);
        vi.spyOn(store, 'emit').mockImplementation((kind, ...args) => {
            if (kind === 'github-blocked' && !offered.includes(conversationRecheck(read(), input)?.revision ?? '')) {
                const revision = conversationRecheck(read(), input)!.revision;
                expect(conversationRecheck(read(1000), input)?.revision).toBe(revision);
                offered.push(revision);
            }
            return emit(kind, ...args);
        });
        await engine.checkMail();
        expect(state.outbox.find(row => row.id === 'github')?.observation).toMatchObject({
            state: 'failed', observedAt: '2026-10-05T10:00:00Z',
        });
        expect(conversationRecheck(read(), input)?.revision).toBe(offered[0]);
        const message = chat.enqueue({ ...input, recheckRevision: offered[0] });
        followup.mockImplementation(async () => {
            await engine.checkMail();
            return reply;
        });
        // The emit spy checks both independent reads before the new revision is saved.
        await chat.pump();
        expect(offered).toHaveLength(2);
        expect(offered[1]).not.toBe(offered[0]);
        expect(conversationRecheck(read(2000), input)?.revision).toBe(offered[1]);
        expect(message).toMatchObject({ status: 'answered', recheckNote: expect.stringContaining('No check was queued') });
        expect(() => chat.enqueue({ ...request('github'), recheckRevision: offered[0] })).toThrow('No check');
        expect(state.coordination?.requests).toEqual([fresh]);
    } finally {
        vi.useRealTimers();
    }
});

test.each(['pause', 'newer observation', 'another request', 'lost claim'] as const)('a %s while answering cannot dispatch a stale check', async change => {
    const { store, state, chat, followup } = fixture();
    const message = chat.enqueue(request('github'));
    const claim = store.claimWork({ projectId: store.project.id, kind: 'conversation', id: message.id }, 'test', 'conversation:pm')!;
    followup.mockImplementation(async () => {
        if (change === 'pause') state.paused = true;
        if (change === 'newer observation') state.github!.observedAt = '2026-10-05T11:00:00Z';
        if (change === 'another request') enqueueRequest(store, 'refresh');
        if (change === 'lost claim') store.finishClaim(claim.id, 'interrupted');
        return reply;
    });
    await withAssignment(claim, 'delivery', () => chat.pump());
    expect(message).toMatchObject({ status: 'answered', recheckNote: expect.stringContaining('No check was queued') });
    state.paused = false;
    await chat.pump();
    expect(state.coordination?.requests ?? []).toHaveLength(change === 'another request' ? 1 : 0);
    expect(followup).toHaveBeenCalledOnce();
});

test('an interrupted answer can never enqueue a late refresh or replay the model', async () => {
    const { store, state, chat, followup } = fixture();
    const data = request('github'), message = chat.enqueue(data);
    message.status = 'working';
    chat.record({ ...message, id: crypto.randomUUID(), status: 'answered', from: 'pm', recheck: false, body: reply.reply });
    store.recover();
    expect(chat.enqueue(data).status).toBe('interrupted');
    await chat.pump();
    expect(followup).not.toHaveBeenCalled();
    expect(state.coordination?.requests ?? []).toEqual([]);
});

test('mailbox intake uses the mailbox queue once, with no inventory or delivery fallback', async () => {
    const { engine, state, chat } = fixture('cec');
    const mail = vi.spyOn(engine, 'checkMail').mockResolvedValue(undefined);
    chat.enqueue(request('intake'));
    await chat.pump();
    expect(state.pendingMail).toMatchObject({ scheduled: false });
    await engine.drainMail();
    expect(mail).toHaveBeenCalledOnce();
    expect(state.coordination?.requests ?? []).toEqual([]);
    expect(state.deliveryQueue ?? []).toEqual([]);
});

test('a GitHub mailbox offer and its history belong to the original repository', async () => {
    const { state, store, chat } = fixture();
    delete state.github;
    state.outbox = [];
    const original = store.project;
    const replacement = { ...original, repository: 'example/replacement' };
    const failure = { project: original.id, repository: original.repository, since: '' };
    Object.assign(state.intake, { status: 'blocked', error: 'First mailbox read timed out', lastChecked: '', githubFailure: failure });
    const topic = request('intake');
    const read = () => ({ ...state, outbox: currentOutbox(store) });
    const revision = () => conversationRecheck(read(), topic)?.revision;
    const offered = revision()!;
    expect(offered).toBeTruthy();
    expect(revision()).toBe(offered);
    state.outbox = currentOutbox(store);
    const originalItem = state.outbox.find(item => item.id === 'intake')!;
    expect(originalItem.githubMailbox).toEqual({ project: original.id, repository: original.repository });

    store.project = state.project = replacement;
    expect(projectOutbox(state).find(item => item.id === 'intake')).toBeUndefined();
    state.outbox = currentOutbox(store);
    expect(state.outbox.find(item => item.id === 'intake')).toEqual(originalItem);
    expect(revision()).toBeUndefined();
    state.intake.githubFailure = { ...failure, repository: replacement.repository };
    expect(revision()).toBeTruthy();
    expect(revision()).not.toBe(offered);
    expect(() => chat.enqueue({ ...topic, recheckRevision: offered })).toThrow('No check');

    store.project = state.project = original;
    expect(projectOutbox(state).find(item => item.id === 'intake')).toEqual(originalItem);
    state.intake.githubFailure = failure;
    expect(revision()).toBe(offered);
    const saved = chat.enqueue({ ...topic, recheckRevision: offered });
    store.project = state.project = replacement;
    state.intake.githubFailure = { ...failure, repository: replacement.repository };
    await chat.pump();
    expect(saved).toMatchObject({ status: 'answered', recheckNote: expect.stringContaining('No check was queued') });
    expect(state.pendingMail).toBeUndefined();
    expect(state.coordination?.requests ?? []).toEqual([]);
});

test('an accepted GitHub mailbox check is only queued and run for its original repository', async () => {
    const { state, store, engine, chat } = fixture();
    delete state.github;
    state.outbox = [];
    Object.assign(state.intake, { status: 'blocked', error: 'First mailbox read timed out' });
    state.outbox = currentOutbox(store);
    const topic = request('intake');
    chat.enqueue({ ...topic, recheckRevision: conversationRecheck(state, topic)!.revision });
    await chat.pump();
    const pending = state.pendingMail!;
    expect(pending.github).toEqual({ project: store.project.id, repository: store.project.repository });
    expect(githubCheckActivity(state)).toBe('queued');
    store.project = state.project = { ...store.project, repository: 'example/replacement' };
    expect(githubCheckActivity(state)).toBeUndefined();
    const poll = vi.spyOn(engine.github, 'poll').mockResolvedValue(undefined);
    await engine.drainMail();
    expect(poll).not.toHaveBeenCalled();
    expect(state.pendingMail).toBeUndefined();
    state.pendingMail = pending;
    engine.requestMail();
    expect(state.pendingMail).toMatchObject({ github: { repository: store.project.repository } });
    expect(state.pendingMail?.id).not.toBe(pending.id);
    await engine.drainMail();
    expect(poll).toHaveBeenCalledOnce();
    state.pendingMail = { requestedAt: pending.requestedAt, scheduled: false };
    expect(githubCheckActivity(state)).toBe('queued');
    await engine.drainMail();
    expect(poll).toHaveBeenCalledTimes(2);
});

test('the GitHub mailbox never uses an explicitly foreign last successful timestamp', async () => {
    const { state, store, engine } = fixture();
    const { id: project, repository } = store.project;
    const observedAt = state.github!.observedAt;
    state.github!.inventoryOrigin = { project, repository };
    state.intake.lastChecked = observedAt;
    store.project = state.project = { ...store.project, repository: 'example/replacement' };
    const current = { project, repository: store.project.repository };
    const poll = vi.spyOn(engine.github, 'poll').mockImplementationOnce(async () => {
        state.github!.failureOrigin = current;
        return undefined;
    });
    await engine.checkMail();
    expect(state.intake).toMatchObject({ lastChecked: '', githubFailure: { ...current, since: '' } });
    expect(state.github!.inventoryOrigin).toEqual({ project, repository });
    const later = '2026-10-05T10:03:00Z';
    poll.mockImplementationOnce(async () => {
        Object.assign(state.github!, { status: 'idle', error: '', observedAt: later, inventoryOrigin: current });
        return undefined;
    });
    await engine.checkMail();
    expect(state.intake).toMatchObject({ status: 'idle', lastChecked: later });
    expect(state.intake.githubFailure).toBeUndefined();
});

test.each([
    { saved: false, replacement: 'failure' },
    { saved: true, replacement: 'success' },
])('first GitHub mailbox alert survives a held check (saved: $saved, replacement: $replacement)', async ({ saved, replacement }) => {
    const { engine, state, store, chat } = fixture();
    delete state.github;
    state.outbox = [];
    state.coordination = coordination();
    state.tickets = [];
    const error = 'First mailbox read timed out.';
    Object.assign(state.intake, { status: 'blocked', error });
    if (saved) state.outbox = currentOutbox(store);
    const read = () => ({ ...state, outbox: currentOutbox(store) });
    const topic = request('intake');
    const active = () => read().outbox.filter(item => ['github', 'intake'].includes(item.id) && item.status !== 'resolved');
    const waiting = (phase: string) => {
        expect(active()).toMatchObject([{ id: 'intake', status: 'watching', detail: error, nextAction: expect.stringContaining(phase) }]);
        expect(actionableCount(read())).toBe(0);
        expect(conversationRecheck(read(), { ...topic, actionId: 'github' })).toBeUndefined();
        expect(conversationRecheck(read(), topic)).toBeUndefined();
    };
    const revision = conversationRecheck(read(), topic)!.revision;
    chat.enqueue({ ...topic, recheckRevision: revision });
    await chat.pump();
    expect(state.pendingMail).toBeDefined();
    waiting('queued');
    expect(state.outbox.find(item => item.id === 'intake')?.status).toBe('watching');
    const poll = vi.spyOn(engine.github, 'poll').mockImplementationOnce(async () => {
        waiting('in progress');
        return { until: new Date(store.clock.now().getTime() + 60_000).toISOString() };
    });
    await engine.drainMail();
    expect(poll).toHaveBeenCalledOnce();
    expect(state.github).toBeUndefined();
    waiting('quota is on hold');
    expect(state.coordination?.requests ?? []).toEqual([]);

    poll.mockImplementationOnce(async () => {
        const { id: project, repository } = store.project;
        const observedAt = store.clock.now().toISOString();
        state.github = replacement === 'failure'
            ? { status: 'blocked', error, observedAt: '', issues: [], prs: [], runs: [],
                directFailure: { project, repository, id: 'matching-mailbox-poll' } }
            : { status: 'idle', error: '', observedAt, issues: [], prs: [], runs: [],
                directObservation: { project, repository, observedAt } };
        store.emit(replacement === 'failure' ? 'github-blocked' : 'github-observed', 'Synthetic mailbox result');
        return undefined;
    });
    await engine.checkMail();
    expect(active().map(item => item.id)).toEqual(replacement === 'failure' ? ['github'] : []);
    expect(state.intake.githubFailure?.repository).toBe(replacement === 'failure' ? store.project.repository : undefined);
    expect(state.outbox.find(item => item.id === 'intake')?.status).toBe('resolved');
    expect(conversationRecheck(read(), topic)).toBeUndefined();
});

test('a held GitHub mailbox check attaches its deadline to a stale board', async () => {
    const { engine, state, store } = fixture();
    state.tickets = [];
    state.coordination = coordination();
    state.outbox = [];
    let now = new Date('2026-10-05T10:01:00Z');
    store.clock = { ...store.clock, now: () => now };
    const observedAt = state.github!.observedAt, until = '2026-10-05T10:03:00Z';
    Object.assign(state.github!, { status: 'idle', error: '', board: {
        title: 'Project board', url: '', description: '', readme: '', lanes: [], items: [], observedAt, error: 'Board timed out' } });
    vi.spyOn(engine.github, 'poll').mockResolvedValueOnce({ until });
    await engine.checkMail();
    state.outbox = currentOutbox(store);
    expect(state.outbox).toMatchObject([{ id: 'github', observation: { scope: 'board', state: 'quota', observedAt },
        nextAction: expect.stringContaining('6:03:00 AM EDT') }]);
    expect(actionableCount(state)).toBe(0);
    now = new Date(until);
    expect(currentOutbox(store)).toMatchObject([{ id: 'github', observation: { state: 'failed', observedAt } }]);
    expect(currentOutbox(store)[0].nextAction).not.toContain('quota');
});

test('a held mailbox check preserves the standing inventory failure until a verified read', async () => {
    const { engine, state, store } = fixture();
    state.tickets = [];
    state.coordination = coordination();
    state.outbox = [];
    let now = new Date('2026-10-05T10:01:00Z');
    store.clock = { ...store.clock, now: () => now };
    const error = 'GitHub request timed out';
    state.github!.error = error;
    Object.assign(state.intake, { status: 'blocked', error });
    state.outbox = currentOutbox(store);
    const prior = state.github!.observedAt, until = '2026-10-05T10:03:00Z';
    const poll = vi.spyOn(engine.github, 'poll').mockResolvedValueOnce({ until });
    const read = () => ({ ...state, outbox: currentOutbox(store) });
    const active = () => read().outbox.filter(item => item.status !== 'resolved');
    expect(conversationRecheck(read(), request('github'))?.kind).toBe('github');
    engine.requestMail();
    await engine.drainMail();
    expect(active()).toMatchObject([{ id: 'github', status: 'watching',
        observation: { state: 'quota', observedAt: prior }, nextAction: expect.stringContaining('6:03:00 AM EDT') }]);
    expect(active()[0].detail).toContain(error);
    expect(providerWall(read()).status).toBe('Waiting for quota');
    expect(actionableCount(read())).toBe(0);
    expect(conversationRecheck(read(), request('github'))).toBeUndefined();
    now = new Date(until);
    expect(active()).toMatchObject([{ id: 'github', observation: { state: 'failed', observedAt: prior } }]);
    expect(conversationRecheck(read(), request('github'))?.kind).toBe('github');
    poll.mockImplementationOnce(async () => {
        const { id: project, repository } = store.project;
        state.github = { status: 'idle', error: '', observedAt: until, issues: [], prs: [], runs: [],
            directObservation: { project, repository, observedAt: until } };
        return undefined;
    });
    await engine.checkMail();
    expect(active()).toEqual([]);
});

test.each(['intake', 'github'] as const)('a competing read that arrives during the %s answer prevents dispatch', async action => {
    const { engine, state, store, chat, followup } = fixture();
    if (action === 'intake') {
        delete state.github;
        state.outbox = [];
        Object.assign(state.intake, { status: 'blocked', error: 'First mailbox read failed' });
    }
    const message = chat.enqueue(request(action));
    followup.mockImplementation(async () => {
        if (action === 'intake') enqueueRequest(store, 'refresh');
        else engine.requestMail();
        expect(() => chat.enqueue(request(action))).toThrow('No check is available');
        return reply;
    });
    await chat.pump();
    expect(message).toMatchObject({ status: 'answered', recheckNote: expect.stringContaining('No check was queued') });
    expect(state.coordination?.requests ?? []).toHaveLength(action === 'intake' ? 1 : 0);
    expect(!!state.pendingMail).toBe(action === 'github');
});

test('a pilot resume stays with its own stage, authority, candidate, and outstanding work', async () => {
    const { chat, state, followup } = fixture('cec');
    const topic = { ...request('ticket:CEC-12:qa', 'CEC-12'), role: 'qa' as const };
    const data = { ...topic, recheckRevision: conversationRecheck(state, topic)!.revision };
    state.tickets[0].runId = 'new pilot';
    expect(() => chat.enqueue(data)).toThrow('No check');
    state.tickets[0].runId = 'pilot';
    expect(() => chat.enqueue({ ...topic, role: 'pm' })).toThrow('No check');
    const message = chat.enqueue(data);
    expect(() => chat.enqueue(request('', topic.ticket))).toThrow('No check');
    followup.mockImplementation(async () => { state.tickets[0].commit = 'next candidate'; return reply; });
    await chat.pump();
    expect(message.recheckNote).toContain('No check was queued');
    expect(state.deliveryQueue ?? []).toEqual([]);
});

test('two redacted messages with different text cannot share a submission', () => {
    const { chat } = fixture();
    const data = { ...request('github'), body: 'Check Bearer first-fixture' };
    const saved = chat.enqueue(data);
    expect(saved.body).not.toContain('first-fixture');
    expect(chat.enqueue(data)).toBe(saved);
    expect(() => chat.enqueue({ ...data, body: 'Check Bearer other-fixture' })).toThrow('different request');
});

test('fresh GitHub data cancels the extra check while the original question still gets an answer', async () => {
    const { chat, state, followup } = fixture();
    const m = chat.enqueue(request('github'));
    state.github!.observedAt = '2026-10-05T10:01:00Z';
    await chat.pump();
    expect(m.status).toBe('answered');
    expect(followup).toHaveBeenCalledOnce();
    expect(m.recheckNote).toContain('No check was queued');
    expect(state.coordination?.requests ?? []).toHaveLength(0);
});

test('a current pilot queues one resume under the claimed role and a pending decision or handoff prevents it', async () => {
    const { chat, store, state } = fixture('cec');
    const topic = { ...request('ticket:CEC-12:qa', 'CEC-12'), role: 'qa' as const };
    const ticket = state.tickets[0];
    const available = () => conversationRecheck({ ...state, pilotResumes: resumablePilots(store) }, topic);
    const revision = available()!.revision;
    expect(conversationRecheck({ ...state, pilotResumes: {} }, topic)).toBeUndefined();
    ticket.parked = { published: true } as never;
    expect(available()).toBeUndefined();
    delete ticket.parked;
    state.deliveryQueue = [{ key: topic.ticket, status: 'blocked', officeQAHandoff: { commit: ticket.commit } } as never];
    expect(available()).toBeUndefined();
    state.deliveryQueue = [];
    const m = chat.enqueue({ ...topic, recheckRevision: revision });
    const claim = store.claimWork({ projectId: store.project.id, kind: 'conversation', id: m.id }, 'check', 'conversation:qa')!;
    await withAssignment(claim, 'delivery', () => chat.pump(m.id));
    expect(m.status, m.error).toBe('answered');
    expect(state.deliveryQueue).toMatchObject([{ key: topic.ticket, action: 'resume-ticket' }]);
    expect(state.coordination?.requests ?? []).toHaveLength(0);
});

test('Slack verification only checks the original saved delivery, even if it refers to a GitHub ticket', async () => {
    const { store, delivery, root, close } = supersessionFixture();
    cleanup.push(close);
    const engine = new Engine(store), chat = new Conversations(store, engine, root);
    const verify = vi.spyOn(engine.agents, 'verifySlack').mockResolvedValue({ found: true, targetId: delivery.targetId,
        workspaceId: delivery.workspaceId, text: delivery.text, channelId: 'D123', messageTs: '1794104400.000000',
        permalink: 'https://fixture.slack.com/archives/D123/p1794104400000000' } as never);
    const followup = vi.spyOn(engine.agents, 'followup').mockRejectedValue(new Error('No discussion or send'));
    const data = request('message:notice', 'GH-350');
    const message = chat.enqueue(data);
    await chat.pump(message.id);
    expect(message.status, message.error).toBe('answered');
    expect(verify).toHaveBeenCalledExactlyOnceWith(delivery);
    expect(delivery.status).toBe('confirmed');
    expect(followup).not.toHaveBeenCalled();
    expect(store.state.coordination?.requests ?? []).toEqual([]);
});
