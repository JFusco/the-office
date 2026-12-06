import type { Ticket } from '../../../src/shared';

/** How the receipt of a release begins; the run it released follows. The ticket's progress updates keep it. */
export const RELEASE_RECEIPT = 'jira-pilot-release:';

function verifiedReleases(ticket: Pick<Ticket, 'progressUpdates'>) {
    return ticket.progressUpdates?.filter(update => update.result.receipts.some(receipt =>
        receipt.verified && !receipt.uncertain && receipt.id.startsWith(RELEASE_RECEIPT))) ?? [];
}

/**
 * When the Office last released this ticket's pilot because the ticket was taken back in Jira, or undefined.
 * Read from the ticket's own progress updates, which a later pilot keeps.
 */
export function pilotReleasedAt(ticket: Pick<Ticket, 'progressUpdates'>): string | undefined {
    return verifiedReleases(ticket).at(-1)?.at;
}

/** The first verified release covering a worker that ended at this time. */
export function pilotReleaseAtOrAfter(ticket: Pick<Ticket, 'progressUpdates'>, endedAt: string): string | undefined {
    const ended = Date.parse(endedAt);
    return verifiedReleases(ticket).find(update => Date.parse(update.at) >= ended)?.at;
}
