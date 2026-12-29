import { lstatSync } from 'node:fs';
import { resolve } from 'node:path';
import type { StageResult } from '../../../../src/shared';
import { artifact, digest } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import { pathWithin } from '../../pipeline/technical-review/artifacts';

/** Only the worker's own output files and a cited canonical proposal belong to this receipt. */
export function readMarkerEvidence(store: Store, job: string, worker: string, result: Partial<StageResult>, includeComparisons = true) {
    if (!/^[\w-]+$/.test(job) || !/^[\w-]+$/.test(worker) || !result.evidence?.length || result.outcome !== 'passed')
        throw Error('A passed writer result with owned evidence is required');
    const root = resolve(store.dataRoot, 'ticket-work', job);
    const leaf = resolve(root, 'review-writer-' + worker);
    const proposal = resolve(root, 'pr.json');
    const citesProposal = (item: StageResult['evidence'][number]) => item.kind === 'pr' && item.path === proposal;
    const files = result.evidence.map(item => {
        if ((!citesProposal(item) && !pathWithin(leaf, item.path)) || item.commit !== result.commit)
            throw Error('Unowned original writer evidence');
        return artifact(store, item.path);
    });
    if (!result.evidence.some(citesProposal) && lstatSync(proposal, { throwIfNoEntry: false }))
        throw Error('The canonical PR proposal was not cited by the original writer');
    const comparisons = (includeComparisons ? result.expectedReviewInputs ?? [] : []).map(input => {
        if (input.coverage !== 'complete' || !input.producer || !input.path ||
            !pathWithin(leaf, input.path) || !input.expectedSha256)
            throw Error('Incomplete original comparison input');
        const file = artifact(store, input.path);
        if (file.sha256 !== input.expectedSha256) throw Error('Original comparison input digest changed');
        return file;
    });
    const receipt = digest(comparisons.length ? [job, worker, result.commit, files, comparisons] : [job, worker, result.commit, files]);
    return { receipt, files, comparisons };
}

export function markerReceipt(store: Store, job: string, worker: string, result: Partial<StageResult>) {
    try {
        return readMarkerEvidence(store, job, worker, result).receipt;
    } catch {
        // Evidence unavailable at completion cannot be recreated during a later recheck.
        return;
    }
}
