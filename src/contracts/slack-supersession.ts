export interface SlackReplacementRequest { originalDeliveryId: string; reason: string }
/** Audited local closeout; this never claims the original send was delivered. */
export interface SlackSupersession {
    projectId: string;
    replacementDeliveryId: string;
    originalFingerprint: string;
    replacementFingerprint: string;
    contextFingerprint: string;
    reason: string;
    at: string;
    /**
     * Set only when the Overseer's stale-state settlement wrote the proof (Overseer phase 8): the
     * incident and event it was for. Such a proof also holds only while the replacement's human
     * request still names this original (`slackReplacement.originalDeliveryId`).
     */
    actor?: import('./stale-state').SettlementActor;
}
/** Server-validated presentation, rebuilt from the live receipts for every snapshot. */
export interface SlackSupersessionView {
    replacementDeliveryId: string;
    channelId: string;
    messageTs: string;
    permalink: string;
    reason: string;
}
