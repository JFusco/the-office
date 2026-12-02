import { isDeepStrictEqual } from 'node:util';
import type { StageResult, TicketJob } from '../../../src/shared';
import { readOwnedSessionArtifact } from '../../store/owned-artifact';
import type { Store } from '../../store/store';
import { completedExecution } from '../../workers/worker-completion';

/** Check the runtime's accepted output and assignment before trusting a returned prerequisite. */
export function originalRefusalResult(store: Store, job: TicketJob, id: string, result: StageResult) {
    const worker = store.state.workLog?.find(work => work.id === id);
    if (!worker || !completedExecution(store, worker)) return false;
    const saved = readOwnedSessionArtifact(store.dataRoot, id, 'result.json', 1048576);
    const assignment = readOwnedSessionArtifact(store.dataRoot, id, 'assignment.json', 65536);
    if (!('text' in saved) || !('text' in assignment)) return false;
    try {
        const binding = JSON.parse(assignment.text), output = JSON.parse(saved.text);
        return binding.id === id && binding.claimId === worker.claimId && binding.stage === worker.stage &&
            binding.role === worker.role && binding.lane === worker.lane && binding.scope?.worktree === job.worktree &&
            binding.work?.kind === 'delivery' && binding.work.id === job.id && binding.work.projectId === store.project.id &&
            output.provider === worker.provider && output.session === worker.sessionId && isDeepStrictEqual(output.result, result);
    } catch { return false; }
}
