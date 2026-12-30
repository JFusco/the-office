import { afterEach, expect, test } from 'vitest';
import { initialSnapshot } from '../../../server/store/store';
import { coordination } from '../../../server/scheduling/coordination';
import { pruneCompletedReads, pruneStoredReads, RETAINED_PER_ACTION } from '../../../server/operations/request-retention';
import { projectOutbox } from '../../../server/conversations/outbox';
import { rememberProviderRecoverySuccess } from '../../../server/conversations/provider-refresh';
import { azureBinding } from '../../../server/office/project-bindings';
import { projectById } from '../../../server/office/projects';
import { requestMail } from '../../../server/jira-azure/mailbox';
import type { Engine } from '../../../server/scheduling/engine';
import { outboxSummary } from '../../../src/conversations/outbox-summary';
import { conversationRecheck } from '../../../src/conversations/recheck';
import { cleanupFakes, fakeGitHub } from '../delivery/support/fake-github';
import type { HarnessRequest, OfficeSnapshot, ReadOutcome } from '../../../src/shared';

afterEach(cleanupFakes);
const at = (minute: number) => '2026-11-24T14:' + minute + ':00Z';

function testProject(state: OfficeSnapshot) {
    const project = state.project!;
    const requests: HarnessRequest[] = (state.coordination ??= coordination()).requests ??= [];
    const enqueue = (minute: number) => {
        const request: HarnessRequest = { action: 'refresh', requestedAt: at(minute), lane: 'operations', key: '', head: '', id: 'refresh-' + minute,
            status: 'queued', detail: '', providerRefresh: { project: project.id, provider: project.provider, repository: project.repository } };
        requests.push(request);
        return request;
    };
    function finish(request: HarnessRequest, outcome: ReadOutcome, observedAt: string | null = null) {
        request.status = 'completed';
        request.observation = { request: request.id, outcome, claim: 'claim', prior: at(10), observedAt };
    }
    function show(minute: number) {
        state.outbox = projectOutbox(state, new Date(at(minute)));
        const actions = state.outbox.filter(a => a.id === project.provider);
        expect(actions).toHaveLength(1);
        return actions[0];
    }
    return { enqueue, finish, show };
}

test('a timeout, retry, quota and unknown history keep the saved data until a newer successful read', () => {
    const { store, state: provider } = fakeGitHub(), s = store.state;
    const { enqueue, finish, show } = testProject(s);
    const issue = { key: 'GH-5', number: 5, title: 'Saved issue', state: 'open', url: '', updatedAt: at(10) };
    s.github = { status: 'blocked', observedAt: at(10), error: 'Request timeout', issues: [issue], prs: [], runs: [] };
    Object.assign(s.intake, { status: 'blocked', error: s.github.error });
    const old = structuredClone(s.github);
    finish(enqueue(11), 'failed');
    expect(show(11)).toMatchObject({ title: 'GitHub timed out', observation: { state: 'failed', observedAt: at(10) } });
    expect(s.outbox.filter(a => a.status !== 'resolved')).toHaveLength(1);
    expect(show(11).detail).toContain('9:10:00 AM EST');
    const retry = enqueue(12);
    s.it = { projectId: s.project!.id, reports: [], services: [], checkedAt: at(12), nextCheckAt: at(14), status: 'retrying',
        followUps: [{ id: 'project-progress', owner: 'IT', detail: 'Check queued' }],
        recoveries: { 'project-progress': { status: 'retrying', attempts: 1, detail: s.github.error, requestId: retry.id, nextAt: at(14) } } };
    expect(show(12)).toMatchObject({ status: 'watching', observation: { state: 'queued' }, nextAction: 'A new check is queued. Ellis owns the follow-up.' });
    expect(outboxSummary(s).count).toBe(0);
    retry.status = 'working'; s.github.status = 'working';
    expect(show(12).observation?.state).toBe('working');
    s.github.status = 'blocked'; finish(retry, 'failed');
    s.github.error = 'HTTP 401 Bad credentials';
    expect(show(12)).toMatchObject({ status: 'watching', title: 'GitHub rejected the Office credentials',
        observation: { owner: 'IT', state: 'failed', observedAt: at(10) },
        nextAction: expect.stringContaining('Ellis owns the follow-up. Next IT check') });
    expect(outboxSummary(s).count).toBe(0);
    s.github.error = old.error;
    finish(enqueue(13), 'failed');
    expect(show(13)).toMatchObject({ status: 'watching', observation: { owner: 'IT' },
        nextAction: expect.stringContaining('The latest check failed. Ellis owns the follow-up. Next IT check') });
    expect(outboxSummary(s).count).toBe(0);
    const held = enqueue(14);
    finish(held, 'deferred');
    held.providerRefresh!.quotaUntil = at(20);
    expect(show(15)).toMatchObject({ observation: { state: 'quota' },
        nextAction: expect.stringContaining('quota is on hold until Nov 24, 2026 at 9:20:00 AM EST') });
    for (const minute of [20, 21]) {
        expect(show(minute)).toMatchObject({ status: 'watching', observation: { state: 'unknown', owner: 'IT', observedAt: at(10) } });
        expect(show(minute).nextAction).not.toMatch(/9:20|Next IT check|quota/i);
    }
    expect(s.coordination!.requests).toHaveLength(4);
    expect(s.github).toEqual(old);
    s.github.directFailure = { project: s.project!.id, repository: s.project!.repository, id: 'mailbox-failure' };
    expect(show(21).observation?.state).toBe('failed');
    expect(show(21).observation?.owner).toBeUndefined();
    delete s.github.directFailure;
    const unverified = enqueue(21);
    unverified.status = 'completed';
    Object.assign(s.github, { status: 'idle', error: '' });
    expect(show(21)).toMatchObject({ status: 'watching', observation: { state: 'unknown', observedAt: at(10) } });
    const foreign = enqueue(22);
    foreign.providerRefresh!.project = 'another-project';
    finish(foreign, 'fresh', at(23));
    s.github.observedAt = at(23);
    expect(show(23).status).not.toBe('resolved');
    const late = enqueue(24);
    finish(late, 'fresh', at(23));
    expect(show(24).status).not.toBe('resolved');
    const verified = enqueue(25);
    finish(verified, 'fresh', at(26));
    s.github.observedAt = at(26);
    expect(show(26)).toMatchObject({ status: 'resolved', observation: { state: 'fresh', observedAt: at(26) } });
    expect(show(27).updatedAt).toBe(new Date(at(26)).toISOString());
    expect(s.outbox.some(row => row.id === 'intake' && row.status !== 'resolved')).toBe(false);
    expect(provider.calls).toEqual([]);
});

