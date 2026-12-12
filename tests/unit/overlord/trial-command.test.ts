import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { InstallationTokens } from '../../../server/github/identity/installation-token';
import { pushHookChain } from '../../../server/github/identity/push-destination';
import { currentPrincipal } from '../../../server/github/identity/write-credential-scope';
import { observe } from '../../../server/overlord/observe';
import { trialCommand } from '../../../server/overlord/trial-command';
import { project } from '../../../server/overlord/read-checkpoint';
import type { command } from '../../../server/workers/process';
import { SYNTHETIC_TOKEN } from '../github/identity/support/route-fixture';
import { fixture, now } from './fixture';
import { actions, base } from './trial-provider-fixture';

afterEach(() => { vi.restoreAllMocks(); });

async function setup() {
    const { dir: data, source } = fixture();
    await observe(join(data, 'overlord'), source, now);
    const file = join(data, 'request.json');
    const action = { kind: 'issue', title: 'Example', body: 'Evidence', labels: ['enhancement', 'area:repair'] };
    const request = { id: 'example.issue', repositoryId: 4, action };
    const githubApp = { appId: 1, installationId: 2, botId: 3, botLogin: 'office[bot]',
        keySource: { kind: 'keychain', service: 'mock', account: 'mock' }, repositories: {}, writes: {} };
    writeFileSync(join(data, 'office-config.json'), JSON.stringify({ githubApp }), { mode: 0o600 });
    writeFileSync(file, JSON.stringify(request), { mode: 0o600 });
    const token = vi.spyOn(InstallationTokens.prototype, 'token').mockImplementation(async r =>
        ({ ...r, expiresAt: Date.now() + 3600000, token: SYNTHETIC_TOKEN }));
    let sends = 0, time = Date.now(), created = '';
    const repo = project.repository, url = 'https://github.com/' + repo + '/issues/12';
    const labels = action.labels.map(name => ({ name }));
    const execute: typeof command = async (program, args, opts) => {
        if (program !== 'gh') throw Error('Unexpected command');
        if (args[0] === 'issue') {
            expect(currentPrincipal()).toBe('app:2');
            sends++;
            created = new Date().toISOString();
            return url;
        }
        expect(opts?.readOnly).toBe(true);
        if (args[1] === 'user') return JSON.stringify({ login: 'JFusco' });
        if (args[1] === 'repos/' + repo) return JSON.stringify({ full_name: repo, id: 4 });
        if (args[1].includes('/labels?')) return JSON.stringify([labels]);
        if (args[1] === 'graphql') return JSON.stringify([{ data: { repository: { databaseId: 4, issues: {
            pageInfo: { hasNextPage: false, endCursor: null }, totalCount: sends, nodes: sends ? [{ number: 12, title: action.title }] : [],
        } } } }]);
        if (args[1].endsWith('/issues/12')) return JSON.stringify({ ...action, labels, html_url: url, number: 12,
            created_at: created, state: 'open', user: { login: githubApp.botLogin, id: 3, type: 'Bot' } });
        throw Error('Unexpected request');
    };
    const invoke = (mode: string, ...extra: string[]) => trialCommand([mode, data, file, ...extra], data, execute, () => time);
    return { invoke, token, sends: () => sends, expire: () => { time += 300001; }, file, request, data, execute };
}

test('a supervised preview, verified write, activation and rollback survive separate process lifetimes', async () => {
    const { invoke, sends, token } = await setup();
    const preview = await invoke('preview');
    expect(token).not.toHaveBeenCalled();
    if (!('approval' in preview)) throw Error('Missing preview');
    expect(await invoke('qualify', preview.approval)).toMatchObject({ status: 'verified', activation: 'never-activated' });
    const trial = await invoke('inspect');
    if (!('promote' in trial)) throw Error('Missing proof');
    expect(await invoke('promote', trial.promote)).toMatchObject({ activation: 'active' });
    const active = await invoke('inspect');
    if (!('revoke' in active)) throw Error('Missing activation');
    await expect(invoke('revoke', trial.revoke)).rejects.toThrow();
    expect(await invoke('revoke', active.revoke)).toMatchObject({ activation: 'revoked' });
    expect(await invoke('reconcile')).toMatchObject({ status: 'verified' });
    await expect(invoke('qualify', preview.approval)).rejects.toThrow();
    expect(sends()).toBe(1);
});

test('an expired or changed approval or review of an old push base is refused before the token request', async () => {
    const { invoke, expire, token, request, file, data, execute } = await setup();
    const first = await invoke('preview');
    if (!('approval' in first)) throw Error('Missing preview');
    expire();
    await expect(invoke('qualify', first.approval)).rejects.toThrow();
    const second = await invoke('preview');
    if (!('approval' in second)) throw Error('Missing preview');
    request.action.body = 'Changed';
    writeFileSync(file, JSON.stringify(request));
    await expect(invoke('qualify', second.approval)).rejects.toThrow();

    const action = actions.push, review = join(data, 'review.json');
    const checks = ['ancestry', 'changed_paths', 'check_context', 'clean_checkout', 'eligible_run', 'head',
        'saved_snapshot', 'scoped_files', 'stable_checkout'];
    const report = { status: 'PASS', head: action.head, pr_base: 'e'.repeat(40), run: 'fixture',
        saved_fingerprint: 'c'.repeat(64), conditions: Object.fromEntries(checks.map(k => [k, { status: 'PASS' }])) };
    writeFileSync(review, JSON.stringify(report), { mode: 0o600 });
    mkdirSync(join(data, 'hooks'));
    writeFileSync(join(data, 'hooks/pre-push'), '#!/bin/sh\nexit 0\n', { mode: 0o700 });
    const run: typeof command = async (program, args, opts) => {
        if (program === 'git' && opts?.readOnly) {
            if (args[0] === 'rev-parse') return args[1] === 'HEAD' ? action.head : 'hooks';
            if (args[0] === 'status') return '';
            if (args[0] === 'branch') return action.branch;
        }
        if (opts?.readOnly && args[1]?.includes('/git/matching-refs/heads/')) return '[]';
        if (opts?.readOnly && args[1]?.endsWith('/git/ref/heads/main'))
            return JSON.stringify({ ref: 'refs/heads/main', object: { type: 'commit', sha: base } });
        return execute(program, args, opts);
    };
    writeFileSync(file, JSON.stringify({ ...request, action, review, hook: await pushHookChain(run, data) }));
    const preview = () => trialCommand(['preview', data, file], data, run);
    await expect(preview()).rejects.toThrow();
    writeFileSync(review, JSON.stringify({ ...report, pr_base: base }));
    await expect(preview()).resolves.toMatchObject({ checkout: { base }, approval: expect.any(String) });
    expect(token).not.toHaveBeenCalled();
});
