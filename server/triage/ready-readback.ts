import type { AssignedIssue } from '../../src/shared';
import type { GitHubDelivery } from '../delivery/pipeline/github-delivery';
import { handsOff } from '../delivery/harness/scope';
import { hasTriagePromotion, type PromotionTarget } from '../delivery/intake/backlog-promotion-ledger';
import { hasStatusWriteReceipt, verifyStatusWrite } from '../delivery/board/status-write-receipt';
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
    if (!effect || !hasStatusWriteReceipt(effect.receipt, effect.payload, id) ||
        !await verifyStatusWrite(store, execute, effect.payload, effect.receipt)) return;
    const number = Number(issue.key.slice(3)), live = await delivery.api(`issues/${number}`);
    const owners = issueAssignees(live?.assignees);
    if (live?.number !== number || live?.html_url !== issue.url || live.state !== 'open' || live.pull_request ||
        !owners?.some(login => login.toLowerCase() === settings.assignee.toLowerCase()) ||
        store.state.coordination?.triage !== settings || !hasTriagePromotion(store, issue)) return;
    return owners;
}