test.each([
    { held: false, lastChecked: at(10) }, { held: true, lastChecked: at(10) },
    { held: false, lastChecked: '' }, { held: true, lastChecked: '' },
])('a successful inventory refresh keeps the mailbox alert closed across later checks ($held, "$lastChecked")', ({ held, lastChecked }) => {
    const { store } = fakeGitHub(), s = store.state;
    const { enqueue, finish } = testProject(s);
    delete s.github;
    Object.assign(s.intake, { status: 'blocked', error: 'Timeout', lastChecked });
    if (held) s.intake.githubFailure = { project: s.project!.id, repository: s.project!.repository, since: lastChecked, quotaUntil: at(12) };
    const active = (minute: number) => {
        s.outbox = projectOutbox(s, new Date(at(minute)));
        return s.outbox.filter(row => row.id === 'intake' && row.status !== 'resolved');
    };
    expect(active(11)).toHaveLength(1);
    const refresh = enqueue(13);
    refresh.status = 'working';
    s.github = { status: 'idle', observedAt: at(14), error: '', issues: [], prs: [], runs: [] };
    if (held) s.github.inventoryOrigin = { ...refresh.providerRefresh!, requestId: refresh.id };
    expect(active(14)).toHaveLength(1);
    finish(refresh, 'unknown');
    refresh.observation!.claim = null;
    expect(active(14)).toHaveLength(1);
    finish(refresh, 'fresh', at(14));
    const binding = refresh.providerRefresh;
    delete refresh.providerRefresh;
    expect(active(14)).toHaveLength(1);
    refresh.providerRefresh = binding;
    expect(active(14)).toEqual([]);
    expect(active(15)).toEqual([]);
    const next = enqueue(16);
    expect(active(16)).toEqual([]);
    store.clock = { ...store.clock, now: () => new Date(at(17)) };
    requestMail.call({ store } as Engine);
    expect(s.pendingMail).toBeDefined();
    expect(s.intake.githubFailure?.since).toBe(held ? lastChecked : undefined);
    expect(active(17)).toEqual([]);
    expect(outboxSummary(s).count).toBe(0);
    next.status = 'working';
    s.github.observedAt = at(18);
    s.github.inventoryOrigin = { ...next.providerRefresh!, requestId: next.id };
    expect(active(18)).toEqual([]);
    expect(s.outbox.find(row => row.id === 'intake')?.status).toBe('resolved');
    expect(outboxSummary(s).count).toBe(0);
    finish(next, 'unknown');
    next.observation!.claim = null;
    expect(active(19)).toEqual([]);
    expect(outboxSummary(s).count).toBe(0);
    finish(next, 'fresh', at(18));
    expect(active(20)).toEqual([]);
    expect(outboxSummary(s).count).toBe(0);
});

