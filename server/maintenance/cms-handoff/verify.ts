import type { Store } from '../../store/store';
import type { command } from '../../workers/process';
import { digest } from '../../store/readback-evidence';
import { projectPolicy } from '../../office/project-policy';
import { holdReason } from '../../office/project-holds';
import { cmsSourceCoverageProject } from '../../../src/contracts/cms-source-coverage';
import { CmsCaptureRefusal, verifyCmsCapture } from './capture';
import { cmsHandoffSubject, cmsIssueBinding, recordCmsHandoff } from './ledger';
import { readCmsIssueOwner } from './owner';

const maximumOwnerAge = 60_000;

const refuse = (reason: string) => ({ status: 'held' as const, reason });

export async function verifyCmsHandoff(store: Store, selection: { run: number; attempt: number }, execute: typeof command, fenced: () => boolean) {
    const policy = projectPolicy(store.project).cmsSourceHandoff;
    if (!cmsSourceCoverageProject(store.project) || !policy) return refuse('not-enabled');
    const key = 'GH-' + policy.issueNumber;
    const unavailable = () => store.state.paused || store.state.draining || fenced();
    const held = () => holdReason(store.project, key) !== undefined;
    if (unavailable() || held()) return refuse('project-or-issue-held');

    const expectedPolicy = digest(policy);
    let witness: Awaited<ReturnType<typeof verifyCmsCapture>>;
    try {
        witness = await verifyCmsCapture(store, policy, selection, execute);
    } catch (error) {
        return refuse(error instanceof CmsCaptureRefusal ? error.reason : 'capture-invalid');
    }
    const { expiresAt, ...capture } = witness;
    const binding = cmsIssueBinding(store, policy);
    if (unavailable() || held() || digest(projectPolicy(store.project).cmsSourceHandoff ?? null) !== expectedPolicy) return refuse('approval-changed');

    const started = store.clock.now().getTime();
    const monotonicStarted = store.clock.monotonic();
    let owner: Awaited<ReturnType<typeof readCmsIssueOwner>>;
    try {
        owner = await readCmsIssueOwner(store, policy, execute);
    } catch {
        return refuse('issue-unavailable');
    }
    if (!owner) return refuse('assignment-unverified');
    const verifiedAt = store.clock.now();

    return store.transaction(() => {
        if (unavailable() || held() || digest(projectPolicy(store.project).cmsSourceHandoff ?? null) !== expectedPolicy)
            return refuse('approval-changed');
        const committed = store.clock.now().getTime();
        const monotonicCommitted = store.clock.monotonic();
        const readAt = verifiedAt.getTime();
        if (![started, readAt, committed].every(Number.isFinite) || readAt < started || committed < readAt ||
            committed - started > maximumOwnerAge ||
            !Number.isFinite(monotonicStarted) || !Number.isFinite(monotonicCommitted) ||
            monotonicStarted < 0 || monotonicCommitted < monotonicStarted || monotonicCommitted - monotonicStarted > maximumOwnerAge)
            return refuse('assignment-stale');
        if (!(Date.parse(expiresAt) > committed)) return refuse('artifact-unavailable');
        const saved = recordCmsHandoff(store, cmsHandoffSubject(store), {
            binding, issueNumber: policy.issueNumber, issueNode: policy.issueNode, owner, verifiedAt: verifiedAt.toISOString(), capture,
        });
        if (!saved) return refuse('observation-conflict');
        return { status: saved.duplicate ? 'already-recorded' as const : 'recorded' as const,
            issue: key, assignee: saved.observation.owner.login, verifiedAt: saved.observation.verifiedAt };
    });
}
