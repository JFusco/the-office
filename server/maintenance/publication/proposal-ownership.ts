import type { Store } from '../../store/store';
import type { command } from '../../workers/process';
import { activeEffectId } from '../../delivery/harness/effect';
import { savedAuthor } from '../../github/identity/office-authors';
import { assignMaintenanceIssue } from './assign-maintenance-issue';
import type { VerifiedIssue } from './create-issue';
import { verifiedIssueCreate, type VerifiedCreate } from './verified-issue-create';
import { maintenanceEffectBase, ownershipRefusal, type MaintenanceOwner } from './maintenance-effect';

/** End only an unsent assignment from the reconciled run that verified this exact create. */
async function retireUnsentPredecessor(store: Store, execute: typeof command, owner: MaintenanceOwner, created: VerifiedCreate, issue: VerifiedIssue, human: string) {
    if (owner.run.id === created.work.id) return;
    const base = maintenanceEffectBase(created.work.id, owner.subject, `assign-unowned:${issue.number}`);
    const id = activeEffectId(store, base);
    if (store.getEffect(id)?.status !== 'prepared') return;
    const live = JSON.parse(await execute('gh', ['api', `repos/${store.project.repository}/issues/${issue.number}`], { cwd: store.project.repo, readOnly: true, timeout: 60000 }));
    if (live?.number !== issue.number || live.html_url !== issue.url || live.node_id !== issue.nodeId || live.user?.login !== savedAuthor(created) || live.pull_request || live.state !== 'open')
        throw new Error('The original maintenance issue or its create writer changed');
    store.transaction(() => {
        const prior = store.getEffect<{ assignees: string[] }>(id);
        if (prior?.status !== 'prepared') return;
        const state = prior.expectedState as { nodeId?: string; subject?: string; createAuthor?: string } | null;
        const oldRun = store.state.maintenance?.runs.find(run => run.id === created.work.id);
        const refusal = ownershipRefusal(store, { ...owner, issue: issue.number });
        if (refusal || oldRun?.status !== 'reconciled' || store.activeClaims().some(claim => claim.work.id === created.work.id) ||
            prior.dispatchedAt || prior.work.kind !== 'maintenance' || prior.work.projectId !== store.project.id ||
            prior.work.id !== created.work.id || prior.attemptId !== created.work.id || prior.operation !== 'github-issue-assign' ||
            prior.target !== issue.url || prior.authorization !== 'office-harness' || prior.payload.assignees?.length !== 1 ||
            prior.payload.assignees[0] !== human || state?.nodeId !== issue.nodeId || state.subject !== owner.subject || state.createAuthor !== savedAuthor(created))
            throw new Error(refusal || 'An earlier prepared assignment still needs reconciliation');
        store.updateEffect(id, 'prepared', effect => {
            effect.status = 'rejected';
            effect.error = 'Original maintenance run reconciled before its assignment was sent';
        });
    });
}

/** Only a verified separate-create record grants CMS permission to assign an empty issue, including after a restart. */
export async function ensureProposalOwnership(store: Store, execute: typeof command, owner: MaintenanceOwner, issue: VerifiedIssue, key: string): Promise<void> {
    if (owner.subject !== key) throw new Error('The maintenance candidate key changed');
    const record = verifiedIssueCreate(store, key, key, issue);
    if (!record?.payload.assignAfterCreate) return;
    const human = record.payload.assignee;
    await retireUnsentPredecessor(store, execute, owner, record, issue, human);
    await assignMaintenanceIssue(store, execute, owner, issue, human, savedAuthor(record));
}