test.each(['failed', 'deferred'] as const)('an unverified first inventory stays unverified after a %s refresh', outcome => {
    const { store } = fakeGitHub(), s = store.state;
    const { enqueue, finish, show } = testProject(s);
    const error = 'Request timed out';
    const origin = { project: s.project!.id, repository: s.project!.repository };
    s.github = { status: 'blocked', observedAt: '', error, issues: [], prs: [], runs: [] };
    expect(show(11).observation?.observedAt).toBe('');

    const unknown = enqueue(12);
    Object.assign(s.github, { status: 'idle', observedAt: at(13), error: '', inventoryOrigin: { ...origin, requestId: unknown.id } });
    finish(unknown, 'unknown');
    expect(show(13).observation).toMatchObject({ state: 'unknown', observedAt: '' });

    const next = enqueue(14);
    finish(next, outcome);
    next.observation!.prior = at(13);
    if (outcome === 'failed')
        Object.assign(s.github, { status: 'blocked', error, failureOrigin: { ...origin, requestId: next.id } });
    else
        next.providerRefresh!.quotaUntil = at(17);
    const warning = show(15);
    expect(warning.observation).toMatchObject({ state: outcome === 'deferred' ? 'quota' : 'failed', observedAt: '' });
    expect(warning.detail).toContain('No successful check is recorded.');

    const fresh = enqueue(18);
    Object.assign(s.github, { status: 'idle', observedAt: at(19), error: '', inventoryOrigin: { ...origin, requestId: fresh.id } });
    finish(fresh, 'fresh', at(19));
    expect(show(19)).toMatchObject({ status: 'resolved', observation: { state: 'fresh', observedAt: at(19) } });
});

test('separate reads of a GitHub timeout preserve the offered check until a new attempt replaces it', () => {
    const { store } = fakeGitHub(), s = store.state;
    const { enqueue, finish } = testProject(s);
    s.github = { status: 'blocked', observedAt: at(10), error: 'Request timeout', issues: [], prs: [], runs: [] };
    const topic = { role: 'pm' as const, actionId: 'github', ticket: '' };
    const read = (minute: number) => ({ ...s, outbox: projectOutbox(s, new Date(at(minute))) });
    const revision = (minute: number) => conversationRecheck(read(minute), topic)?.revision;
    finish(enqueue(11), 'failed');
    const offered = revision(12);
    expect(offered).toBeTruthy();
    expect(revision(13)).toBe(offered);
    s.outbox = read(14).outbox;
    expect(revision(15)).toBe(offered);
    finish(enqueue(16), 'failed');
    expect(revision(17)).not.toBe(offered);
    expect(revision(18)).toBe(revision(17));
});

test('a standing timeout after a fresh receipt is a failure while an unbound completion remains unknown', () => {
    const { store } = fakeGitHub(), s = store.state;
    const { enqueue, finish, show } = testProject(s);
    const request = enqueue(10);
    finish(request, 'fresh', at(11));
    s.github = { status: 'blocked', observedAt: at(11), error: 'Request timeout', issues: [], prs: [], runs: [] };
    expect(show(12).observation).toMatchObject({ state: 'failed', observedAt: at(11) });
    delete request.observation;
    expect(show(13).observation).toMatchObject({ state: 'unknown', observedAt: at(11) });
});

test('the first mailbox check gives way to one GitHub check when the provider supplies the failure', () => {
    const { store } = fakeGitHub(), s = store.state;
    const topic = { role: 'pm' as const, ticket: '', actionId: 'intake' };
    Object.assign(s.intake, { status: 'blocked', error: 'Request timeout', lastChecked: at(10) });
    s.outbox = projectOutbox(s, new Date(at(11)));
    expect(conversationRecheck(s, topic)?.kind).toBe('intake');
    s.github = { status: 'blocked', observedAt: at(10), error: s.intake.error, issues: [], prs: [], runs: [] };
    s.outbox = projectOutbox(s, new Date(at(12)));
    expect(conversationRecheck(s, topic)).toBeUndefined();
    expect(s.outbox.filter(item => item.status !== 'resolved').map(item => item.id)).toEqual(['github']);
    expect(conversationRecheck(s, { ...topic, actionId: 'github' })?.kind).toBe('github');
});

