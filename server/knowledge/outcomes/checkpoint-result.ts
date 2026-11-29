import { readOwnedSessionArtifact } from '../../store/owned-artifact';
import type { Store } from '../../store/store';
import type { WorkTime } from '../../../src/shared';

/** The runtime accepted these exact checkpoint bytes after a supported Codex stop. */
export function acceptedCheckpointResult(store: Store, work: WorkTime, resultSha256: string): boolean {
    if (work.provider !== 'codex' || !work.endedAt || !work.sessionId) return false;
    const read = (name: string, limit: number) => readOwnedSessionArtifact(store.dataRoot, work.id, name, limit);
    const error = read('error.json', 1);
    if (!('reason' in error) || error.reason !== 'missing') return false;
    const completion = read('execution-completion.json', 4096), checkpoint = read('completed-output.json', 256000);
    const recovery = read('output-error.json', 65536);
    if (!('text' in completion) || !('text' in checkpoint) || !('text' in recovery)) return false;
    try {
        const proof = JSON.parse(completion.text), stopped = JSON.parse(recovery.text);
        return proof.workerId === work.id && proof.session === work.sessionId && proof.provider === work.provider
            && proof.resultSha256 === resultSha256 && proof.checkpointSha256 === checkpoint.sha256
            && stopped.recoveredFrom === 'completed-output.json';
    } catch { return false; }
}
