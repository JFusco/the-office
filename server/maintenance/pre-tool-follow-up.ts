import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { MaintenanceRun, MaintenanceResult, Receipt } from '../../src/shared';
import type { Store } from '../store/store';
import { sanitizeObject } from '../office/security';
import { terminationObservation } from '../store/readback-evidence';
import { retainedCommandPairs } from './pre-tool-command-inventory';
import { retainedCodexTurn, type OriginalMaintenanceWorker } from './pre-tool-vendor-proof';
import type { VendorReadbackFiles } from './vendor-readback-files';

function must(condition: unknown): asserts condition {
    if (!condition) throw new Error('The original follow-up did not have an independently verifiable accepted result');
}

export function proveOriginalFollowUp(store: Store, run: MaintenanceRun, attempt: OriginalMaintenanceWorker, root: string, files: VendorReadbackFiles) {
    const { worker, dir, json } = attempt;
    for (const name of ['error.json', 'output-error.json']) files.absent(store.dataRoot, resolve(dir, name));
    const saved = json('result.json'), receipt = json('execution-completion.json').value, checkpoint = json('completed-output.json');
    const steps = run.steps.filter(step => step.stage !== 'maintenance-readback');
    must(steps.length === 1 && steps[0].stage === 'follow-up' && steps[0].role === 'pm' &&
        Date.parse(steps[0].at) >= Date.parse(worker.endedAt) && Date.parse(steps[0].at) <= Date.parse(run.endedAt));
    const runArtifact = files.json(store.dataRoot, resolve(store.dataRoot, 'runs', run.id, '1-follow-up.json'));
    const result = steps[0].result satisfies MaintenanceResult;
    must(result.outcome === 'passed' && Array.isArray(result.candidates) && result.candidates.length === 0 &&
        Array.isArray(result.receipts) && result.receipts.length === 2 &&
        result.receipts.every(row => row.verified === true && row.uncertain === false));
    must(receipt.workerId === worker.id && receipt.session === worker.sessionId && receipt.provider === 'codex' &&
        receipt.resultSha256 === saved.sha256 && (!Object.hasOwn(receipt, 'checkpointSha256') || receipt.checkpointSha256 === checkpoint.sha256));
    must(saved.value.session === worker.sessionId && saved.value.provider === 'codex' &&
        isDeepStrictEqual(saved.value.result, result) && isDeepStrictEqual(runArtifact.value, result) &&
        isDeepStrictEqual(sanitizeObject(checkpoint.value), result));
    const turn = retainedCodexTurn(store, attempt, root, files);
    must(!turn.terminal.payload.error && typeof turn.terminal.payload.last_agent_message === 'string' &&
        isDeepStrictEqual(sanitizeObject(JSON.parse(turn.terminal.payload.last_agent_message)), result));
    const pairs = retainedCommandPairs(turn.interior, store.project.repo, worker.sessionId, turn.terminal.payload.turn_id);
    const priorReadbacks: Receipt[] = run.steps.filter(step => step.stage === 'maintenance-readback').flatMap(step => step.result.receipts);
    must(priorReadbacks.length < 512);
    const assertTerminated = () => { terminationObservation(store, worker); turn.assertLocator(); };
    assertTerminated();
    return { pairs, receipts: result.receipts, priorReadbacks, assertTerminated };
}
