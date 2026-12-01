import type { EffectIntent } from '../../../src/shared';
import { activeEffectId } from '../../delivery/harness/effect';
import { assignUnownedIssue } from '../../github/assign-unowned-issue';
import { issueAssignees } from '../../github/identity/issue-assignees';
import type { Store } from '../../store/store';
import type { command } from '../../workers/process';
import { maintenanceEffectBase, ownershipRefusal, type MaintenanceOwner } from './maintenance-effect';

interface BoundIssue { number: number; url: string; nodeId: string }
const assignmentBase = (run: string, subject: string, number: number) => maintenanceEffectBase(run, subject, `assign-unowned:${number}`);

export async function assignMaintenanceIssue(store: Store, execute: typeof command, owner: MaintenanceOwner, issue: BoundIssue, human: string, createAuthor?: string): Promise<string[]> {
    if (!Number.isSafeInteger(issue.number) || issue.number < 1 || !issue.nodeId || !human || issue.url !== `https://github.com/${store.project.repository}/issues/${issue.number}`)
        throw new Error('Maintenance assignment lacks its canonical issue or authorized human');
    const bound = { ...owner, issue: issue.number };
    const id = activeEffectId(store, assignmentBase(owner.run.id, owner.subject, issue.number));
    const guard = () => {
        const refusal = ownershipRefusal(store, bound, !store.getEffect(id)?.dispatchedAt);
        if (refusal || store.state.draining) throw new Error(refusal || 'Office is draining');
    };
    return assignUnownedIssue(store, execute, issue.number, guard, undefined, human, undefined, {
        id,
        work: { projectId: store.project.id, kind: 'maintenance', id: owner.run.id },
        nodeId: issue.nodeId, subject: owner.subject, createAuthor,
    });
}

/** A stopped CMS or Brain run reads only its own attempted additive assignment. */
export async function readBackMaintenanceAssignment(store: Store, execute: typeof command, intent: Readonly<EffectIntent>): Promise<{ verified: boolean; receipt: unknown }> {
    const absent = { verified: false, receipt: null };
    const binding = intent.expectedState as { nodeId?: string; subject?: string; createAuthor?: string } | null;
    const human = (intent.payload as { assignees?: string[] })?.assignees;
    const number = Number(intent.target.split('/').at(-1));
    if (!binding?.subject || !binding.nodeId || !Array.isArray(human) || human.length !== 1 || !human[0] ||
        intent.authorization !== 'office-harness' || intent.operation !== 'github-issue-assign' || intent.work.kind !== 'maintenance' ||
        intent.work.projectId !== store.project.id || intent.attemptId !== intent.work.id ||
        !Number.isSafeInteger(number) || number < 1 || intent.target !== `https://github.com/${store.project.repository}/issues/${number}` ||
        intent.id !== activeEffectId(store, assignmentBase(intent.work.id, binding.subject, number))) return absent;
    const row = JSON.parse(await execute('gh', ['api', `repos/${store.project.repository}/issues/${number}`], { cwd: store.project.repo, readOnly: true, timeout: 60000 }));
    const owners = issueAssignees(row?.assignees);
    if (row?.number !== number || row.html_url !== intent.target || row.node_id !== binding.nodeId || row.state !== 'open' || row.pull_request ||
        binding.createAuthor && row.user?.login !== binding.createAuthor || !owners?.some(login => login.toLowerCase() === human[0].toLowerCase())) return absent;
    return { verified: true, receipt: { assignees: owners } };
}
