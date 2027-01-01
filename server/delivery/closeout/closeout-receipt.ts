import type { StageResult } from '../../../src/shared';

// Legacy workers used descriptive labels. Accept only the known meanings and
// canonical targets; live issue, board, comment and Actions checks still gate reconciliation.
export function closeoutReceipt(result: StageResult, action: string, issueUrl: string, boardUrl: string) {
    const aliases: Record<string, string> = { 'issue-close': 'Verify issue closure', 'issue-comment': 'Create focused issue closeout comment', 'board-status': 'Verify existing board card status' };
    return result.receipts.find(r => r.verified && !r.uncertain && (r.id === action || r.action === action || r.action === aliases[action] && (action === 'issue-comment' ? new RegExp(`^${issueUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}#issuecomment-\\d+$`).test(r.target) : r.target === (action === 'board-status' ? boardUrl : issueUrl))));
}
