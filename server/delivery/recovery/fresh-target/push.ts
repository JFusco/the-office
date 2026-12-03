import { reconcileGitHubWrite } from '../../../github/identity/write-boundary';
import type { Execute } from '../../publication/original-git';
import { digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import type { EffectIntent, TicketJob } from '../../../../src/shared';
import { hasForwardReceipt } from '../../publication/conditional-push';
import { candidatePushes } from '../unsent-draft/admission';

export function pushBinding(effect: Readonly<EffectIntent>) {
    return digest([effect.id, effect.work, effect.attemptId, effect.operation, effect.target, effect.authorization,
        effect.payload, effect.expectedState, effect.writer ?? null, effect.createdAt]);
}

/** The named intent keeps the same work, payload and writer during preparation, first dispatch and read-back. */
export function originalPush(store: Store, job: TicketJob) {
    const episode = job.freshTarget!, push = episode.push;
    if (!push || !episode.integrated || push.id !== 'harness:' + job.id + ':push:' + episode.integrated || push.claim !== episode.publicationClaim ||
        candidatePushes(store, job, episode.integrated).some(effect => effect.id !== push.id)) throw new Error('The original publication intent changed');
    const effect = store.getEffect(push.id);
    if (effect ? !push.prepared || pushBinding(effect) !== push.prepared : !!push.prepared)
        throw new Error('Original push identity, operation or pinned writer changed');
    return effect;
}

export function preparedPush(store: Store, job: TicketJob) {
    const effect=originalPush(store,job);
    if (effect && (effect.status !== 'prepared' || effect.dispatchedAt || effect.verifiedAt || effect.receipt !== null || effect.error ||
        effect.elapsedMs !== null || effect.writerRefusedAt || effect.notLandedAt || effect.qualification || effect.activation))
        throw new Error('The original push is no longer prepared for a first dispatch');
}

/** Establish what the original native push did using only its bound source ref. */
export async function readFreshPush(store: Store, execute: Execute, job: TicketJob) {
    const episode = job.freshTarget!, head = episode.integrated!;
    const effect = originalPush(store, job);
    if (!effect?.dispatchedAt || !hasForwardReceipt(store, job, head, episode.input.published)) return null;
    const ref = 'refs/heads/' + episode.branch;
    const output = await execute('git', ['ls-remote', '--heads', 'https://github.com/' + episode.repository + '.git', ref],
        { cwd: episode.worktree, timeout: 60000, readOnly: true });
    const lines = output.split(/\r?\n/).filter(line => line.split('\t')[1] === ref);
    return lines.length === 1 && lines[0] === head + '\t' + ref ? { head } : null;
}

export async function reconcileFreshPush(store: Store, execute: Execute, job: TicketJob) {
    const effect = originalPush(store, job);
    if (!effect?.dispatchedAt) return false;
    if (['dispatching', 'uncertain'].includes(effect.status)) {
        const settled = await reconcileGitHubWrite(store, effect.id, async () => {
            const receipt = await readFreshPush(store, execute, job);
            return { verified: receipt !== null, receipt };
        });
        if (!settled) throw new Error('The original conditional push still needs source-ref read-back');
    }
    verifiedFreshPush(store, job);
    return true;
}

export function verifiedFreshPush(store: Store, job: TicketJob) {
    const episode = job.freshTarget!, effect = originalPush(store,job);
    if (!effect || !episode.integrated || effect.status !== 'verified' || !effect.dispatchedAt ||
        effect.operation !== 'git-push' || effect.work.projectId !== store.project.id || effect.work.id !== job.id ||
        effect.work.kind !== 'delivery' || effect.attemptId !== job.id || effect.target !== store.project.repository + ':' + job.branch ||
        digest(effect.payload) !== digest({ head: episode.integrated, branch: job.branch, expectedOld: episode.input.published }) ||
        digest(effect.receipt) !== digest({head:episode.integrated}) || !hasForwardReceipt(store, job, episode.integrated, episode.input.published)) throw new Error('Original conditional forward push is unverified');
    return effect.id;
}
