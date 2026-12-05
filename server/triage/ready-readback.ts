import { projectGraphql } from '../delivery/board/project-graphql';
import { statusRevisionFields, statusRevisionFrom } from '../delivery/stopped-card/status-revision';
import type { AssignedIssue } from '../../src/shared';
import type { GitHubDelivery } from '../delivery/pipeline/github-delivery';
import { handsOff } from '../delivery/harness/scope';
import { hasTriagePromotion, type PromotionTarget } from '../delivery/intake/backlog-promotion-ledger';
import { hasStatusWriteReceipt } from '../delivery/board/status-write-receipt';
import { issueAssignees } from '../github/identity/issue-assignees';

export async function readTriageReady(delivery: GitHubDelivery, issue: AssignedIssue) {
    const { store, execute } = delivery, state = store.state.coordination;
    const settings = state?.triage, id = issue.observedBacklogPromotion;
    if (!id || !settings || !hasTriagePromotion(store, issue)) return;
    if (!handsOff(store)) {
        await delivery.sessionBridge?.refresh();
        const sessions = delivery.sessionBridge?.forProject(store, issue.key);
        if (sessions?.ownership?.status !== 'clear') return;
    }
    const effect = store.getEffect<PromotionTarget>(id);
    if (!effect || !hasStatusWriteReceipt(effect.receipt, effect.payload, id)) return;
    const { item, field, project, option } = effect.payload;
    const data = await projectGraphql(store, execute, `query OfficeTriageReady($item:ID!){node(id:$item){... on ProjectV2Item{
        isArchived project{id url} content{... on Issue{url}} ${statusRevisionFields}
    }}}`, { item });
    if (data?.node?.isArchived !== false || data.node.project?.id !== project ||
        data.node.project?.url !== store.project.githubProject?.url || data.node.content?.url !== issue.url) return;
    const revision = statusRevisionFrom(data, item, field, effect.receipt);
    if (revision.option !== option || revision.revision !== effect.receipt.revision) return;
    const number = Number(issue.key.slice(3)), live = await delivery.api(`issues/${number}`);
    const owners = issueAssignees(live?.assignees);
    if (live?.number !== number || live?.html_url !== issue.url || live.state !== 'open' || live.pull_request ||
        !owners?.some(login => login.toLowerCase() === settings.assignee.toLowerCase()) ||
        store.state.coordination?.triage !== settings || !hasTriagePromotion(store, issue)) return;
    return owners;
}
