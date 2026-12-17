import { protectIgnoredFiles } from './ignored-files';
import { retiredBranchMerged } from './retired-branch';
import { repositoryOf } from './create-candidate';
import { assertCandidateDirectory, candidateDirectoryIdentity } from './move-aside';
import { removeAdoptedClone } from './remove-adopted-clone';
import { maintenanceCandidate } from './maintenance-candidate';
import { registrationPath, unregisterWorktree } from './unregister-worktree';
import { basename, dirname, resolve, sep } from 'node:path';
import { harnessEffect } from '../harness/effect';
import { interruptedRemoval } from './interrupted-removal';
import { CommandFailure, type command } from '../../workers/process';
import type { Store } from '../../store/store';
import { likePrefix } from '../../store/like-prefix';
import type { TicketJob } from '../../../src/shared';

type Execute = typeof command;
export interface CandidateRemoval { worktree: boolean; local: boolean; remote: boolean; keptLocal?: boolean; keptRemote?: boolean; skipped?: string; /** The candidate was one a maintenance run created (`maintenance-candidate.ts`). */ created?: boolean }

/** Only a candidate the Office created for this issue is removable: never an adopted PR branch or another checkout. */
export function notOwned(store: Store, job: TicketJob): string {
    const repo = store.project.repo, worktrees = resolve(dirname(repo), `${basename(repo)}-worktrees`) + sep;
    // Discovery marks every PR-linked job existingPR, including the Office's own; only candidate creation records a base.
    if (!job.candidateBase)
        return 'the Office did not create this candidate';
    if (!job.branch.startsWith(`codex/${job.key.replace(/^GH-/, '')}-`))
        return `branch ${job.branch || '(none)'} is not this issue's Office branch`;
    if (job.worktree && resolve(dirname(resolve(job.worktree))) + sep !== worktrees)
        return `worktree ${job.worktree} is not directly inside ${worktrees}`;
    // Discovery can swap in another PR's branch; the created pair is `codex/<name>` in `<repo>-worktrees/<name>`.
    if (!job.worktree || basename(job.worktree) !== job.branch.slice('codex/'.length))
        return `branch ${job.branch} is not the branch created with worktree ${job.worktree || '(none)'}`;
    return '';
}

/**
 * Removes the candidate this job recorded as its own: its worktree, its local branch and its
 * remote branch. Uncommitted work, a changed branch, an open PR from or into the branch, or (when
 * `tip` is given) any commit beyond the delivered head preserves everything and throws before any write.
 * A candidate a completed maintenance run created for this issue is the Office's own too: after the
 * job's private repair clone, if it has one, the run's worktree and branches are removed the same way.
 */
export async function removeCandidate(store: Store, execute: Execute, job: TicketJob, guard: () => void, tip = '', unpublished = false): Promise<CandidateRemoval> {
    const removed: CandidateRemoval = { worktree: false, local: false, remote: false };
    if (!job.branch && !job.worktree)
        return removed;
    // A candidate the job created itself keeps its own exact-head rule, whatever a maintenance run also recorded.
    if (!job.adoptedRepairCheckout && !notOwned(store, job))
        return removeOwned(store, execute, job, job.worktree, guard, tip, false, unpublished);
    if (unpublished)
        throw new Error('The original unpublished candidate is no longer owned; preserved');
    // Without a delivered head there is nothing to hold a maintenance run's copy to, so it is not taken as owned.
    const created = tip ? maintenanceCandidate(store, job) : '';
    if (job.adoptedRepairCheckout) {
        const clone = await removeAdoptedClone(store, execute, job, guard, tip);
        if (!created) return clone;
        const rest = await removeOwned(store, execute, job, created, guard, tip, true);
        return { worktree: clone.worktree || rest.worktree, local: rest.local, remote: rest.remote, created: true };
    }
    if (created) return { ...await removeOwned(store, execute, job, created, guard, tip, true), created: true };
    return { ...removed, skipped: notOwned(store, job) };
}

/**
 * Removes one Office-owned worktree and its branch. `behind` is for a maintenance run's own worktree and
 * local branch, which a later repair in the job's private clone leaves behind the delivered head: they may
 * be at it or an ancestor of it, never ahead or diverged. The remote branch is always at the delivered head.
 */
