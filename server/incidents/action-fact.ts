/** Binding to an exact open subject is checked against the incident ledger at read time. */
export interface ActionFact {
    projectId: string;
    revision: number;
    subject: string;
    digest: string;
    basis: 'history' | 'recovery' | 'readback' | 'hours' | 'proposal' | 'investigate' | 'current' | 'unknown' |
        'planningOwned' | 'planningUnclear' | 'planningEvidence' | 'planningWorker' | 'planningHarness' | 'planningRestart';
    harper: boolean;
}
