import type { MaintenanceEditorClone } from '../../../src/shared';
import type { Store } from '../../store/store';
import { readVerificationPolicy } from '../verification/policy';
import { createProcessWitness, openDarwinTransport } from './process-generation';

/** Reopen the protected manifest on each observer launch, including a new guard after recovery. */
export function sampledWitnessFactory(store: Store, editor: Pick<MaintenanceEditorClone, 'identity' | 'base' | 'sampledWatch'>,
    open = openDarwinTransport) {
    return () => createProcessWitness(() => {
        const binding = editor.sampledWatch;
        if (!binding || binding.cloneId !== editor.identity) throw new Error('The process witness lacks its clone binding');
        const policy = readVerificationPolicy(store.dataRoot, binding.policyDigest, editor.base, [store.project.repo]);
        if (!policy.editorWatch) throw new Error('The original verification policy did not select a metadata witness');
        return open(policy.editorWatch);
    });
}
