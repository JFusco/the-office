import type { Store } from '../../store/store';
import { projectPolicy } from '../../office/project-policy';
import { holdReason } from '../../office/project-holds';
import { cmsSourceCoverageProject, type CmsSourceHandoffView } from '../../../src/contracts/cms-source-coverage';
import { cmsHandoffHistory, cmsHandoffSubject, cmsIssueBinding } from './ledger';

export function cmsHandoffView(store: Store): CmsSourceHandoffView | undefined {
    if (!cmsSourceCoverageProject(store.project)) return;
    const policy = projectPolicy(store.project).cmsSourceHandoff;
    if (!policy || holdReason(store.project, 'GH-' + policy.issueNumber) !== undefined) return;
    const subject = cmsHandoffSubject(store), binding = cmsIssueBinding(store, policy);
    const observations = cmsHandoffHistory(store, subject)
        .filter(row => row.binding === binding && row.issueNumber === policy.issueNumber && row.issueNode === policy.issueNode)
        .sort((first, second) => first.verifiedAt.localeCompare(second.verifiedAt));
    const latest = observations.at(-1);
    if (!latest) return;
    return {
        issue: { number: policy.issueNumber, url: `https://github.com/${store.project.repository}/issues/${policy.issueNumber}` },
        assignee: latest.owner.login,
        verifiedAt: latest.verifiedAt,
        observedAt: observations.map(row => row.capture.registeredCapturedAt).sort(),
    };
}
