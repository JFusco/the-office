import historicalProject from '../../../src/contracts/historical-project.json' with { type: 'json' };
import historicalInstallation from '../../office/historical-installation.json' with { type: 'json' };
import type { Store } from '../../store/store';

const copyOperation = 'jira-copy-preserved-implementation';

export function isCopyOperation(operation: string) {
    return operation === copyOperation || operation === historicalInstallation.copyOperation;
}

/** Reuse the original intent on any project that already has one, including uncertain writes. */
export function copyIdentity(store: Pick<Store, 'project' | 'getEffect'>, requestId: string) {
    const originalId = historicalInstallation.copyEffectPrefix + requestId;
    const id = 'jira-implementation-copy:' + requestId;
    const original = store.getEffect(originalId);
    if (original && store.getEffect(id)) throw new Error('Two copy intents exist for this request; reconcile their receipts');
    if (original || store.project.id === historicalProject.id)
        return { id: originalId, operation: historicalInstallation.copyOperation };
    return { id, operation: copyOperation };
}
