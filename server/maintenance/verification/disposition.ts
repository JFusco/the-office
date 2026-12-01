/** An incomplete attempt or unavailable supply must remain eligible for explicit reconciliation, not become a validator verdict. */
export class ProposalVerificationHold extends Error {
    constructor(readonly code: 'reconcile' | 'supply', message: string, cause?: unknown) {
        super(message, { cause });
        this.name = 'ProposalVerificationHold';
    }
}

export class ProposalVerificationRejected extends Error {
    constructor(message: string) {
        super(message);
        this.name = 'ProposalVerificationRejected';
    }
}
