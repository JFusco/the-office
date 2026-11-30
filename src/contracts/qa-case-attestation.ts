/** The operator's later read-back of the original saved files, distinct from the worker's completion receipt. */
export interface QACaseSelection {
    head: string;
    caseId: string;
    parent: string;
    resultSha256: string;
    reportSha256: string;
    control: { id: string; sha256: string };
    checks: { id: string; sha256: string }[];
}
export interface QACaseReadback {
    original: string;
    request: string;
    claim: string;
    packet: string;
    reader?: string;
    readerProof?: string;
    verdict?: 'confirmed' | 'blocked';
    summary?: string;
}