test('an Azure outage does not swallow an independent Jira mailbox stop', () => {
    const s = initialSnapshot();
    s.project = projectById('cec');
    s.azure = { status: 'blocked', observedAt: at(10), error: 'Request timeout', prs: [], builds: [], deployed: [] };
    Object.assign(s.intake, { status: 'blocked', error: 'Previous mail check was interrupted.' });
    const items = projectOutbox(s, new Date(at(11)));
    expect(items.find(item => item.id === 'intake')?.status).toBe('open');
    expect(items.find(item => item.id === 'azure')?.title).toBe('Azure timed out');
});

test('an explicit multiline Azure sign-in diagnostic opens a credential decision', () => {
    const s = initialSnapshot();
    s.project = projectById('cec');
    s.azure = { status: 'blocked', observedAt: at(10), error: 'Interactive authentication is needed. Please run:\naz login',
        prs: [], builds: [], deployed: [] };
    expect(testProject(s).show(11)).toMatchObject({ title: 'Restore the Azure connection', status: 'open', observation: { needsYou: true } });
    expect(outboxSummary(s).count).toBe(1);
});

test('a current Azure build cannot verify an older retained deployment after a staging timeout', () => {
    const s = initialSnapshot(), project = s.project = projectById('cec');
    const { enqueue, finish, show } = testProject(s);
    const environment = azureBinding(project).deployment.environment;
    const deployed = { environment, image: 'registry:3', revision: 'r', url: '', observedAt: at(10) };
    s.azure = { status: 'blocked', observedAt: at(12), error: 'Running staging version not refreshed: TimeoutError: operation timed out',
        prs: [], builds: [], deployed: [deployed] };
    finish(enqueue(11), 'partial', at(12));
    const warning = show(12);
    expect(warning.title).toBe('The Azure staging check timed out');
    expect(warning.detail).toContain('9:10:00 AM EST');
    expect(warning.detail).not.toContain('9:12');
    expect(warning.nextAction).not.toMatch(/sign in|credential|Morgan|Ellis|scheduled/);
    expect(outboxSummary(s).count).toBe(0);
    s.azure.error = 'Azure inventory timed out';
    finish(enqueue(13), 'failed');
    expect(show(13)).toMatchObject({ title: 'Azure timed out', detail: expect.stringContaining(s.azure.error),
        observation: { scope: 'staging', observedAt: at(10) } });
    expect(show(13).detail).toContain('The running staging version is out of date.');
    s.azure.status = 'idle'; s.azure.error = ''; s.azure.observedAt = at(14);
    finish(enqueue(14), 'fresh', at(14));
    s.azure.deployed.push({ ...deployed, environment: 'another', observedAt: at(14) });
    expect(show(14).status).not.toBe('resolved');
    deployed.observedAt = at(15); s.azure.observedAt = at(16);
    finish(enqueue(15), 'fresh', at(16));
    expect(show(16)).toMatchObject({ status: 'resolved', observation: { observedAt: at(15) } });
});

test('only credential evidence asks for sign-in and the IT login item owns the single question', () => {
    const { store } = fakeGitHub(), s = store.state;
    const { enqueue, finish, show } = testProject(s);
    s.github = { status: 'blocked', observedAt: at(10), error: 'HTTP 403', issues: [], prs: [], runs: [] };
    expect(show(11).nextAction).not.toContain('credentials');
    expect(outboxSummary(s).count).toBe(0);
    s.github.error = 'HTTP 401 Bad credentials';
    expect(show(12).nextAction).toContain('restore its credentials');
    expect(outboxSummary(s).count).toBe(1);
    s.it = { reports: [{ followUps: [{ id: 'login:github', owner: 'You', detail: 'Sign in', ownerSteps: { why: 'Sign in', steps: [] } }] }] } as never;
    expect(show(13).status).toBe('watching');
    expect(outboxSummary(s).count).toBe(1);
    const lastITCheck = enqueue(14);
    finish(lastITCheck, 'failed');
    s.it = { projectId: s.project!.id, reports: [], services: [], checkedAt: at(14), nextCheckAt: '', status: 'needs-attention',
        followUps: [{ id: 'project-progress', owner: 'Morgan', detail: s.github.error }],
        recoveries: { 'project-progress': { status: 'needs-human', attempts: 3, detail: s.github.error, requestId: lastITCheck.id, nextAt: '' } } };
    for (const minute of [15, 16, 17]) {
        const retry = enqueue(minute);
        finish(retry, 'failed');
        s.github.failureOrigin = { ...retry.providerRefresh!, requestId: retry.id };
        expect(show(minute)).toMatchObject({ status: 'watching', observation: { owner: 'Morgan' },
            nextAction: expect.stringContaining('Morgan owns the follow-up.') });
        expect(outboxSummary(s).count).toBe(0);
    }
});

