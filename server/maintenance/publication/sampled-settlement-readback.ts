import type { MaintenanceEditorClone, MaintenanceEditorSettlement } from '../../../src/shared';
import type { SampledWatchBinding } from '../../../src/contracts/maintenance-watch';
import { MaintenanceStop } from './maintenance-stop';
import { readSampledJournal } from './sampled-watch-journal';

type Editor = Pick<MaintenanceEditorClone, 'root' | 'identity' | 'sampledWatch' | 'settlements'>;

function refused(): never {
    throw new MaintenanceStop('authority', 'The scheduled editor watch lacks a matching complete receipt; preserve the clone for reconciliation');
}

export function boundSample(binding: SampledWatchBinding, result: MaintenanceEditorSettlement): boolean {
    const receipt = result.sampledWatch;
    return !!receipt && !!receipt.workerId && receipt.version === 2 && receipt.attemptId === binding.attemptId &&
        receipt.cloneId === binding.cloneId && receipt.policyDigest === binding.policyDigest &&
        /^[a-f0-9]{64}$/.test(receipt.journalSha256) && Number.isSafeInteger(receipt.possibleHolders) &&
        receipt.possibleHolders >= 0 && receipt.remainingHolders === 0 &&
        result.settled && result.scans > 0 && result.failedScans === 0 && result.unrecognizedHolders === 0 &&
        result.holdersAtEnd === 0 && result.observations.length === 0 &&
        !result.payloads.some(payload => payload.unreadable) && result.outcome === 'not-observed';
}

/** Only the original watch can supply whole coverage. Subsequent guards extend its evidence in order. */
export function accountedSamples(editor: Pick<Editor, 'sampledWatch' | 'settlements'>): boolean {
    const binding = editor.sampledWatch, rows = editor.settlements;
    return !!binding && !!rows?.length && rows.every((row, index) => boundSample(binding, row) &&
        row.sampledWatch!.workerId === rows[0].sampledWatch!.workerId &&
        (index === 0 ? row.window === 'whole' && row.coverage === 'complete' : row.window === 'partial' && row.coverage === 'incomplete'));
}

export function verifySampleBytes(editor: Editor, result: MaintenanceEditorSettlement) {
    const binding = editor.sampledWatch;
    if (!binding || binding.cloneId !== editor.identity || !boundSample(binding, result)) return refused();
    const journal = readSampledJournal(editor.root, binding, result.sampledWatch!.journalSha256);
    if (!journal.nativeComplete || journal.nativeWorkerId !== result.sampledWatch!.workerId ||
        !journal.coverageWithinBounds || !journal.completedRunningSamples || !journal.baselineComplete || !journal.returnedSamples || !journal.cleanReturned || journal.failedSamples ||
        journal.samples !== result.scans || journal.unknown || journal.remaining.length || journal.possibleHolders !== result.sampledWatch!.possibleHolders)
        return refused();
}

export function latestAccountedSample(editor: Editor): MaintenanceEditorSettlement {
    if (!accountedSamples(editor)) return refused();
    const latest = editor.settlements!.at(-1)!;
    verifySampleBytes(editor, latest);
    return latest;
}
