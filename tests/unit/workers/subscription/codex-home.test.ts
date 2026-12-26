import { chmodSync, linkSync, mkdirSync, renameSync, symlinkSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, it } from 'vitest';
import { fixture } from './fixture';
import { selection } from '../../../../server/workers/subscription/review/selection';
import { readRecovery } from '../../../../server/workers/subscription/review/read-recovery';

const study = 'r6-' + '9a'.repeat(16);
const args = ['--enable-review', 'codex', '01', 'native', '--isolated-recovery', study, 'first'];

function pilot() {
    const session = fixture('codex');
    const { state } = session;
    const home = join(state.ctx.home, '.office-codex-pilot');
    const directory = join(home, '.codex');
    const auth = join(directory, 'auth.json');
    function login() {
        mkdirSync(directory, { recursive: true, mode: 0o700 });
        writeFileSync(auth, 'synthetic', { mode: 0o600, flag: 'wx' });
    }
    function choose(position: string[], wrap = false) {
        Object.assign(state.ctx, { review: selection(position) });
        const code = JSON.stringify({ answer: state.ctx.tag + '-A' });
        state.rows[2].item.text = state.log.at(-1).payload.last_agent_message =
            wrap ? '```json\n' + code + '\n```' : code;
    }
    state.receiptDirectory = directory;
    choose(args);
    return { ...session, login, choose, home, directory, auth };
}

it('allows only an explicit Codex study without path arguments', () => {
    expect(selection(args)).toEqual({ id:'01', approach:'native', recovery:{ study, attempt:'first', isolatedCodex:true } });
    expect(selection([...args.slice(0, -1), 'retry'])?.recovery?.isolatedCodex).toBe(true);
    for (const invalid of [[args[0], 'claude', ...args.slice(2)], args.slice(0, 5), [...args, '/elsewhere'],
        ['--enable','codex',args[4]], [...args.slice(0, 5), '../other', 'first'], [...args.slice(0, 4), '--run', study]])
        expect(selection(invalid)).toBeUndefined();
    expect(selection([...args.slice(0, 4), '--recovery', study, 'first'])?.recovery).toEqual({ study, attempt: 'first' });
});

it('isolates all three status checks, the request and its receipt without needing the shared login', async () => {
    const { state, run, login, home, directory } = pilot();
    login();
    unlinkSync(state.auth);
    expect(await run()).toBe('A');
    expect(state.nativeHomes).toEqual(Array(4).fill([home, directory]));
    expect(state.launches).toHaveLength(1);
    expect(readRecovery(join(state.dir, 'slot'), study)).toMatchObject({ provider:'codex', requests:1 });
});

it('leaves the normal Codex login and receipt locations unchanged', async () => {
    const { state, run, choose, login } = pilot();
    login();
    choose([...args.slice(0, 4), '--recovery', study, 'first']);
    state.receiptDirectory = join(state.ctx.home, '.codex');
    expect(await run()).toBe('A');
    expect(state.nativeHomes).toEqual(Array(4).fill([state.ctx.home, undefined]));
});

it.each(['missing', 'no auth', 'link', 'hardlink', 'directory link', 'parent link', 'open parent', 'open directory', 'open file'])(
    'stops before any native command when the isolated login is unsafe or absent (%s)', async fault => {
        const { state, login, home, directory, auth, run, claim } = pilot();
        if (fault !== 'missing') login();
        if (fault === 'no auth') unlinkSync(auth);
        if (fault === 'link' || fault === 'hardlink') {
            unlinkSync(auth);
            if (fault === 'link') symlinkSync(state.auth, auth);
            else linkSync(state.auth, auth);
        }
        if (fault === 'directory link' || fault === 'parent link') {
            const location = fault === 'parent link' ? home : directory;
            renameSync(location, location + '-real');
            symlinkSync(location + '-real', location);
        }
        if (fault === 'open parent') chmodSync(home, 0o755);
        if (fault === 'open directory') chmodSync(directory, 0o750);
        if (fault === 'open file') chmodSync(auth, 0o640);
        expect(await run()).toBe('declined');
        expect(state.nativeHomes).toEqual([]);
        expect(state.launches).toHaveLength(0);
        claim().close();
    });

it('declines when the isolated login is replaced during the first status probe', async () => {
    const { state, login, auth, run, claim } = pilot();
    login();
    state.onStatus = () => {
        if (state.probes.length !== 1) return;
        writeFileSync(auth + '-new', 'synthetic', { mode: 0o600, flag: 'wx' });
        renameSync(auth + '-new', auth);
    };
    expect(await run()).toBe('declined');
    expect(state.probes).toHaveLength(1);
    expect(state.launches).toHaveLength(0);
    claim().close();
});

it.each(['login', 'environment'])('rejects a changed %s before dispatch', async fault => {
    const { state, login, auth, run } = pilot();
    login();
    state.before = (_args, options) => {
        if (fault === 'login') renameSync(auth, auth + '-old');
        else options.replaceEnv = { ...options.replaceEnv, CODEX_HOME: join(state.ctx.home, '.codex') };
    };
    expect(await run()).toBe('declined');
    expect(state.launches).toHaveLength(0);
});

it.each(['wrong receipt', 'changed login'])('keeps the shared reservation on %s', async fault => {
    const { state, login, run, auth, claim } = pilot();
    login();
    if (fault === 'wrong receipt') state.receiptDirectory = join(state.ctx.home, '.codex');
    else state.onRun = () => { renameSync(auth, auth + '-old'); writeFileSync(auth, 'other', { mode: 0o600 }); };
    expect(await run()).toBe('held');
    expect(claim).toThrow('Outstanding launch');
    expect(state.holds).toEqual([fault === 'wrong receipt' ? 'Codex receipt' : 'account confirmation']);
    expect(readRecovery(join(state.dir, 'slot'), study)).toMatchObject({ status:'held', retryAvailable:false });
});

it('refuses a shared-login retry and accepts one freshly approved isolated retry', async () => {
    const { state, login, choose, run, home, directory } = pilot();
    login();
    choose(args, true);
    expect(await run()).toBe('format-retryable');
    state.ctx.tag = '9'.repeat(24);
    choose([...args.slice(0, 4), '--recovery', study, 'retry']);
    expect(await run()).toBe('declined');
    expect(state.launches).toHaveLength(1);
    choose([...args.slice(0, 6), 'retry']);
    state.approved = false;
    expect(await run()).toBe('declined');
    state.approved = true;
    expect(await run()).toBe('A');
    expect(state.nativeHomes.slice(-4)).toEqual(Array(4).fill([home, directory]));
    expect(state.launches).toHaveLength(2);
    expect(readRecovery(join(state.dir, 'slot'), study)).toMatchObject({ requests:2, retryAvailable:false });
});
