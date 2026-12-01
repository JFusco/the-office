import { lstatSync, realpathSync } from 'node:fs';
import { resolve } from 'node:path';
import { digest } from '../../../store/readback-evidence';
import { continuationWorktree } from '../../recovery/implementation/continuation-evidence';
import { verifyRepairCandidate } from '../../repairs/delivery-repairs';
import type { GitHubDelivery } from '../github-delivery';
import type { ReviewCandidate } from './assignment';

export function checkoutIdentity(worktree: string): string {
    const identity = continuationWorktree(worktree);
    const gitDir = identity.gitdir === null ? resolve(identity.canonical, '.git') :
        resolve(identity.canonical, /^gitdir: (.+)\r?\n?$/.exec(identity.gitdir)?.[1] || '');
    const stat = lstatSync(gitDir);
    if (gitDir === identity.canonical || !stat.isDirectory() || stat.isSymbolicLink() || realpathSync(gitDir) !== gitDir)
        throw new Error('Candidate Git directory is unverified');
    return digest({ identity, gitDir, dev: stat.dev, ino: stat.ino });
}

export async function observeReviewCheckout(delivery: GitHubDelivery, candidate: Omit<ReviewCandidate, 'checkoutSha256'>): Promise<ReviewCandidate> {
    const checkoutSha256 = checkoutIdentity(candidate.worktree);
    await verifyRepairCandidate(delivery.store.project, candidate, delivery.execute);
    const options = { cwd: candidate.worktree, timeout: 10000, readOnly: true };
    if ((await delivery.execute('git', ['rev-parse', '--show-toplevel'], options)).trim() !== candidate.worktree)
        throw new Error('Candidate checkout root changed');
    await assertReviewCheckoutStatus(delivery, { ...candidate, checkoutSha256 });
    return { ...candidate, checkoutSha256 };
}

export async function assertReviewCheckoutStatus(delivery: GitHubDelivery, candidate: ReviewCandidate) {
    const options = { cwd: candidate.worktree, timeout: 10000, readOnly: true };
    const lines = (await delivery.execute('git', ['status', '--porcelain=v2', '--branch', '--untracked-files=all'], options)).trimEnd().split('\n');
    if (!lines.includes(`# branch.oid ${candidate.head}`) || !lines.includes(`# branch.head ${candidate.branch}`) ||
        lines.some(line => !line.startsWith('# ')) || checkoutIdentity(candidate.worktree) !== candidate.checkoutSha256)
        throw new Error('Candidate HEAD, branch or clean checkout changed');
}
