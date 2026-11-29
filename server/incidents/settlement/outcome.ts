/** A settlement refused before anything was written: every project store and the ledger are as they were. */
export class SettlementRefused extends Error {}

/** What a settlement had already committed, and what it refused to write after that, when it stopped. */
export interface PartialSettlement {
    event: string;
    /** Subjects whose records carry this event's receipt. */
    committed: { subject: string; mapping: string }[];
    refused: { subject: string; reason: string }[];
}

/**
 * A settlement that stopped after one project committed. The commits stand; nothing more was written
 * and no `stale-state-settled` event was recorded. The same proposal sent again finishes it only
 * while every committed proof still holds and every remaining target still matches.
 */
export class SettlementPartial extends Error {
    constructor(message: string, readonly partial: PartialSettlement) { super(message); }
}
