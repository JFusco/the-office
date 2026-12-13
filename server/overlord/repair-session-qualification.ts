import { lstatSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { readBoundedBytesNoFollowSync } from '../store/owned-artifact';
import type { RepairRoute, RepairTask } from '../telemetry/repair-routes';
import { repairCli, qualifiedCli } from '../workers/repair-cli';
import { currentSubscription } from '../workers/quota/account';
import type { RepairAvailability } from '../workers/quota/repair-selection';
import type { command } from '../workers/process';

export interface RepairQualification {
    checks: string;
    sha256: string;
    executables: Partial<Record<RepairRoute['provider'], string>>;
    /** Synchronous so the no-shell launch boundary can check again. Unknown must throw. */
    held(provider: RepairRoute['provider']): boolean;
}

function evidence(q: RepairQualification) {
    const uid = process.getuid?.();
    if (uid === undefined || realpathSync(q.checks) !== q.checks || (lstatSync(q.checks).mode & 0o022)) return;
    const file = readBoundedBytesNoFollowSync(q.checks, 128 * 1024, uid);
    if ('reason' in file || file.sha256 !== q.sha256) return;
    const record = JSON.parse(file.bytes.toString('utf8'));
    if (record.launchd === true && record.login === uid && Date.parse(record.finishedAt) <= Date.now() &&
        Date.parse(record.startedAt) <= Date.parse(record.finishedAt) && Array.isArray(record.cases)) return record;
}

/** Observe local login replacement without reading or copying a credential. */
function codexLogin() {
    const path = join(homedir(), '.codex', 'auth.json');
    const file = lstatSync(path, { bigint: true, throwIfNoEntry: false });
    if (!file || !file.isFile() || file.uid !== BigInt(process.getuid!()) || file.nlink !== 1n ||
        realpathSync(path) !== path || (file.mode & 0o022n)) throw Error('Unknown Codex login');
    return [file.dev, file.ino, file.ctimeNs].join(':');
}

/** Qualification establishes CLI compatibility only. It cannot grant activation or bypass an account hold. */
export async function repairAvailability(q: RepairQualification, stage: RepairTask['stage'], route: RepairRoute,
    cwd: string, current: () => boolean, execute: typeof command): Promise<RepairAvailability> {
    const { provider, model, effort, readOnly } = route;
    const path = q.executables[provider];
    if (!path) return { state: 'unavailable', reason: 'disabled' };
    const record = evidence(q);
    if (!record) return { state: 'unknown' };
    const matches = record.cases.filter((c: any) => c.provider === provider && c.stage === stage &&
        c.readOnly === readOnly && c.requested?.model === model && c.requested.effort === effort);
    if (!matches.length) return { state: 'unavailable', reason: 'not-qualified' };
    const [item] = matches, cli = repairCli(provider, path);
    if (matches.length !== 1 || !cli || cli.path !== path || cli.identity !== item.identity || (lstatSync(path).mode & 0o022) ||
        item.code !== 0 || item.passed !== true || item.structured !== true || item.files !== true ||
        !(Date.parse(record.startedAt) <= Date.parse(item.startedAt) && Date.parse(item.startedAt) <= Date.parse(item.finish) &&
            Date.parse(item.finish) <= Date.parse(record.finishedAt)) || item.observed?.model !== model ||
        (provider === 'codex' ? item.signedIn !== true || item.observed.effort !== effort ||
            !Array.isArray(item.gaps) || item.gaps.length : item.accountVerified !== true || item.observed.effort !== null))
        return { state: 'unknown' };
    if (q.held(provider) === true) return { state: 'unavailable', reason: 'quota' };
    let account = () => true;
    const ready = () => current() === true && account() === true && q.held(provider) === false &&
        !!evidence(q) && qualifiedCli(cli, route);
    const probe: typeof command = async (_, args, options) => {
        if (!ready()) throw Error('Repair qualification changed');
        return execute(path, args, { ...options, cwd, readOnly: true, timeout: 10_000, checkLaunch() {
            if (!ready()) throw Error('Repair qualification changed');
        } });
    };
    if ((await probe(path, ['--version'])).trim() !== item.version) return { state: 'unknown' };
    if (provider === 'claude') {
        const login = await currentSubscription(probe, cwd);
        if (!login?.current || login.projects !== join(homedir(), '.claude', 'projects')) return { state: 'unknown' };
        account = login.current;
    } else {
        const original = codexLogin();
        account = () => codexLogin() === original;
        let stderr = '';
        const out = await probe(path, ['login', 'status'], { onOutput(stream, chunk) {
            if (stream === 'stderr' && stderr.length < 4096) stderr += chunk;
        } });
        // Codex declines to create PATH aliases in the disposable home. Helpers are deliberately
        // unavailable. Accept only that exact warning and the positive native login receipt.
        const scratch = dirname(cwd);
        const warning = 'WARNING: proceeding, even though we could not create PATH aliases: Cannot create Codex helper binaries because CODEX_HOME resolves to "' +
            join(scratch, 'codex') + '" under the system temporary directory "' + scratch +
            '". Set CODEX_HOME to an existing writable directory outside the system temporary directory.';
        const lines = (out + stderr).trim().split('\n');
        if (lines[0] === warning) lines.shift();
        if (lines.length !== 1 || !/^Logged in using ChatGPT$/i.test(lines[0])) return { state: 'unknown' };
    }
    return { state: 'available', qualified: route, cli, current: ready };
}
