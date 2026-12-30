import { publicationReadArgs } from '../../publication/read-command';
import { LinkObservationConflict, MISSING_NATIVE_LINK, verifiedLinkRedo, waitForLink } from './link-wait';
import { adoptionFor, restoreRedos } from './ledger';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';

const linkState = new WeakMap<object, boolean>();
/** False only when the recovery reader returned this PR without its native issue link; otherwise it was read strictly. */
export const nativeLinked = (pr: object) => linkState.get(pr) !== false;

/** An idle merge job whose adopted PR has a recorded redo. */
function recovering(store: Store, job: TicketJob): boolean {
    if (job.stage !== 'merge' || ['queued', 'working'].includes(job.status)) return false;
    const adoption = adoptionFor(store, job);
    if (!adoption) return false;
    if (!adoption.redos?.length) restoreRedos(store, adoption);
    return !!adoption.redos?.some(r => r.pr === job.pr);
}

/**
 * Observation's PR reader. A recovering PR that is not merged is returned with its actual native-link state instead of
 * throwing, so the recovery can wait, relink or stop. Every other read, and every merged PR, stays strict.
 */
export function withRecoveryReader(delivery: GitHubDelivery): GitHubDelivery {
    const view: GitHubDelivery = Object.create(delivery);
    view.verifyPR = async (job, requireTarget = false, read) => {
        if (read) return delivery.verifyPR(job, requireTarget, read);
        const recover = recovering(delivery.store, job);
        const blocked = !recover && job.stage === 'merge' && ['watching', 'blocked'].includes(job.status)
            ? delivery.store.state.coordination?.adoptions?.find(a => a.status === 'blocked' && a.pr === job.pr && a.bot === 'pin-courier') : undefined;
        const redo = blocked?.redos?.find(r => verifiedLinkRedo(delivery.store, blocked, job, r));
        if (!recover && !redo) return delivery.verifyPR(job, requireTarget, read);
        const { store, execute } = delivery, p = await delivery.api(`pulls/${job.pr}`);
        const reader = async (kind: 'pull-request' | 'issue-links' | 'issue-links-pages') => kind === 'pull-request' ? p :
            JSON.parse(await execute('gh', publicationReadArgs(store.project.repository, kind, job.pr), { cwd: store.project.repo, timeout: 60000, readOnly: true }));
        if (p.merged_at) return delivery.verifyPR(job, requireTarget, reader);
        try { await delivery.verifyPR(job, true, reader); linkState.set(p, true); }
        catch (error) {
            if (p.base?.repo?.full_name && p.base?.ref &&
                (p.base.repo.full_name !== store.project.repository || p.base.ref !== store.project.target))
                throw new LinkObservationConflict('PR repository or target does not match this project');
            if (String(error) !== MISSING_NATIVE_LINK) throw error;
            // A blocked adoption still gets the strict failure. Capture its exact first observation for the next poll.
            if (blocked && redo) {
                if (p.head?.sha !== redo.sha) waitForLink(store, job, blocked, redo, p);
                throw error;
            }
            linkState.set(p, false);
        }
        return p;
    };
    return view;
}
