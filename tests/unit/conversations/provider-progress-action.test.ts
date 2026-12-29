import { afterEach, expect, test } from 'vitest';
import { initialSnapshot } from '../../../server/store/store';
import { coordination } from '../../../server/scheduling/coordination';
import { projectOutbox } from '../../../server/conversations/outbox';
import { azureBinding } from '../../../server/office/project-bindings';
import { projectById } from '../../../server/office/projects';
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
    expect(show(13).nextAction).toContain('The latest check failed. Ellis owns the follow-up. Next IT check');
    const held = enqueue(14);
    finish(held, 'deferred');
    held.providerRefresh!.quotaUntil = at(20);
    expect(show(15).nextAction).toContain('quota is on hold until Nov 24, 2026 at 9:20:00 AM EST');
    expect(show(20).nextAction).not.toMatch(/9:20|Ellis|scheduled/);
    expect(s.github).toEqual(old);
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
    expect(provider.calls).toEqual([]);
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

test('an Azure outage does not swallow an independent Jira mailbox stop', () => {
    const s = initialSnapshot();
    s.project = projectById('cec');
    s.azure = { status: 'blocked', observedAt: at(10), error: 'Request timeout', prs: [], builds: [], deployed: [] };
    Object.assign(s.intake, { status: 'blocked', error: 'Previous mail check was interrupted.' });
    const items = projectOutbox(s, new Date(at(11)));
    expect(items.find(item => item.id === 'intake')?.status).toBe('open');
    expect(items.find(item => item.id === 'azure')?.title).toBe('Azure timed out');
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
    s.azure.status = 'idle'; s.azure.error = ''; s.azure.observedAt = at(14);
    finish(enqueue(13), 'fresh', at(14));
    s.azure.deployed.push({ ...deployed, environment: 'another', observedAt: at(14) });
    expect(show(14).status).not.toBe('resolved');
    deployed.observedAt = at(15); s.azure.observedAt = at(16);
    finish(enqueue(15), 'fresh', at(16));
    expect(show(16)).toMatchObject({ status: 'resolved', observation: { observedAt: at(15) } });
});

test('only credential evidence asks for sign-in and the IT login item owns the single question', () => {
    const { store } = fakeGitHub(), s = store.state;
    const { show } = testProject(s);
    s.github = { status: 'blocked', observedAt: at(10), error: 'HTTP 403', issues: [], prs: [], runs: [] };
    expect(show(11).nextAction).not.toContain('credentials');
    expect(outboxSummary(s).count).toBe(0);
    s.github.error = 'HTTP 401 Bad credentials';
    expect(show(12).nextAction).toContain('restore its credentials');
    expect(outboxSummary(s).count).toBe(1);
    s.it = { reports: [{ followUps: [{ id: 'login:github', owner: 'You', detail: 'Sign in', ownerSteps: { why: 'Sign in', steps: [] } }] }] } as never;
    expect(show(13).status).toBe('watching');
    expect(outboxSummary(s).count).toBe(1);
});

test('an updated pull request inventory cannot clear a retained board error or its stale timestamp', () => {
    const { store } = fakeGitHub(), s = store.state;
    const { enqueue, finish, show } = testProject(s);
    const board = { title: 'Work', url: '', description: '', readme: '', lanes: [], items: [], observedAt: at(10), error: 'Request timeout' };
    s.github = { status: 'idle', error: '', observedAt: at(12), issues: [], prs: [], runs: [], board };
    finish(enqueue(11), 'partial', at(12));
    expect(show(12)).toMatchObject({ status: 'watching', observation: { scope: 'board', observedAt: at(10) } });
    s.github.observedAt = at(14);
    board.error = '';
    finish(enqueue(13), 'fresh', at(14));
    expect(show(14).status).not.toBe('resolved');
    board.observedAt = at(16);
    s.github.observedAt = at(16);
    finish(enqueue(15), 'fresh', at(16));
    expect(show(16)).toMatchObject({ status: 'resolved', observation: { scope: 'board', observedAt: at(16) } });
});
