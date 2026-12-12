import { chmodSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { checkTrialCheckout, trialRequest } from '../../../server/overlord/trial-request';
import { fixture } from './fixture';

export function requestFixture() {
    const { dir: data, source } = fixture();
    const githubApp = { appId: 1, installationId: 2, botId: 3, botLogin: 'office[bot]',
        keySource: { kind: 'keychain', service: 'mock', account: 'mock' }, repositories: {}, writes: {} };
    writeFileSync(join(data, 'office-config.json'), JSON.stringify({ githubApp }), { mode: 0o600 });
    const file = join(data, 'trial.json');
    const input = { id: 'fixture', repositoryId: 4,
        action: { kind: 'issue' as const, title: 'Fixture', body: 'Check one change', labels: ['enhancement', 'area:repair'] } };
    writeFileSync(file, JSON.stringify(input), { mode: 0o600 });
    return { data, file, input, source };
}

test('only a private canonical action for the dedicated repo binding is accepted', () => {
    const { data, file, input } = requestFixture();
    const { bot, config } = trialRequest(data, file);
    expect(bot.repositoryId).toBe(input.repositoryId);
    expect(config.repositories['office-overlord'].repository).toBe('JFusco/the-office');
    expect(config.writes).toEqual({});
    chmodSync(file, 0o644);
    expect(() => trialRequest(data, file)).toThrow();
    chmodSync(file, 0o600);
    for (const extra of [{ token: 'untrusted' }, { action: { ...input.action, title: '  changed  ' } },
        { action: { kind: 'merge', head: '1'.repeat(40), pr: 1, method: 'merge' } }]) {
        writeFileSync(file, JSON.stringify({ ...input, ...extra }));
        expect(() => trialRequest(data, file)).toThrow();
    }
});

test('the local review must cover this clean branch and exact commit', async () => {
    const { data } = requestFixture();
    const head = 'a'.repeat(40), branch = 'codex/1-test', file = join(data, 'result.json');
    const names = ['ancestry', 'changed_paths', 'check_context', 'clean_checkout', 'eligible_run', 'head', 'saved_snapshot', 'scoped_files', 'stable_checkout'];
    const result = { head, status: 'PASS', pr_base: 'b'.repeat(40), run: 'fixture', saved_fingerprint: 'c'.repeat(64),
        conditions: Object.fromEntries(names.map(k => [k, { status: 'PASS' }])) };
    writeFileSync(file, JSON.stringify(result), { mode: 0o600 });
    const check = (dirty = false) => checkTrialCheckout({ id: 'one', review: file, repositoryId: 1,
        action: { kind: 'ready', pr: 2, head, ready: true } }, data,
        async (_, args) => args[0] === 'rev-parse' ? head : args[0] === 'branch' ? branch : dirty ? '?? new' : '');
    expect(await check()).toMatchObject({ branch, fingerprint: result.saved_fingerprint });
    await expect(check(true)).rejects.toThrow();
    writeFileSync(file, JSON.stringify({ ...result, head: 'e'.repeat(40) }));
    await expect(check()).rejects.toThrow();
    result.conditions.eligible_run.status = 'FAIL';
    writeFileSync(file, JSON.stringify(result));
    await expect(check()).rejects.toThrow();
});
