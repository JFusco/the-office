import { afterEach, expect, test } from 'vitest';
import type { EffectIntent, WorkTime } from '../../../../src/shared';
import type { RouteEntry } from '../../../../server/github/identity/app-config';
import { promoteRoute, revokeRoute, routeState } from '../../../../server/github/identity/route-activation';
import { gatedStages } from '../../../../server/github/identity/worker-drain';
import { assertWorkerAdmitted, routeExclusion } from '../../../../server/github/identity/worker-gate';
import { retainStoppingClaim } from '../../../../server/scheduling/stopping-claims';
import { appConfig, APP, routeFixture, type RouteFixture } from './support/route-fixture';

let f: RouteFixture;
afterEach(() => f?.cleanup());

const PROOF = 'office-app-trial:pr-edit-proof', TARGET = 'https://github.com/JFusco/brain/pull/7';
const active: RouteEntry = { mode: 'office-app', proofEffectIds: [PROOF] };
const qualify: RouteEntry = { mode: 'qualify', effectId: PROOF, installationId: APP.installationId, repositoryId: APP.repositoryId, adapter: 'github-pr-body',
    target: TARGET, beforeDigest: 'a'.repeat(64), expectedDigest: 'b'.repeat(64) };

/** A verified, actor-bearing App trial of the `pr-edit` route, saved as the trial command will save one. */
function proof() {
    const at = f.store.clock.now().toISOString();
    f.store.putEffect({ id: PROOF, work: { projectId: 'brain', kind: 'pr', id: '7' }, attemptId: PROOF, operation: 'github-pr-body', target: TARGET,
        authorization: 'joe-approved-app-trial', payload: {}, expectedState: {}, status: 'verified', createdAt: at, dispatchedAt: at, verifiedAt: at,
        receipt: null, error: '', elapsedMs: 0,
        writer: { principal: 'app', projectId: 'brain', repository: 'JFusco/brain', operation: 'pr-edit', login: APP.botLogin, appId: APP.appId,
            installationId: APP.installationId, botId: APP.botId, repositoryId: APP.repositoryId, grant: { kind: 'trial', entryDigest: 'c'.repeat(64) },
            binding: { adapter: 'github-pr-body', target: TARGET } },
        qualification: { record: 'UCE_1', target: TARGET, transition: 'description edited', actor: { login: APP.botLogin, id: APP.botId }, observedAt: at },
    } as EffectIntent);
}
function worker(stage: string, status: string, claimId?: string) {
    (f.store.state.workLog ??= []).push({ id: `${stage}-${status}`, stage, status, ...(claimId ? { claimId } : {}) } as unknown as WorkTime);
}
const promote = () => promoteRoute(f.store, appConfig({ 'pr-edit': active }), 'pr-edit', active as never);
const exclusion = (entry?: RouteEntry, change = {}) => routeExclusion(f.store, appConfig(entry ? { 'pr-edit': entry } : {}, change), 'pr-edit');

test('the inventory gates the draft and preparation workers on pr-edit only', () => {
    expect(gatedStages('pr-edit')).toEqual(['draft', 'prepare-pr']);
    expect(gatedStages('comment')).toEqual([]);
});

test('a never-activated route admits workers only while no trial or promotion is requested', () => {
    f = routeFixture();
    expect(routeExclusion(f.store, undefined, 'pr-edit')).toBeUndefined();
    expect(exclusion()).toBeUndefined();
    expect(exclusion('operator')).toBeUndefined();
    expect(exclusion(qualify)).toContain('requested');
    expect(exclusion(active)).toContain('requested');
    expect(exclusion({ mode: 'operator', revokes: PROOF })).toContain('holds');
    // An unrelated route's entry changes nothing for pr-edit.
    expect(routeExclusion(f.store, appConfig({ comment: qualify }), 'pr-edit')).toBeUndefined();
});

test('an active or held route excludes workers; a committed rollback with a matching binding admits them again', () => {
    f = routeFixture();
    proof();
    expect(promote()).toEqual({ ok: true, activationId: PROOF });
    expect(exclusion(active)).toContain('requested');
    expect(exclusion()).toContain('holds');
    expect(exclusion('operator')).toContain('holds');
    const rollback: RouteEntry = { mode: 'operator', revokes: PROOF };
    // Before the rollback commits the route is still active.
    expect(exclusion(rollback)).toContain('holds');
    expect(revokeRoute(f.store, appConfig({ 'pr-edit': rollback }), 'pr-edit', rollback as never)).toEqual({ ok: true, activationId: PROOF });
    expect(exclusion(rollback)).toBeUndefined();
    // The right revocation id under a changed binding still holds.
    expect(exclusion(rollback, { repositories: { brain: { repository: 'JFusco/brain', repositoryId: APP.repositoryId + 1 } } })).toContain('holds');
    expect(exclusion()).toContain('holds');
    expect(exclusion({ ...qualify, revokes: PROOF })).toContain('requested');
});

test('a route whose store history does not add up holds and excludes workers', () => {
    f = routeFixture();
    f.store.db.prepare("INSERT INTO github_write_routes VALUES(?,?,?,'active')").run('brain', 'pr-edit', 'missing');
    expect(routeState(f.store, 'pr-edit').kind).toBe('held');
    expect(exclusion()).toContain('holds');
});

test('worker admission stops a draft or preparation model before it starts, and leaves every other stage alone', () => {
    f = routeFixture();
    for (const stage of ['draft', 'prepare-pr', 'implement', 'review', 'lead-pr']) expect(() => assertWorkerAdmitted(f.store, stage)).not.toThrow();
    f.setConfig(appConfig({ 'pr-edit': qualify }));
    for (const stage of ['draft', 'prepare-pr'])
        expect(() => assertWorkerAdmitted(f.store, stage)).toThrow(`The ${stage} worker could edit a pull request under the shared login while this project's pr-edit route is requested for the Office App; no model worker was started`);
    for (const stage of ['implement', 'review', 'validate', 'update-base', 'lead-pr', 'closeout']) expect(() => assertWorkerAdmitted(f.store, stage)).not.toThrow();
});

test.each([
    ['a running draft worker', () => worker('github-draft', 'running')],
    ['a stopping preparation worker', () => worker('github-prepare-pr', 'stopping')],
    ['a gated worker in a status this build does not know', () => worker('github-draft', 'paused')],
    ['a stopping delivery claim', () => {
        const claim = f.store.claimWork({ projectId: 'brain', kind: 'delivery', id: 'job-1' }, 'Office', 'prepare-pr')!;
        retainStoppingClaim(f.store, claim, [424242]);
    }],
])('promotion of pr-edit is refused while %s may still edit, and allowed once drained', (_, start) => {
    f = routeFixture();
    proof();
    start();
    const refused = promote();
    expect(refused.ok).toBe(false);
    expect(routeState(f.store, 'pr-edit').kind).toBe('never-activated');
    f.store.state.workLog = [];
    for (const claim of f.store.activeClaims()) f.store.finishClaim(claim.id, 'interrupted');
    worker('github-draft', 'completed');
    worker('github-prepare-pr', 'interrupted');
    worker('github-implement', 'running');
    expect(promote()).toEqual({ ok: true, activationId: PROOF });
});
