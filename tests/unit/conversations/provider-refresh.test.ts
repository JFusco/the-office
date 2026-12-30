import { expect, test } from 'vitest';
import { initialSnapshot } from '../../../server/store/store';
import { providerRefresh } from '../../../server/conversations/provider-refresh';
import { projectById } from '../../../server/office/projects';
import { coordination } from '../../../server/scheduling/coordination';
import type { HarnessRequest } from '../../../src/shared';

const at = '2026-11-24T14:15:00Z', prior = '2026-11-24T14:10:00Z';
function fixture() {
    const state = initialSnapshot(), project = state.project = projectById('brain');
    const origin = { project: project.id, provider: project.provider, repository: project.repository };
    state.github = { status: 'idle', observedAt: at, error: '', issues: [], prs: [], runs: [] };
    const request: HarnessRequest = { id: 'r', requestedAt: '2026-11-24T14:14:00Z', action: 'refresh', status: 'completed',
        detail: '', lane: 'operations', key: '', head: '', providerRefresh: origin,
        observation: { request: 'r', claim: 'c', prior, observedAt: at, outcome: 'fresh' } };
    state.coordination = { ...coordination(), requests: [request] };
    return { state, request, origin, read: () => providerRefresh(state, project, new Date(at)) };
}

test('a completed poll, historical completion, unclaimed read or mismatched identity is not a verified refresh', () => {
    const { state, request, origin, read } = fixture();
    expect(read().fresh).toBe(true);
    for (const change of [{ action: 'poll' }, { status: 'working' }, { observation: undefined }, { providerRefresh: undefined },
        { observation: { ...request.observation, claim: null } }, { observation: { ...request.observation, request: 'other' } },
        { observation: { ...request.observation, prior: at } }, { observation: { ...request.observation, observedAt: prior } },
        { requestedAt: '2026-11-24T14:16:00Z' }, { providerRefresh: { ...origin, repository: 'other' } },
        { providerRefresh: { ...origin, provider: 'azure' } }, { providerRefresh: { ...origin, project: 'other' } }]) {
        state.coordination!.requests = [{ ...request, ...change } as HarnessRequest];
        expect(read().fresh, JSON.stringify(change)).toBe(false);
    }
    state.coordination!.requests = [request, request];
    expect(read().fresh).toBe(false);
});

test('a matching recovery survives ordinary failures but ends with verified refresh evidence', () => {
    const { state, request, origin, read } = fixture();
    const failure = 'Request timed out', nextAt = '2026-11-24T14:16:00Z';
    request.observation = { ...request.observation!, outcome: 'failed', observedAt: null };
    Object.assign(state.github!, { status: 'blocked', observedAt: prior, error: failure });
    const recovery = { status: 'retrying' as const, detail: failure, requestId: request.id, nextAt, attempts: 1 };
    state.it = { projectId: 'other', reports: [], services: [], checkedAt: at, nextCheckAt: nextAt, status: 'retrying',
        followUps: [{ id: 'project-progress', owner: 'IT', detail: failure }], recoveries: { 'project-progress': recovery } };
    expect(read().owner).toBeUndefined();
    state.it.projectId = 'brain';
    expect(read()).toMatchObject({ owner: 'IT', scheduled: nextAt });
    Object.assign(state.github!, { error: 'HTTP 401 Bad credentials', failureOrigin: { ...origin, requestId: request.id } });
    expect(read()).toMatchObject({ owner: 'IT', scheduled: nextAt });
    state.github!.failureOrigin = origin;
    expect(read().owner).toBeUndefined();
    state.github!.error = failure;
    expect(read().owner).toBeUndefined();
    delete state.github!.failureOrigin;
    const laterFailure = { ...request, id: 'later', requestedAt: '2026-11-24T14:14:50Z',
        observation: { ...request.observation, request: 'later' } };
    state.coordination!.requests!.push(laterFailure);
    expect(read()).toMatchObject({ owner: 'IT', scheduled: nextAt });
    recovery.nextAt = prior;
    expect(read().scheduled).toBe('');
    recovery.nextAt = nextAt;
    recovery.attempts = 3;
    expect(read().scheduled).toBe('');
    state.it.followUps![0].owner = 'Morgan';
    Object.assign(recovery, { status: 'needs-human' });
    expect(read()).toMatchObject({ owner: 'Morgan', scheduled: '' });
    recovery.requestId = 'old';
    expect(read().owner).toBeUndefined();
    recovery.requestId = request.id;
    const fresh = { ...request, id: 'fresh', requestedAt: '2026-11-24T14:14:15Z',
        observation: { ...request.observation, request: 'fresh', outcome: 'fresh' as const, observedAt: '2026-11-24T14:14:30Z' } };
    state.coordination!.requests!.splice(1, 0, fresh);
    expect(read().owner).toBeUndefined();
});
