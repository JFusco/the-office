import { matchesAttestedRevision } from './attested-description-history';
import { readDescriptionHistory } from './description-history';
import { matchesBoundDescription } from './description-continuity';
import { metadataWorkspace } from './metadata-workspace';
import { ownDescription } from './own-description';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { TicketJob } from '../../../src/shared';
import type { AttestedMetadataRecheck, PRMetadataRepair, StaleDescriptionProof } from '../../../src/contracts/pr-metadata';

export async function attestedDescriptionProof(delivery: GitHubDelivery, job: TicketJob, record: PRMetadataRepair,
    recheck: AttestedMetadataRecheck, reviewStart: { title?: unknown; body?: unknown; head?: { sha?: unknown } } | undefined): Promise<StaleDescriptionProof> {
    const { store, execute } = delivery, b = record.binding;
    const history = await readDescriptionHistory(store, execute, job.pr);
    if (!matchesBoundDescription(history, b) || !matchesAttestedRevision(history, recheck) ||
        reviewStart?.head?.sha !== history.head || reviewStart.title !== history.title || reviewStart.body !== history.body)
        throw new Error('The preliminary review or live pull request differs from the operator-approved body revision');
    const own = ownDescription(store, job, history, undefined, recheck.selection.priorEffect);
    if (!own.owned || own.attribution.head !== recheck.priorHead)
        throw new Error('The attested metadata Effect does not own the captured publication');
    const cwd = await metadataWorkspace(delivery, job, false, record);
    await execute('git', ['merge-base', '--is-ancestor', recheck.priorHead, b.head], { cwd, timeout: 30000, readOnly: true });
    return { route: 'stale-own-description', head: own.attribution.head, source: own.attribution.source,
        contentSha256: own.attribution.contentSha256, revision: history.revision };
}
