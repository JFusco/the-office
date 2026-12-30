import type { LocalQAStop } from '../../../../src/contracts/work';

/** Only the harness's own facts reach the outbox or card. The output may contain instructions or credentials. */
export function pairedQASummary(stop: LocalQAStop) {
    const step = stop.step === 'install' ? 'Dependency installation' : 'Tests';
    const reason = {
        failed: 'failed' + (stop.exit ? ' (exit ' + stop.exit + ')' : ''),
        interrupted: 'interrupted' + (stop.signal ? ' (' + stop.signal + ')' : ''),
        timeout: 'timed out',
        'surviving-helpers': 'stopped because helpers outlived the runner',
        incomplete: 'lacked a passing positive case or negative control',
        unavailable: 'failed to start',
    }[stop.outcome];
    return step + ' ' + reason + ' ' + stop.side + ' the major upgrade';
}

export class PairedQAError extends Error {
    constructor(readonly evidence: LocalQAStop) {
        super(pairedQASummary(evidence) + '. Inspect the saved local QA diagnostics before running again.');
    }
}
