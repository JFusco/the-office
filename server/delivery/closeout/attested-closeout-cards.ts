import { resolveLane } from '../board/move-lane';
import { projectCards, statusField } from '../board/project-graphql';
import { currentAttestedRecheck } from '../publication/attested-metadata-state';
import { statusRevision } from '../stopped-card/status-revision';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { TicketJob } from '../../../src/shared';

export class AttestedCloseoutWait extends Error {}

/** Observe Done for this recovery; a closeout without a protected write leaves human Status changes intact. */
export async function attestedCloseoutCards(delivery: GitHubDelivery, job: TicketJob): Promise<boolean> {
    const { store, execute } = delivery, selected = currentAttestedRecheck(job), proof = selected?.releasedCard;
    if (!selected || !proof || selected.consumedBy !== job.prMetadataRepair?.id || job.prMetadataRepair?.phase !== 'done')
        throw new Error('The selected metadata recovery has no completed independent review');
    const field = await statusField(store, execute), option = resolveLane(field, 'Done');
    const cards = await projectCards(store, execute, field.projectId, [{ kind: 'Issue', number: Number(job.key.slice(3)) }, { kind: 'PullRequest', number: job.pr }]);
    const issue = cards.filter(card => card.kind === 'Issue');
    if (field.projectId !== proof.project || field.fieldId !== proof.field || issue.length !== 1 || issue[0].id !== proof.item)
        return false;
    for (const card of cards) {
        const value = await statusRevision(store, execute, card.id, field.fieldId);
        if (value.option !== option.id) return false;
    }
    return currentAttestedRecheck(job) === selected;
}
