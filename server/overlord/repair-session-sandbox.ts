import { lstatSync, mkdirSync, mkdtempSync, realpathSync, symlinkSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';
import type { RepairRoute } from '../telemetry/repair-routes';
import { SLACK_DESKTOP_FEATURES } from '../workers/slack-desktop-tools';
import { command } from '../workers/process';

const sandbox = '/usr/bin/sandbox-exec';

/** Test runners stay in their private TMPDIR. Native CLI sessions never inherit that choice. */
export function sessionRoot(execute: typeof command) {
    if (process.env.VITEST && execute === command) throw Error('A test must inject a repair runner');
    return mkdtempSync(join(realpathSync(process.env.VITEST ? tmpdir() : '/tmp'), 'office-proposal-'));
}

/** Restrict even the proposal worker to a text response. Keep the pinned model, effort and session arguments. */
export function proposalArgs(route: RepairRoute, original: string[]) {
    const args = [...original];
    const replace = (option: string, value: string) => {
        if (args.filter(arg => arg === option).length !== 1) throw Error('Missing repair profile');
        args[args.indexOf(option) + 1] = value;
    };
    if (route.provider === 'claude') {
        replace('--tools', '');
        replace('--permission-mode', 'plan');
        return [...args, '--no-session-persistence', '--disable-slash-commands', '--setting-sources', ''];
    }
    replace('--sandbox', 'read-only');
    if (args.pop() !== '-' || !args.includes('--ignore-user-config')) throw Error('Missing isolated Codex invocation');
    const off = [...SLACK_DESKTOP_FEATURES, 'shell_tool', 'image_generation', 'apply_patch_freeform',
        'apps', 'plugins', 'hooks', 'memories', 'skill_mcp_dependency_install'];
    return [...args, '-c', 'suppress_unstable_features_warning=true',
        ...off.flatMap(feature => ['-c', 'features.' + feature + '=false']), '-'];
}

/** Only the native CLI can authenticate. No shell, external tools, operator checkout or Office root. */
export function sessionSandbox(scratch: string, provider: RepairRoute['provider'], execute: typeof command): typeof command {
    const home = homedir();
    const own = (name: string) => JSON.stringify(join(home, name));
    const codex = join(scratch, 'codex');
    if (provider === 'codex' && !lstatSync(codex, { throwIfNoEntry: false })) {
        // Native login status reads user settings even for a version-pinned probe. A fresh CLI
        // home holds only a read-only reference to the normal login. No credentials are copied.
        mkdirSync(codex, { mode: 0o700 });
        symlinkSync(join(home, '.codex/auth.json'), join(codex, 'auth.json'));
    }
    const account = provider === 'codex'
        ? '(allow file-read* (literal ' + own('.codex/auth.json') + '))'
        : '(allow file-read* (literal ' + own('.claude.json') + ') (literal ' + own('.claude/.credentials.json') + '))';
    const env: Record<string, string> = { HOME: home, PATH: '/usr/bin:/bin', TMPDIR: scratch, LANG: 'en_US.UTF-8',
        ...(provider === 'codex' ? { CODEX_HOME: codex, CODEX_SQLITE_HOME: scratch,
            SSL_CERT_FILE: '/etc/ssl/cert.pem', CODEX_CA_CERTIFICATE: '/etc/ssl/cert.pem' } : { DISABLE_AUTOUPDATER: '1' }) };
    return (program, args, options) => {
        const cli = JSON.stringify(program);
        const profile = '(version 1)(allow default)(deny process-fork process-exec file-read* file-write*)' +
            '(allow process-exec (literal ' + cli + '))(allow file-read-metadata)(allow file-read-data (literal "/"))' +
            '(allow file-read* (literal ' + cli + ') (subpath "/System") (subpath "/Library") (subpath "/usr")' +
            ' (subpath "/private/etc") (subpath "/private/var/db/timezone") (literal "/dev/urandom") (literal "/dev/random"))' +
            '(allow file-read* file-write* (literal "/dev/null") (subpath ' + JSON.stringify(scratch) + '))' + account;
        return execute(sandbox, ['-p', profile, program, ...args], { ...options, replaceEnv: env,
            checkLaunch(...actual) {
                const file = lstatSync(sandbox);
                if (process.platform !== 'darwin' || !file.isFile() || file.uid !== 0 || (file.mode & 0o022))
                    throw Error('Repair isolation unavailable');
                options?.checkLaunch?.(...actual);
            } });
    };
}
