import { proposal, proposalEvidence } from './supplemental-files';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { readArtifact, rootArtifact } from '../../../store/readback-evidence';
import { pairedSelection, regressionCases } from './paired-selection';
import { testCommand } from './paired-reporter';
import { verifiedCases } from './case-results';
import type { Candidate } from './candidate';
import type { Store } from '../../../store/store';
import type { StageResult } from '../../../../src/shared';

export function testInputs(cwd: string, files: string[]) {
    return files.map(file => ({ file, sha256: rootArtifact(cwd, resolve(cwd, file)).sha256 }));
}

/** Preserve the two historical artifact identities, in order. Never mix receipt generations. */
export function pairedEvidence(store: Store, root: string, result: StageResult, input: Candidate) {
    const cases = regressionCases(result);
    const receipts = ['before', 'after'].map(side => {
        const { file, bytes } = readArtifact(store, resolve(root, side + '.json'));
        const log = JSON.parse(bytes.toString());
        if (log.sha !== (side === 'before' ? input.base : input.after) || log.exit !== 0 || !isDeepStrictEqual(log.cases, cases))
            throw Error('Invalid paired test receipt');
        return { file, log, side };
    });
    const evidence = receipts.map(row => row.file);
    if (receipts.every(({ log }) => log.version === undefined)) return { files: evidence, supplemental: false };
    if (receipts.some(({ log }) => log.version !== 2)) throw Error('Paired assignment or test inputs changed');
    const files = proposal(result, input.head);
    const selection = files?.selection ?? pairedSelection(result, input.head);
    for (const { log, side } of receipts) {
        if (log.side !== side || log.candidate !== input.candidate || log.head !== input.head ||
            log.runner !== selection.runner || !isDeepStrictEqual(log.command, testCommand(selection)) ||
            !Array.isArray(log.inputs) || (files ? !isDeepStrictEqual(log.inputs, files.inputs) || !log.runtime || !log.packageManager ||
                files.body.node && log.runtime !== 'v' + files.body.node :
                log.inputs.length !== selection.files.length ||
                selection.files.some((file, index) => log.inputs[index]?.file !== file || !/^[a-f0-9]{64}$/.test(log.inputs[index]?.sha256))) ||
            !isDeepStrictEqual(log.inputs, receipts[0].log.inputs)) throw Error('Paired assignment or test inputs changed');
        verifiedCases(selection, log.observed);
    }
    if (!isDeepStrictEqual(receipts[0].log.observed, receipts[1].log.observed))
        throw Error('Paired regression case metadata changed between revisions');
    if (files) evidence.push(proposalEvidence(root, files));
    return { files: evidence, supplemental: !!files };
}
