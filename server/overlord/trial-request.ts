import { lstatSync, readFileSync } from 'node:fs';
import { isAbsolute, join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { parseGitHubApp } from '../github/identity/app-config';
import { canonicalDigest } from '../github/identity/route-entry';
import { pushHookChain } from '../github/identity/push-destination';
import type { command } from '../workers/process';
import { project } from './read-checkpoint';
import { RepairAction } from './repair-action';
import { requireTrial, trialAction } from './trial-proof';

const digest = z.string().regex(/^[0-9a-f]{64}$/);
const request = z.strictObject({
    id: z.string(), repositoryId: z.int().positive(), action: RepairAction,
    hook: digest.optional(), review: z.string().optional(),
});
const pass = z.object({ status: z.literal('PASS') });
const review = z.object({
    status: z.literal('PASS'), head: z.string(), pr_base: z.string().regex(/^[0-9a-f]{40}$/),
    saved_fingerprint: digest, run: z.string().min(1),
    conditions: z.object({ ancestry: pass, changed_paths: pass, check_context: pass, clean_checkout: pass, eligible_run: pass,
        head: pass, saved_snapshot: pass, scoped_files: pass, stable_checkout: pass }),
});

function privateFile(file: string) {
    const info = lstatSync(file);
    requireTrial(isAbsolute(file) && info.isFile() && info.nlink === 1 && info.uid === process.getuid?.() && !(info.mode & 0o077));
    return JSON.parse(readFileSync(file, 'utf8'));
}

/** The operator supplies an action, never a command, a key, project config or a credential. */
export function trialRequest(data: string, file: string) {
    const raw = privateFile(file), input = request.parse(raw);
    requireTrial(isDeepStrictEqual(input, raw));
    const { id, action, hook, repositoryId } = input;
    trialAction(id, action);
    requireTrial((action.kind === 'push') === !!hook && (action.kind !== 'issue') === !!input.review);
    const shared = privateFile(join(data, 'office-config.json')).githubApp;
    const repositories = { [project.id]: { repository: project.repository, repositoryId, ...(hook ? { pushHooks: [hook] } : {}) } };
    const config = parseGitHubApp({ ...shared, repositories, writes: {} }, [project]);
    requireTrial(config && config.botId);
    const { appId, botId, botLogin, installationId } = config;
    return { input, config, bot: { appId, botId, botLogin, installationId, repositoryId } };
}

/** Bind the supervised operator's local verify-target report. Unattended delivery has a separate review policy. */
export async function checkTrialCheckout(input: z.infer<typeof request>, cwd: string, execute: typeof command) {
    const { action } = input;
    if (action.kind === 'issue') return null;
    const report = privateFile(input.review!), approved = review.parse(report);
    requireTrial(approved.head === action.head);
    const git = async (...args: string[]) => (await execute('git', args, { cwd, timeout: 30000, readOnly: true })).trim();
    requireTrial(await git('rev-parse', 'HEAD') === action.head && await git('status', '--porcelain') === '');
    const branch = await git('branch', '--show-current');
    requireTrial(/^codex\/[1-9]\d*-[a-z0-9][a-z0-9-]{0,60}$/.test(branch) && (!('branch' in action) || action.branch === branch));
    if (action.kind === 'push') requireTrial(input.hook === await pushHookChain(execute, cwd));
    return { branch, base: approved.pr_base, fingerprint: approved.saved_fingerprint, receipt: canonicalDigest(report) };
}
