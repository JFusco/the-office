import type { StageResult } from '../../../../src/shared';

/** Keep private reviewer prose in the sealed result. */
export function safeReviewHistory(result: StageResult): StageResult {
    return { ...structuredClone(result), summary: `Technical review verdict: ${result.outcome}.`, blocker: '',
        evidence: result.evidence.map(item => ({ ...item, summary: '', url: '', environment: '' })),
        findings: result.findings.map(item => ({ ...item, summary: '', expected: '', actual: '' })),
        receipts: result.receipts.map(item => ({ ...item, detail: '' })) };
}
