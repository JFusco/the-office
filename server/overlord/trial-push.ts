import { accessSync, constants, lstatSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { assertPushCredential } from '../github/identity/push-credentials';
import type { RepairAction } from './repair-action';
import { positive, repo, requireProof, type TrialGitHub } from './trial-github';

type Push = Extract<RepairAction, { kind: 'push' }>;
const record = (action: Push) => repo + ':' + action.branch + '@' + action.head;
const zero = '0'.repeat(40);

export async function beforePush(github: TrialGitHub, action: Push) {
    const refs = await github.get('git/matching-refs/heads/' + action.branch);
    requireProof(Array.isArray(refs) && refs.length === 0);
    return { absent: true, base: await github.branchHead('main') };
}

/** A digest of an empty hook directory is valid for other repositories. The Office requires its active guard. */
export async function checkPush(github: TrialGitHub) {
    await assertPushCredential(github.store, github.execute, github.cwd);
    const hooks = resolve(github.cwd, (await github.execute('git', ['rev-parse', '--git-path', 'hooks'],
        { cwd: github.cwd, readOnly: true, timeout: 30000 })).trim());
    const guard = join(hooks, 'pre-push');
    accessSync(guard, constants.X_OK);
    requireProof(lstatSync(guard).isFile() && (basename(hooks) !== '_' || lstatSync(join(dirname(hooks), 'pre-push')).isFile()));
}

export async function pushBranch(github: TrialGitHub, action: Push) {
    const ref = 'refs/heads/' + action.branch;
    // The empty expected value makes creation conditional on absence, even against a racing fast-forward.
    const output = await github.write('git', ['push', '--porcelain', '--no-follow-tags', '--recurse-submodules=no',
        '--force-with-lease=' + ref + ':', 'origin', action.head + ':' + ref]);
    const updates = output.split(/\r?\n/).filter(line => /^[ =*+!\-]\t/.test(line));
    requireProof(updates.length === 1 && updates[0].startsWith('*\t' + action.head + ':' + ref + '\t'));
    return record(action);
}

/** Commit author and committer do not identify the principal that pushed a ref. */
export async function readPush(github: TrialGitHub, action: Push, dispatchedAt: string) {
    const ref = 'refs/heads/' + action.branch;
    const current = await github.get('git/ref/heads/' + action.branch);
    requireProof(current.ref === ref && current.object?.type === 'commit' && current.object.sha === action.head);
    const activity = await github.pages('activity?ref=' + encodeURIComponent(ref) + '&per_page=100');
    const events = activity.filter(event => {
        requireProof(event.ref === ref && typeof event.timestamp === 'string' && Number.isFinite(Date.parse(event.timestamp)));
        return Date.parse(event.timestamp) >= Math.floor(Date.parse(dispatchedAt) / 1000) * 1000;
    });
    const event = events[0];
    requireProof(events.length === 1 && positive(event.id) && ['push', 'branch_creation'].includes(event.activity_type) &&
        event.before === zero && event.after === action.head);
    github.observed(event.actor, event.timestamp, dispatchedAt);
    return record(action);
}
