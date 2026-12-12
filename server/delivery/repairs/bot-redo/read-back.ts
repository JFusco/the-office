import { rebaseComment } from './dependabot-rebase';
import { checkedBox } from './pin-courier-rebase';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { RedoPayload } from './ledger';

/** Read-only: the provider's own evidence that this exact request happened, or null. Used at dispatch and on reconciliation. */
/** `author` is the redo Effect's saved writer (`office-authors.ts`): the historical operator for a legacy request. */
export async function readBackRedo(delivery: GitHubDelivery, payload: RedoPayload, receipt: unknown, dispatchedAt: string, author?: string): Promise<{ id: number; url: string } | { head: string } | null> {
    if (payload.route === 'dependabot-rebase') return rebaseComment(delivery, payload, receipt, author);
    if (payload.route === 'renovate-checkbox') return checkedBox(delivery, payload);
    return null;
}
