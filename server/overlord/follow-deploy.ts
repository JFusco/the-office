import { lstatSync, readFileSync, realpathSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { operatorRollbackCredential } from '../github/identity/child-credentials';
import { currentWriteCredential, withWriteCredential } from '../github/identity/write-credential-scope';
import { readActiveRelease } from '../release/active-release';
import { buildRelease } from '../release/build-release';
import { pinnedController, readControllerPin } from '../release/controller-pin';
import { deployCommand } from '../release/deploy-command';
import { standingStop } from '../release/deploy-stop';
import { AS_COMMITTED } from '../release/release-floor';
import { fileDigest, MANIFEST_FILE, verifyRelease } from '../release/release-manifest';
import { releaseDirectory } from '../release/release-paths';
import { RepairBinding } from '../release/repair-binding';
import { repairHistory } from '../release/repair-history';
import { command } from '../workers/process';
import type { FollowPolicy } from './follow-policy';
import type { Follow } from './follow-repair';
import { pinnedPnpm } from './pinned-pnpm';
import { digest } from './repair-case';
import { reviewedRepair } from './reviewed-repair';
import { positive, requireProof, web } from './trial-github';

interface Input {
    data: string; dir: string; row: Follow; policy: FollowPolicy;
    current(expectedMain?: string): Promise<boolean>;
    /** Recheck the original reservation and idle authority, pin the build, then release the checkpoint. */
    recordBuild(manifestDigest: string, expectedMain?: string): Promise<boolean>;
}

/** Never spend the single launch on a controller that only accepts an exact merge. */
export function supportsGeneratedUpdates(data: string) {
    try {
        const pin = readControllerPin(data);
        if (!pin) return false;
        const controller = pinnedController(data, pin.commit);
        return lstatSync(join(controller.directory, 'server/release/repair-tip.ts')).isFile() &&
            lstatSync(join(controller.directory, 'server/release/check-repair-target.ts')).isFile();
    } catch { return false; }
}

function binding({ dir, row, policy }: Input) {
    const { key, source, issue, pr, candidate, review, merge, verified } = row;
    const grant = policy.grant;
    requireProof(row.stage === 'release' && row.launch === 'reserved' && !row.pending && !row.binding && row.diagnosis?.route === 'display' &&
        row.manifestDigest === undefined && row.fixEvent && /^bind-[a-f0-9]{64}$/.test(row.fixEvent) &&
        policy.mode === 'deliver' && grant?.claim === key && grant.source === source && grant.bindings.some(b => b.disposition === 'route') &&
        positive(issue) && positive(pr) &&
        candidate && review && candidate.test === grant.test && merge &&
        [verified.issue, verified.push, verified.draft, verified.ready].every(id => id && /^[a-f0-9]{64}$/.test(id)));
    const checked = reviewedRepair(candidate, review, key, source, 'codex/' + issue + '-repair-' + key.slice(0, 12));
    requireProof(checked && verified.merge === digest([key, 'merge', { pr, ...checked }]) &&
        checked.paths.every(path => path === grant.test || grant.files.includes(path)));
    return RepairBinding.parse({ incident: row.id, instance: row.instance, merge, ...checked, repo: join(dir, 'candidate') });
}

/** launchd does not inherit the interactive PATH. Use the commit's pinned pnpm and this installation's Node. */
function buildRunner(execute: typeof command): typeof command {
    return (program, args, options) => {
        const paths = [dirname(process.execPath), '/usr/bin', '/bin'];
        if (program === 'pnpm') {
            requireProof(options?.cwd);
            const pin = JSON.parse(readFileSync(join(options.cwd, 'package.json'), 'utf8')).packageManager;
            program = pinnedPnpm(pin);
            paths.unshift(dirname(program));
        }
        const env = { HOME: homedir(), PATH: paths.join(':'), CI: 'true', ...options?.env,
            ...(program === 'git' ? AS_COMMITTED : {}) };
        return execute(program, args, { ...options, env: undefined, replaceEnv: env });
    };
}

/** Read-only reconciliation after a controller reply or a lost process. A STOP always wins. */
export function activatedFollow(data: string, row: Follow): boolean {
    try {
        if (row.launch !== 'reserved' || !row.merge || !row.instance || row.merge === row.source ||
            !row.fixEvent || !/^bind-[a-f0-9]{64}$/.test(row.fixEvent) || !row.manifestDigest) return false;
        const target = releaseDirectory(data, row.merge);
        if (realpathSync(target) !== target) return false;
        const verified = verifyRelease(target, row.merge);
        const active = readActiveRelease(data);
        return verified.status === 'verified' && active?.commit === row.merge && active.previous === row.source &&
            active.serviceInstanceId !== row.instance && active.hash === verified.manifest.hash &&
            active.manifestDigest === row.manifestDigest && active.manifestDigest === fileDigest(join(target, MANIFEST_FILE)) &&
            !standingStop(data);
    } catch { return false; }
}

/** The caller reserved this launch durably and released the observer lock. Never adopt another build,
 * change a pin, retry a launch, resume a controller or fall back to ordinary deploy. */
export async function deployFollow(input: Input, execute = command, wiring = { buildRelease, deployCommand }): Promise<boolean> {
    try {
        const { data, row } = input;
        const fixEvent = row.fixEvent;
        const plan = binding(input), { repo, ...proof } = plan;
        const target = releaseDirectory(data, plan.merge);
        const pin = readControllerPin(data);
        if (currentWriteCredential() || standingStop(data) || !pin || lstatSync(target, { throwIfNoEntry: false })) return false;
        const controller = pinnedController(data, pin.commit);
        if (!lstatSync(join(controller.directory, 'server/release/check-repair-target.ts')).isFile()) return false;
        const current = async (expectedMain?: string, hash?: string) =>
            await (hash === undefined ? input.current(expectedMain) : input.recordBuild(hash, expectedMain)) &&
            row.fixEvent === fixEvent && isDeepStrictEqual(plan, binding(input)) &&
            isDeepStrictEqual(pin, readControllerPin(data)) && realpathSync(repo) === repo && repo !== input.policy.repo &&
            lstatSync(join(repo, '.git')).isDirectory() && !lstatSync(join(repo, '.git/objects/info/alternates'), { throwIfNoEntry: false });
        if (!await current()) return false;
        const git = async (...args: string[]) => (await execute('git', args, { cwd: repo, env: AS_COMMITTED, timeout: 30000, readOnly: true })).trim();
        if (![web, web + '.git'].includes(await git('remote', 'get-url', '--all', 'origin')) ||
            await git('rev-parse', 'HEAD') !== plan.head || await git('branch', '--show-current') !== row.candidate!.branch ||
            await git('status', '--porcelain') !== '') return false;
        await withWriteCredential(operatorRollbackCredential(), () => execute('git', ['fetch', 'origin', 'main'], {
            cwd: repo, timeout: 120000, env: { ...AS_COMMITTED, GIT_ALLOW_PROTOCOL: 'https', GIT_TERMINAL_PROMPT: '0' },
        }));
        const tip = await git('rev-parse', '--verify', 'FETCH_HEAD^{commit}');
        if (tip !== await git('rev-parse', '--verify', 'refs/remotes/origin/main^{commit}') ||
            tip !== plan.merge && !supportsGeneratedUpdates(data) || !await current(tip)) return false;
        const reviewed = RepairBinding.parse(tip === plan.merge ? plan : { ...plan, observedMain: tip });
        if (await repairHistory(execute, reviewed, plan.source) !== 'ready') return false;
        const built = await wiring.buildRelease({ repo, commit: plan.merge, dataRoot: data, execute: buildRunner(execute) });
        if (built.directory !== target || await repairHistory(execute, reviewed, plan.source) !== 'ready') return false;
        const intact = () => {
            if (realpathSync(target) !== target || standingStop(data)) return false;
            const verified = verifyRelease(target, plan.merge);
            return verified.status === 'verified' && isDeepStrictEqual(verified.manifest, built.manifest);
        };
        if (!intact()) return false;
        const manifestDigest = fileDigest(join(target, MANIFEST_FILE));
        if (!await current(tip, manifestDigest) || await repairHistory(execute, reviewed, plan.source) !== 'ready' ||
            !intact() || fileDigest(join(target, MANIFEST_FILE)) !== manifestDigest ||
            !isDeepStrictEqual(pin, readControllerPin(data))) return false;
        try {
            const code = await wiring.deployCommand(['repair', JSON.stringify({ ...proof, observedMain: reviewed.observedMain })], { repo, dataRoot: data, execute, log: () => {} });
            if (code !== 0) return false;
        } catch { /* A lost reply can only be resolved from the original activation. */ }
        return activatedFollow(data, { ...row, manifestDigest });
    } catch { return false; }
}