test.each(['github', 'azure'] as const)('a repeated %s timeout keeps the active IT check and its schedule', provider => {
    const { store } = fakeGitHub(), s = store.state;
    if (provider === 'azure') s.project = projectById('cec');
    const { enqueue, finish, show } = testProject(s);
    const error = 'Request timed out', nextAt = at(18);
    const assigned = enqueue(11), later = enqueue(12);
    finish(assigned, 'failed');
    finish(later, 'failed');
    if (provider === 'github') {
        s.github = { status: 'blocked', error, observedAt: at(10), issues: [], prs: [], runs: [],
            failureOrigin: { ...later.providerRefresh!, requestId: later.id } };
    } else {
        Object.assign(s.azure, { status: 'blocked', error, observedAt: at(10), failedRefreshId: later.id });
    }
    s.it = { projectId: s.project!.id, reports: [], services: [], checkedAt: at(11), nextCheckAt: nextAt, status: 'retrying',
        followUps: [{ id: 'project-progress', owner: 'IT', detail: error }],
        recoveries: { 'project-progress': { status: 'retrying', attempts: 1, detail: error, requestId: assigned.id, nextAt } } };
    expect(show(13)).toMatchObject({ status: 'watching', observation: { owner: 'IT' } });
    expect(show(13).nextAction).toContain('9:18');
    expect(outboxSummary(s).count).toBe(0);
    s[provider]!.error = 'A different failure';
    expect(show(14).observation?.owner).not.toBe('IT');
});

test.each([false, true])('an IT handoff survives refresh retention until a later success (success: %s)', successful => {
    const { store } = fakeGitHub(), s = store.state;
    const { enqueue, finish, show } = testProject(s);
    const error = 'HTTP 401 Bad credentials';
    s.github = { status: 'blocked', observedAt: at(10), error, issues: [], prs: [], runs: [] };
    const original = enqueue(11);
    finish(original, 'failed');
    s.it = { projectId: s.project!.id, reports: [], services: [], checkedAt: at(11), nextCheckAt: '', status: 'needs-attention',
        followUps: [{ id: 'project-progress', owner: 'Morgan', detail: error }],
        recoveries: { 'project-progress': { status: 'needs-human', attempts: 3, detail: error, requestId: original.id, nextAt: '' } } };
    expect(show(11).observation?.owner).toBe('Morgan');
    for (let i = 12; i <= 12 + RETAINED_PER_ACTION; ++i) {
        if (successful && i === 20) finish(enqueue(i), 'fresh', at(21));
        else finish(enqueue(i), 'failed');
    }
    const requests = s.coordination!.requests!;
    pruneCompletedReads(requests);
    expect(requests).toHaveLength(RETAINED_PER_ACTION);
    expect(requests).not.toContain(original);
    const warning = show(40);
    expect(warning.observation?.owner).toBe(successful ? undefined : 'Morgan');
    expect(warning.status).toBe(successful ? 'open' : 'watching');
    expect(outboxSummary(s).count).toBe(successful ? 1 : 0);
    if (!successful) {
        const origin = { project: s.project!.id, repository: s.project!.repository };
        s.github.failureOrigin = origin;
        const direct = show(41);
        expect(direct.observation?.owner).toBeUndefined();
        expect(direct.nextAction).not.toContain('Morgan owns the follow-up');
        s.github.failureOrigin = { ...origin, requestId: requests.at(-1)!.id };
        expect(show(42).observation?.owner).toBe('Morgan');
    }
});

