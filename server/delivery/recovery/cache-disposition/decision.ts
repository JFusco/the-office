import type { WorkflowCacheDisposition } from '../../../../src/contracts/workflow-cache-disposition';

export const subject = {
    project: 'accessibility-standards', repository: 'JFusco/accessibility-standards', key: 'GH-39',
    job: '4b7bb706-8b6e-4315-8906-a99648cdc197', pr: 37, run: 46347775605,
} as const;
export const cache = 'historical-cli-or-cache-root-unconfirmed';
export const decision = { decisionBy: 'Joe', decisionDate: '2026-12-02', appliedBy: 'Avery',
    summary: 'Issue delivered. Original cache write unknown. Joe accepted ending the investigation.' } as const;

export interface CacheDecision {
    audit: string;
    stopAt: string;
    jobDigest: string;
    inventoryDigest: string;
    filesDigest: string;
    /** Retained evidence covered by the decision-time inventory, including every outstanding cache read. */
    cacheRuns: readonly number[];
}

// December 2 release backup and original complete read-back (71c4193e). One call read BOTH run logs.
// Supplied successor ZIP facts await Avery's validation. Only an independently validated change can narrow this list.
export function approvedDecision(): CacheDecision {
    return { audit: 'dfe3099967cb1a09ad6769844a49aa2d57cea184f03e11f985af32f216fa6960',
        stopAt: '2026-11-30T04:08:52.370Z', jobDigest: '905136a775a50ec5802f6f94ea529155d9dcde33fa3fb7378a291316a5e83f2b',
        inventoryDigest: '7d54e55f9ea0e4f74049fc4fa64f95241178b4be998aae5f7060fdf28682233a', filesDigest: '9710b126108c2fc37a7fa9a40a88e67e822ccfde3de01f5110d406cfd8e0bdad', cacheRuns: [subject.run, 46347855032] };
}

export function matchesDecision(receipt: WorkflowCacheDisposition, authority: CacheDecision, mergeCommit: string | undefined) {
    const { delivery } = receipt, root = 'https://github.com/' + subject.repository;
    return receipt.version === 1 && receipt.project === subject.project && receipt.repository === subject.repository &&
        receipt.key === subject.key && receipt.job === subject.job && receipt.run === subject.run && receipt.cache === cache &&
        receipt.audit === authority.audit && receipt.stopAt === authority.stopAt && receipt.jobDigest === authority.jobDigest &&
        receipt.inventoryDigest === authority.inventoryDigest && receipt.summary === decision.summary &&
        receipt.decisionBy === decision.decisionBy && receipt.decisionDate === decision.decisionDate &&
        receipt.appliedBy === decision.appliedBy && Number.isFinite(Date.parse(receipt.appliedAt)) &&
        !!delivery && delivery.issue === root + '/issues/' + subject.key.slice(3) && delivery.pull === root + '/pull/' + subject.pr &&
        delivery.merge === mergeCommit &&
        [delivery.merge, delivery.project, delivery.item, delivery.field, delivery.done].every(id => typeof id === 'string' && id.trim().length > 0);
}
