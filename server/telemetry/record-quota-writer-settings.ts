import type { RunAccounting } from '../../src/contracts/telemetry';
import { digest } from '../store/readback-evidence';
import type { Store } from '../store/store';
import { QuotaAttribution } from './quota-writer-attribution';

/** Commit billed evidence and verified settings together. A failed attribution still retains the billing evidence. */
export async function recordQuotaWriterSettings(store: Store, id: string, home: string, accounting: RunAccounting) {
    const worker = store.state.workLog?.find(w => w.id === id);
    if (!worker?.quotaWriter || worker.executionStatus !== 'completed') {
        store.recordRunEvidence(id,accounting);
        return;
    }
    const before = digest(worker);
    try {
        const proof = await QuotaAttribution.read({...worker,accounting},home);
        const sha = digest(proof.receipt);
        store.transaction(() => {
            if (worker !== store.state.workLog?.find(w => w.id === id) || digest(worker) !== before || !proof.current() ||
                worker.quotaSettingsSha256 && worker.quotaSettingsSha256 !== sha)
                throw new Error('The original quota writer evidence changed before recording its settings');
            const recorded = store.recordRunEvidence(id,accounting);
            if (recorded !== 'accepted' && recorded !== 'unchanged') return;
            worker.quotaSettingsSha256 = sha;
            worker.observedModel = proof.receipt.model;
            worker.observedEffort = proof.receipt.effort;
        });
    } catch (error) {
        store.recordRunEvidence(id,accounting);
        throw error;
    }
}
