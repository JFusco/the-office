import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { parseGitHubApp, type QualifyEntry } from '../../../../server/github/identity/app-config';
import { PR_EDIT_TRIAL_OPERATION, trialAdapterRefusal } from '../../../../server/github/identity/trial-grant';
import { canonicalDigest } from '../../../../server/github/identity/route-entry';
import { resolveWrite } from '../../../../server/github/identity/write-identity';
import { executeGitHubWrite } from '../../../../server/github/identity/write-boundary';
import type { EffectIntent } from '../../../../src/shared';
import { routeOf } from '../../../../server/github/identity/write-inventory';
import { appConfig, APP, routeFixture, type RouteFixture } from './support/route-fixture';

const root = resolve(__dirname, '../../../..');
let f: RouteFixture | undefined;
afterEach(() => { f?.cleanup(); f = undefined; });

const TARGET = 'https://github.com/JFusco/brain/pull/7';
const qualify = (adapter: string): QualifyEntry => ({ mode: 'qualify', effectId: 'harness:job-1:pr-metadata:1', installationId: APP.installationId,
    repositoryId: APP.repositoryId, adapter, target: TARGET, beforeDigest: 'a'.repeat(64), expectedDigest: 'b'.repeat(64) });
const parse = (operation: string, entry: unknown) => parseGitHubApp({ appId: APP.appId, installationId: APP.installationId, botLogin: APP.botLogin, botId: APP.botId,
    keySource: { kind: 'keychain', service: 'office-github-app-test', account: 'fixture' },
    repositories: { brain: { repository: 'JFusco/brain', repositoryId: APP.repositoryId } }, writes: { brain: { [operation]: entry } } },
    [{ id: 'brain', provider: 'github', repository: 'JFusco/brain' }]);

test('the description trial adapter is a pr-edit adapter of the rest-update-pull mutation', () => {
    expect(routeOf({ provider: 'github' }, PR_EDIT_TRIAL_OPERATION)).toEqual({ operation: 'pr-edit', mutation: 'rest-update-pull' });
});

test.each(['github-pr-metadata', 'ci-pr-metadata', 'github-pr-body'])('start-up refuses a pr-edit trial that designates the %s harness PATCH', adapter => {
    expect(() => parse('pr-edit', qualify(adapter))).toThrow(/pr-edit trial may designate only the trial command's own adapter/);
});

test('start-up accepts a pr-edit trial of the trial command, and comment trials keep sharing harness adapters', () => {
    expect(parse('pr-edit', qualify(PR_EDIT_TRIAL_OPERATION))!.writes.brain['pr-edit']).toMatchObject({ adapter: PR_EDIT_TRIAL_OPERATION });
    expect(parse('comment', { ...qualify('github-issue-comment'), target: 'https://github.com/JFusco/brain/issues/7' })!.writes.brain.comment).toMatchObject({ adapter: 'github-issue-comment' });
    expect(trialAdapterRefusal('comment', 'github-issue-comment')).toBeUndefined();
});

test.each([false, true])('the resolver holds the designated id of a hand-built pr-edit entry naming a harness PATCH (apply=%s), never granting the App', apply => {
    f = routeFixture();
    const config = appConfig({ 'pr-edit': qualify('github-pr-metadata') });
    const request = (effectId: string) => ({ effectId, operation: 'pr-edit' as const, binding: { adapter: 'github-pr-metadata', target: TARGET, expectedDigest: 'b'.repeat(64) } });
    expect(resolveWrite(f.store, config, request('harness:job-1:pr-metadata:1'), { apply })).toEqual({ kind: 'hold', reason: expect.stringContaining("trial command's own adapter") });
    // Any other id on the route stays with the operator, as for every pending trial.
    expect(resolveWrite(f.store, config, request('harness:job-1:pr-metadata:2'), { apply })).toMatchObject({ kind: 'operator', mode: 'inherit' });
});

test('a harness PATCH an earlier build prepared under a harness trial grant is refused unsent when it is reopened', async () => {
    f = routeFixture();
    const entry = { ...qualify('github-pr-metadata'), beforeDigest: canonicalDigest(null) }, id = entry.effectId, at = f.store.clock.now().toISOString();
    f.setConfig(appConfig({ 'pr-edit': entry }));
    f.store.putEffect({ id, work: { projectId: 'brain', kind: 'pr', id: '7' }, attemptId: id, operation: 'github-pr-metadata', target: TARGET,
        authorization: 'office-harness', payload: { body: 'x' }, expectedState: {}, status: 'prepared', createdAt: at, error: '', elapsedMs: 0,
        writer: { principal: 'app', projectId: 'brain', repository: 'JFusco/brain', operation: 'pr-edit', login: APP.botLogin, appId: APP.appId,
            installationId: APP.installationId, botId: APP.botId, repositoryId: APP.repositoryId, grant: { kind: 'trial', entryDigest: 'c'.repeat(64) },
            binding: { adapter: 'github-pr-metadata', target: TARGET, expectedDigest: entry.expectedDigest, beforeDigest: entry.beforeDigest } },
    } as EffectIntent);
    f.reopen();
    let patches = 0;
    // Its pre-state still matches, so only the claim's fresh resolution of the route stands between it and a PATCH.
    const write = executeGitHubWrite(f.store, { id, work: { projectId: 'brain', kind: 'pr', id: '7' }, attemptId: id, operation: 'github-pr-metadata', target: TARGET,
        authorization: 'office-harness', payload: { body: 'x' }, expectedState: {}, preflight: async () => {}, dispatch: async () => { patches++; return {}; }, verify: async () => true }, { preState: async () => null });
    await expect(write).rejects.toThrow(/trial command's own adapter/);
    expect([patches, f.store.getEffect(id)?.status, f.store.getEffect(id)?.qualification]).toEqual([0, 'rejected', undefined]);
});

test('only the trial-grant module and the inventory row name the adapter; every sender takes it from the constant', () => {
    const files: string[] = [];
    const walk = (dir: string) => { for (const item of readdirSync(dir, { withFileTypes: true })) item.isDirectory() ? walk(join(dir, item.name)) : item.name.endsWith('.ts') && files.push(join(dir, item.name)); };
    walk(join(root, 'server'));
    const declaring = files.filter(file => readFileSync(file, 'utf8').includes(`'${PR_EDIT_TRIAL_OPERATION}'`)).map(file => relative(root, file));
    expect(declaring.sort()).toEqual(['server/github/identity/trial-grant.ts', 'server/github/identity/write-inventory.ts']);
});