test('a protected mailbox receipt cannot end a newer assignment whose request was pruned', () => {
    const { store } = fakeGitHub(), s = store.state;
    const { enqueue, finish, show } = testProject(s);
    const origin = { project: s.project!.id, repository: s.project!.repository };
    const error = 'HTTP 401 Bad credentials';
    const mailbox = enqueue(11);
    finish(mailbox, 'fresh', at(12));
    Object.assign(s.intake, { status: 'blocked', error: 'Mailbox timeout', lastChecked: at(10) });
    const original = enqueue(13);
    finish(original, 'failed');
    const recovery: NonNullable<OfficeSnapshot['it']>['recoveries'][string] = {
        status: 'needs-human', attempts: 3, detail: error, requestId: original.id, nextAt: '',
    };
    s.it = { projectId: origin.project, reports: [], services: [], checkedAt: at(13), nextCheckAt: '', status: 'needs-attention',
        followUps: [{ id: 'project-progress', owner: 'Morgan', detail: error }], recoveries: { 'project-progress': recovery } };
    s.github = { status: 'blocked', observedAt: at(12), error, issues: [], prs: [], runs: [] };
    expect(show(13).observation?.owner).toBe('Morgan');
    const project = s.project!, replacement = { ...project, repository: 'other/brain' };
    for (let i = 14; i < 13 + RETAINED_PER_ACTION; ++i) {
        const foreign = enqueue(i);
        foreign.providerRefresh!.repository = replacement.repository;
        finish(foreign, i === 20 ? 'fresh' : 'failed', i === 20 ? at(21) : null);
    }
    const lastOriginal = enqueue(13 + RETAINED_PER_ACTION);
    finish(lastOriginal, 'failed');
    const requests = s.coordination!.requests!;
    s.github.failureOrigin = { ...origin, requestId: requests.at(-1)!.id };
    store.clock = { ...store.clock, now: () => new Date(at(40)) };
    pruneStoredReads(store, requests);
    expect(requests).toContain(mailbox);
    expect(requests).not.toContain(original);
    expect(recovery.providerRefresh).toEqual({ ...origin, provider: 'github' });
    s.project = replacement;
    const lastForeign = enqueue(39);
    lastForeign.providerRefresh!.repository = replacement.repository;
    finish(lastForeign, 'failed');
    s.github.failureOrigin = { ...origin, repository: replacement.repository, requestId: lastForeign.id };
    const replacementWarning = projectOutbox(s, new Date(at(40))).find(row => row.id === 'github' && row.observation?.repository === replacement.repository);
    expect(replacementWarning?.observation).toBeDefined();
    expect(replacementWarning?.observation?.owner).toBeUndefined();
    rememberProviderRecoverySuccess(s, replacement, new Date(at(40)));
    expect(recovery.providerSuccess).toBeUndefined();
    s.project = project;
    s.github.failureOrigin = { ...origin, requestId: lastOriginal.id };
    expect(show(40).observation?.owner).toBe('Morgan');
    rememberProviderRecoverySuccess(s, s.project!, new Date(at(40)));
    expect(recovery.providerSuccess).toBeUndefined();

    const fresh = enqueue(41);
    finish(fresh, 'fresh', at(42));
    Object.assign(s.github, { status: 'idle', observedAt: at(42), error: '', inventoryOrigin: { ...origin, requestId: fresh.id } });
    rememberProviderRecoverySuccess(s, s.project!, new Date(at(42)));
    expect(recovery.providerSuccess).toMatchObject({ requestId: original.id, observedAt: at(42) });
    expect(show(42)).toMatchObject({ status: 'resolved', observation: { state: 'fresh' } });
    expect(s.outbox.find(row => row.id === 'github')?.observation?.owner).toBeUndefined();
});

test('the assigned refresh can end its own IT handoff even after its receipt is pruned', () => {
    const { store } = fakeGitHub(), s = store.state;
    const { enqueue, finish, show } = testProject(s);
    const error = 'HTTP 401 Bad credentials';
    s.github = { status: 'blocked', observedAt: at(10), error, issues: [], prs: [], runs: [] };
    const assigned = enqueue(11);
    s.it = { projectId: s.project!.id, reports: [], services: [], checkedAt: at(11), nextCheckAt: at(45), status: 'retrying',
        followUps: [{ id: 'project-progress', owner: 'IT', detail: error }],
        recoveries: { 'project-progress': { status: 'retrying', attempts: 1, detail: error, requestId: assigned.id, nextAt: at(45) } } };
    expect(show(11).observation?.owner).toBe('IT');
    finish(assigned, 'fresh', at(12));
    Object.assign(s.github, { status: 'idle', observedAt: at(12), error: '' });
    rememberProviderRecoverySuccess(s, s.project!, new Date(at(12)));
    expect(show(12).status).toBe('resolved');

    Object.assign(s.github, { status: 'blocked', error });
    for (let i = 13; i <= 13 + RETAINED_PER_ACTION; ++i) {
        finish(enqueue(i), 'failed');
        if (i === 13) expect(show(i).observation?.owner).toBeUndefined();
    }
    const requests = s.coordination!.requests!;
    pruneCompletedReads(requests);
    expect(requests).toHaveLength(RETAINED_PER_ACTION);
    expect(requests).not.toContain(assigned);
    const warning = show(40);
    expect(warning.status).toBe('open');
    expect(warning.observation?.owner).toBeUndefined();
    expect(warning.nextAction).not.toMatch(/owns the follow-up|Next IT check/);
    expect(outboxSummary(s).count).toBe(1);

    // A later, genuinely different assignment can own the new failure.
    s.it.recoveries['project-progress'].requestId = requests.at(-1)!.id;
    expect(show(41)).toMatchObject({ status: 'watching', observation: { owner: 'IT' } });
});

