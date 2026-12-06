import { decision } from '../parking/fixtures';
import { stoppedRead } from '../read-only-stop-fixture';

/**
 * A pilot whose first stage stopped as a read and that has no candidate: no commit, branch, worktree or pull
 * request. The status move the stage made before its worker ran was read back and verified.
 */
export function stoppedPilot(legacy = false) {
    const x = stoppedRead(legacy);
    x.t.branch = '';
    x.t.progressUpdates = [{ stage: 'understand', target: 'In Progress', at: '2026-10-31T18:55:00Z', result: decision('', { outcome: 'passed', summary: 'Moved', blocker: '', commit: '', prId: 0, resolution: null, receipts: [{ id: 'move', action: 'jira-transition', target: x.t.key, verified: true, uncertain: false, detail: '' }] }) }];
    return x;
}
