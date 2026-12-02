import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { canonicalDigest } from '../../../github/identity/route-entry';
import { artifact } from '../../../store/readback-evidence';
import type { Store } from '../../../store/store';
import type { TicketJob } from '../../../../src/shared';
import { originalWorkflowEvidence, type NativeRoots } from '../workflow-audit/original-evidence';
import type { WorkflowRecoveryAudit } from '../../../../src/contracts/workflow-recovery-audit';
import { subject } from './decision';

/** Authenticate the retained records classified at decision time. This reads the saved files only. */
export function workerFileDigest(store: Store, job: TicketJob) {
    const workers = store.state.workLog?.filter(w => w.requestId === job.id).sort((a,b) => a.id.localeCompare(b.id)) || [];
    if (!workers.length) throw new Error('Original worker files are missing');
    return canonicalDigest(workers.map(w => {
        const names = ['assignment.json', 'assignment-identity.json', 'capabilities.json', 'provider.json', 'result.json', 'execution-completion.json'];
        return [w.id, ...names.map(name => artifact(store, resolve(store.dataRoot, 'sessions', w.id, name)).sha256)];
    }));
}
export function verifyRetainedWorker(store: Store, job: TicketJob, audit: WorkflowRecoveryAudit, files: string, roots?: NativeRoots) {
    const original = originalWorkflowEvidence(store, job, { repository: subject.repository, target: store.project.target, merge: audit.subject.merge, run: subject.run }, 1, roots);
    if (!('id' in original.worker) || !original.worker.nativeSha256 || !isDeepStrictEqual(original.worker, audit.originalWorker) ||
        workerFileDigest(store, job) !== files) throw new Error('The original worker and classified evidence require Avery’s read-back');
    original.assertCurrent();
}