test.each(['replaced', 'retained', 'partial', 'failed', 'other failure'])('Azure timings when a later refresh is %s', scenario => {
    const s = initialSnapshot();
    s.project = projectById('cec');
    const { enqueue, finish, show } = testProject(s);
    const build = { id: 20, name: 'Build', status: 'completed', result: 'succeeded', commit: 'a', branch: 'main', url: '',
        stages: [], timingObservedAt: at(10), timingError: 'Timeline timed out' };
    s.azure = { status: 'idle', observedAt: at(12), error: '', prs: [], builds: [build], deployed: [] };
    finish(enqueue(11), 'partial', at(12));
    expect(show(12).observation).toMatchObject({ scope: 'timing', buildId: build.id, observedAt: at(10) });
    s.azure.builds = scenario === 'retained' ? [{ ...build, timingError: '' }] :
        scenario === 'other failure' ? [{ ...build, id: 21 }] : [];
    s.azure.observedAt = at(15);
    finish(enqueue(14), scenario === 'failed' || scenario === 'partial' ? scenario : 'fresh', at(15));
    expect(show(16).status).toBe(scenario === 'replaced' ? 'resolved' : 'watching');
});

test.each(['fresh timeline', 'complete omission'])('a second timing failure preserves the original build until %s', resolution => {
    const s = initialSnapshot();
    s.project = projectById('cec');
    const { enqueue, finish, show } = testProject(s);
    const build = { id: 20, name: 'Build', status: 'completed', result: 'succeeded', commit: 'a', branch: 'main', url: '',
        stages: [], timingObservedAt: at(10), timingError: 'Timeline timed out' };
    s.azure = { status: 'idle', observedAt: at(12), error: '', prs: [], builds: [build], deployed: [] };
    finish(enqueue(11), 'partial', at(12));
    expect(show(12).observation).toMatchObject({ buildId: 20, observedAt: at(10) });
    s.azure.builds = [{ ...build, id: 21, timingObservedAt: at(11) }];
    s.azure.observedAt = at(14);
    finish(enqueue(13), 'partial', at(14));
    expect(show(14).observation?.pendingTimings?.map(row => row.buildId)).toEqual([20, 21]);

    s.azure.builds = [{ ...build, timingError: '' }];
    s.azure.observedAt = at(16);
    finish(enqueue(15), 'fresh', at(16));
    expect(show(16)).toMatchObject({ status: 'watching', observation: { scope: 'timing', buildId: 20, observedAt: at(10),
        pendingTimings: [{ buildId: 20, observedAt: at(10) }] } });

    s.azure.builds = resolution === 'fresh timeline' ? [{ ...build, timingError: '', timingObservedAt: at(18) }] : [];
    s.azure.observedAt = at(18);
    finish(enqueue(17), 'fresh', at(18));
    expect(show(18)).toMatchObject({ status: 'resolved', observation: { state: 'fresh', observedAt: at(18) } });
});

test.each(['deferred', 'unknown'] as const)('a replacement direct failure cannot inherit the %s retry assignment', outcome => {
    const { store } = fakeGitHub(), s = store.state;
    const { enqueue, finish, show } = testProject(s);
    const retry = enqueue(11), origin = { project: s.project!.id, repository: s.project!.repository }, error = 'Read timed out';
    finish(retry, outcome);
    s.github = { status: 'blocked', observedAt: at(10), error, issues: [], prs: [], runs: [], directFailure: { ...origin, id: 'original' } };
    s.it = { projectId: origin.project, reports: [], services: [], checkedAt: at(11), nextCheckAt: at(15), status: 'retrying',
        followUps: [{ id: 'project-progress', owner: 'IT', detail: error }],
        recoveries: { 'project-progress': { status: 'retrying', attempts: 1, detail: error, requestId: retry.id, nextAt: at(15),
            providerFailure: { kind: 'direct', id: 'original' } } } };
    expect(show(12).observation?.owner).toBe('IT');
    expect(show(12).nextAction).toContain('Next IT check');
    s.github.directFailure!.id = 'replacement';
    expect(show(13).observation?.owner).toBeUndefined();
    expect(show(13).nextAction).not.toContain('Next IT check');
});

