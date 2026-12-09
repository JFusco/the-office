type Receipt = { verified: boolean; uncertain: boolean };

/** One sentence, empty when every receipt is certain: the uncertainty of a forwarded answer stays in its text once receipts are dropped. */
export function uncertainEvidenceNotice(receipts: readonly Receipt[]): string {
    const uncertain = receipts.filter(receipt => !receipt.verified || receipt.uncertain).length;
    return uncertain ? `Morgan marked ${uncertain} of the ${receipts.length} observations behind this report as uncertain or unverified. ` : '';
}