async function removeOwned(store: Store, execute: Execute, job: TicketJob, worktree: string, guard: () => void, tip: string, behind: boolean, unpublished = false): Promise<CandidateRemoval> {
    const repo = store.project.repo, branch = job.branch, removed: CandidateRemoval = { worktree: false, local: false, remote: false };
    const git = (args: string[], write = false) => execute('git', args, { cwd: repo, timeout: 120000, readOnly: !write }).then(out => out.trim());
    const atTip = (sha: string, what: string) => { if (tip && sha !== tip) throw new Error(`${what} is at ${sha.slice(0, 7)}, not the delivered ${tip.slice(0, 7)}; preserved`); };
    const ref = `refs/heads/${branch}`;
    const localRef = async () => {
        const [sha, symref] = (await git(['for-each-ref', '--format=%(objectname)%09%(symref)', ref])).split('\t');
        // Git omits dangling symbolic refs from for-each-ref.
        const symbolic = symref || (!sha && await git(['symbolic-ref', '--quiet', '--no-recurse', ref]).catch(error => {
            if (!(error instanceof CommandFailure) || error.nativeExitCode !== 1) throw error;
            return '';
        }));
        if (symbolic) throw Error(`Local branch ${branch} is symbolic; preserved`);
        return sha;
    };
    const remoteSha = async () => (await git(['ls-remote', '--heads', 'origin', `refs/heads/${branch}`])).split(/\s/)[0] || '';
    const registered = async () => (await git(['worktree', 'list', '--porcelain'])).split('\n\n').map(block => block.split('\n'));
    const verifyRegistration = (entries: string[][], path: string, required = false) => {
        const entry = entries.find(block => block[0] === `worktree ${path}`);
        const branchLine = `branch refs/heads/${branch}`;
        if (entries.some(block => block !== entry && block.includes(branchLine)))
            throw new Error(`Another worktree holds ${branch}; preserved`);
        if (entry?.some(line => /^locked(?: |$)/.test(line))) throw Error(worktree + ' is locked; preserved');
        if (entry ? !entry.includes(branchLine) || !entry.includes('HEAD ' + (local || checkoutHead)) : required)
            throw new Error(`Worktree registration for ${path} changed; preserved`);
        return entry;
    };
    // Every preservation check reads before the first write, so a refusal leaves the candidate whole.
    const identity = candidateDirectoryIdentity(worktree), present = identity !== undefined;
    // Nothing of its own beyond the delivered head: at it, or (for a maintenance run's copy) an ancestor of it.
    const delivered = async (sha: string, what: string) => {
        if (!tip || sha === tip) return;
        if (!behind) atTip(sha, what);
        // The delivered head may never have been fetched here, and the read below needs the object. Like candidate
        // creation's fetch it changes no branch or worktree; if it fails, the read fails and everything is preserved.
        await execute('git', ['fetch', '--quiet', 'origin', tip], { cwd: repo, timeout: 120000, readOnly: true }).catch(() => undefined);
        await git(['merge-base', '--is-ancestor', sha, tip]).catch(() => { throw new Error(`${what} is at ${sha.slice(0, 7)}, which could not be shown to be in the delivered ${tip.slice(0, 7)}; preserved`); });
    };
    let interrupted = false, checkoutHead = '';
    if (present) {
        const read = (...args: string[]) => execute('git', args, { cwd: worktree, timeout: 30000, readOnly: true }).then(out => out.trim());
        if (await read('branch', '--show-current') !== branch)
            throw new Error(`${worktree} is no longer on ${branch}; preserved`);
        // Untrimmed: porcelain status columns are significant.
        const status = await execute('git', ['status', '--porcelain=v1', '--untracked-files=all'], { cwd: worktree, timeout: 30000, readOnly: true });
        interrupted = !!tip && !unpublished && interruptedRemoval(status);
        if (status.trim() && !interrupted)
            throw new Error(`${worktree} has uncommitted changes; preserved`);
        checkoutHead = await read('rev-parse', 'HEAD');
        await delivered(checkoutHead, worktree);
    }
    const local = await localRef(), remote = await remoteSha();
    const pendingRemoteDelete = () => store.db.prepare("SELECT 1 FROM effects WHERE id LIKE ? ESCAPE '\\' AND status IN ('dispatching','uncertain')").get(likePrefix(`harness:${job.id}:remove-remote:${branch}`));
    if (unpublished && (remote || pendingRemoteDelete()))
        throw new Error(`Remote branch ${branch} is no longer verified as unpublished; preserved`);
    if (unpublished && present) atTip(local, `Local branch ${branch}`);
    if (local)
        await delivered(local, `Local branch ${branch}`);
    const retirement = !tip || unpublished;

    if (local && retirement && !remote && !await retiredBranchMerged(store, execute, job, local))
        removed.keptLocal = true;
    if (remote) {
        // The name goes into a provider path: one that could be read as anything but this ref is not sent.
        if (!/^[A-Za-z0-9._\/-]+$/.test(branch))
            throw new Error(`Remote branch ${branch} has a name the delete cannot address exactly; preserved`);
        atTip(remote, `Remote branch ${branch}`);
        for (const side of ['--head', '--base']) {
            const prs: unknown = JSON.parse(await execute('gh', ['pr', 'list', '--repo', store.project.repository, side, branch,
                '--state', retirement ? 'all' : 'open', '--json', 'number,state'], { cwd: repo, timeout: 60000, readOnly: true }));
            if (!Array.isArray(prs)) throw Error('Could not check pull requests for the remote candidate branch; preserved');
            if (prs.length) {
                const reason = !retirement || prs.some(pr => pr.state === 'OPEN') ? 'an open PR' : 'PR history';
                throw Error(`Remote branch ${branch} has ${reason} ${side === '--base' ? 'into it' : 'from it'}; preserved`);
            }
        }
    }
    if (retirement && remote) {
        if (pendingRemoteDelete()) throw Error('Published branch needs verified closeout. Deletion will not be resent');
        if (job.pr || job.prUrl || job.existingPR || job.parked?.published || job.steps.some(step => step.stage === 'draft' && step.result.prId) ||
            remote !== job.head || (local && remote !== local) || (present && remote !== checkoutHead) ||
            repositoryOf(await git(['remote', 'get-url', 'origin'])) !== store.project.repository.toLowerCase())
            throw Error('Published branch does not match a settled candidate without a PR; preserved');
        removed.keptRemote = true;
        if (local) removed.keptLocal = true;
    }
    if (present) {
        guard();
        const evidencePaths = job.steps.flatMap(({ result }) => result.evidence?.map(evidence => evidence.path) ?? []);
        await protectIgnoredFiles(execute, repo, worktree, evidencePaths);
        // Re-read just before acting: anything written during the network checks above is real work.
        const now = await execute('git', ['status', '--porcelain=v1', '--untracked-files=all'], { cwd: worktree, timeout: 30000, readOnly: true });
        if (now.trim() && !(interrupted && interruptedRemoval(now)))
            throw new Error(`${worktree} changed during cleanup; preserved`);
        if ((local && local !== checkoutHead) || await localRef() !== local)
            throw Error('Local branch changed during cleanup; preserved');
    }
    const path = registrationPath(worktree);
    if (verifyRegistration(await registered(), path, present)) {
        await unregisterWorktree(execute, repo, worktree, registered, guard, interrupted, identity);
        removed.worktree = true;
    }
    assertCandidateDirectory(worktree, undefined);
    const guardRefs = () => {
        guard();
        assertCandidateDirectory(worktree, undefined);
    };
    if (local && !removed.keptLocal) {
        verifyRegistration(await registered(), '');
        guardRefs();
        await git(['update-ref', '--no-deref', '-d', ref, local], true);
        if (await localRef())
            throw new Error(`Local branch ${branch} remains after deletion`);
        removed.local = true;
    }
    // An earlier uncertain delete (including a `:retry-N` intent) is settled by read-back, even when the branch is already gone.
    if (!unpublished && ((!retirement && remote) || pendingRemoteDelete())) {
        const absent = async () => await remoteSha() ? null : { deleted: true };
        await harnessEffect(store, job, { key: `remove-remote:${branch}`, operation: 'git-remote-branch-delete', target: ref, payload: { branch }, guard: guardRefs,
            // Through the provider, not a push: a push runs the repository's pre-push hook, which has nothing to check on a delete.
            dispatch: async () => {
                if (retirement) throw Error('Published branch needs verified closeout. Deletion will not be resent');
                guardRefs();
                await execute('gh', ['api', '-X', 'DELETE', `repos/${store.project.repository}/git/refs/heads/${branch}`], { cwd: repo, timeout: 60000 });
                return absent();
            },
            readBack: absent,
            // A second delete of the same merged head changes nothing more. Still at the delivered head after every check above: it did not land.
            notLanded: async () => !!tip && await remoteSha() === tip });
        removed.remote = !!remote;
    }
    const kept = [removed.keptLocal && 'local branch', removed.keptRemote && 'remote branch'].filter(Boolean);
    const cleared = [removed.worktree && 'worktree', removed.local && 'local branch', removed.remote && 'remote branch'].filter(Boolean);
    const detail = kept.length ? ' Kept ' + kept.join(' and ') + ' for recovery.' : '';
    store.emit('candidate-removed', `${job.key}: removed ${cleared.join(', ') || (detail ? 'nothing' : 'nothing (already clean)')} for ${branch}.${detail}`, 'pm', job.key);
    return removed;
}