test('an assigned Azure partial read owns its staging failure until a direct check replaces it', () => {
    const s = initialSnapshot();
    const project = s.project = projectById('cec');
    const { enqueue, finish, show } = testProject(s);
    const retry = enqueue(11), error = 'Azure inventory timed out';
    finish(retry, 'partial', at(12));
    Object.assign(s.azure, { status: 'blocked', error: 'Running staging version not refreshed: timed out', failedRefreshId: retry.id });
    s.it = { projectId: project.id, reports: [], services: [], checkedAt: at(11), nextCheckAt: at(17), status: 'retrying',
        followUps: [{ id: 'project-progress', owner: 'IT', detail: error }],
        recoveries: { 'project-progress': { status: 'retrying', attempts: 1, detail: error, requestId: retry.id, nextAt: at(17) } } };
    expect(show(12).observation).toMatchObject({ owner: 'IT', scope: 'staging', state: 'failed' });
    expect(show(12).nextAction).toContain('Next IT check');
    expect(outboxSummary(s).count).toBe(0);
    s.azure.failedRefreshId = null;
    expect(show(13).observation?.owner).toBeUndefined();
    expect(show(13).nextAction).not.toContain('Next IT check');
});

test('a newer direct Azure timeout is a failure after an unknown scheduled read', () => {
    const s = initialSnapshot();
    s.project = projectById('cec');
    const { enqueue, finish, show } = testProject(s);
    finish(enqueue(11), 'unknown');
    Object.assign(s.azure, { status: 'blocked', error: 'Azure timed out', observedAt: at(10) });
    expect(show(12).observation?.state).toBe('unknown');
    s.azure.failedRefreshId = null;
    s.azure.directFailure = { id: 'direct', at: at(13) };
    expect(show(13).observation).toMatchObject({ state: 'failed', observedAt: at(10) });
    expect(show(13).observation?.owner).toBeUndefined();
    finish(enqueue(14), 'unknown');
    expect(show(15).observation?.state).toBe('unknown');
});

test('the first warning does not promote an unverified GitHub publication to a successful baseline', () => {
    const { store } = fakeGitHub(), s = store.state;
    const { enqueue, finish, show } = testProject(s);
    const unverified = enqueue(11);
    finish(unverified, 'unknown');
    unverified.observation!.claim = null;
    const origin = { project: s.project!.id, repository: s.project!.repository };
    s.github = { status: 'idle', observedAt: at(12), error: '', issues: [], prs: [], runs: [],
        inventoryOrigin: { ...origin, requestId: unverified.id } };
    expect(projectOutbox(s, new Date(at(12))).some(row => row.id === 'github')).toBe(false);
    const failed = enqueue(13);
    finish(failed, 'failed');
    failed.observation!.prior = at(12);
    Object.assign(s.github, { status: 'blocked', error: 'Read timed out', failureOrigin: { ...origin, requestId: failed.id } });
    expect(show(13).observation?.observedAt).toBe('');
    const fresh = enqueue(14);
    finish(fresh, 'fresh', at(15));
    Object.assign(s.github, { status: 'idle', error: '', observedAt: at(15), inventoryOrigin: { ...origin, requestId: fresh.id } });
    expect(show(15).observation).toMatchObject({ state: 'fresh', observedAt: at(15) });
});

test('an updated pull request inventory cannot clear a retained board error or its stale timestamp', () => {
    const { store } = fakeGitHub(), s = store.state;
    const { enqueue, finish, show } = testProject(s);
    const board = { title: 'Work', url: '', description: '', readme: '', lanes: [], items: [], observedAt: at(10), error: 'Request timeout' };
    s.github = { status: 'idle', error: '', observedAt: at(12), issues: [], prs: [], runs: [], board };
    finish(enqueue(11), 'partial', at(12));
    expect(show(12)).toMatchObject({ status: 'watching', observation: { scope: 'board', observedAt: at(10) } });
    Object.assign(s.github, { status: 'blocked', error: 'GitHub inventory timed out' });
    finish(enqueue(13), 'failed');
    expect(show(13)).toMatchObject({ title: 'GitHub timed out', detail: expect.stringContaining(s.github.error),
        observation: { scope: 'board', observedAt: at(10) } });
    expect(show(13).detail).toContain('The GitHub project board is out of date.');
    Object.assign(s.github, { status: 'idle', error: '', observedAt: at(14) });
    board.error = '';
    finish(enqueue(14), 'fresh', at(14));
    expect(show(14).status).not.toBe('resolved');
    board.observedAt = at(16);
    s.github.observedAt = at(16);
    finish(enqueue(15), 'fresh', at(16));
    expect(show(16)).toMatchObject({ status: 'resolved', observation: { scope: 'board', observedAt: at(16) } });
});
