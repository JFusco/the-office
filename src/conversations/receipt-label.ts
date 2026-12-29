import type { Receipt, TeamMessage } from '../shared';

/** Older receipts do not establish that a command could write, or that a change was ever sent. */
export function receiptLabel(answer: Pick<TeamMessage, 'followupReadOnly'>, receipt: Receipt) {
    if (receipt.verified && !receipt.uncertain) return 'Verified';
    if (answer.followupReadOnly === true) return 'Lookup failed';
    return 'Result unconfirmed';
}
