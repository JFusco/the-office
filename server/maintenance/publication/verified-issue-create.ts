import type { EffectIntent } from '../../../src/shared';
import { activeEffectId } from '../../delivery/harness/effect';
import type { Store } from '../../store/store';
import type { CreatePayload, CreatedIssue, VerifiedIssue } from './create-issue';
import { maintenanceEffectBase } from './maintenance-effect';

export type VerifiedCreate = Omit<EffectIntent<CreatePayload>, 'receipt'> & { receipt: CreatedIssue };

/** Retrieve the original verified creation, including when another CMS run adopted the same issue. */
export function verifiedIssueCreate(store: Store, subject: string, key: string, issue: Omit<VerifiedIssue, 'title'>): VerifiedCreate | undefined {
    const rows = store.db.prepare(`SELECT body FROM effects WHERE status = 'verified' AND json_extract(body,'$.work.kind') = 'maintenance'
        AND json_extract(body,'$.work.projectId') = ? AND json_extract(body,'$.operation') = 'github-issue-create'
        AND json_extract(body,'$.payload.key') = ?`).all(store.project.id, key) as { body: string }[];
    const records: VerifiedCreate[] = rows.map(row => JSON.parse(row.body));
    if (issue.adopted && !records.length && !issue.effectId) {
        const earlier = store.state.maintenance?.runs.some(run => run.publication?.candidates.some(candidate =>
            candidate.key === key && candidate.issue && !candidate.issue.adopted));
        if (!earlier) return;
    }
    const [record] = records;
    if (records.length !== 1 || record.authorization !== 'office-harness' || record.attemptId !== record.work.id ||
        record.target !== `${store.project.repository}#maintenance-issue-${key}` ||
        record.id !== activeEffectId(store, maintenanceEffectBase(record.work.id, subject, 'issue-create')) ||
        (issue.adopted ? !!issue.effectId : record.id !== issue.effectId) ||
        !Number.isSafeInteger(issue.number) || issue.number < 1 || !issue.nodeId ||
        issue.url !== `https://github.com/${store.project.repository}/issues/${issue.number}` ||
        record.receipt?.number !== issue.number || record.receipt.url !== issue.url || record.receipt.nodeId !== issue.nodeId ||
        (record.payload.assignAfterCreate ? !record.payload.assignee : !Array.isArray(record.payload.assignees)))
        throw new Error('The maintenance create does not uniquely authorize assignment on the recorded issue');
    return record;
}
