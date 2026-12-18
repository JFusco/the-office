import type { HarnessRequest } from '../contracts/work';

export function lessonIssueFeedback(requests: readonly HarnessRequest[], lessonId: string, receiptId?: string, revision?: number) {
  const filings = requests.filter(request => request.action === 'file-lesson-issue' && request.head === lessonId);
  const receiptVisible = !receiptId || filings.some(request => request.id === receiptId);
  const request = receiptVisible ? filings.at(-1) : undefined;
  // Keep pending requests and legacy receipts visible. Only a known earlier failure is stale.
  if (request && (request.status === 'blocked' || request.status === 'interrupted') &&
      revision !== undefined && request.lessonRevision !== undefined && request.lessonRevision < revision) return {};
  switch (request?.status) {
    case 'queued': return { pending: request.lessonReadBackOnly ? 'Waiting to check filing…' : 'Queued to file issue…' };
    case 'working': return { pending: request.lessonReadBackOnly ? 'Checking filing…' : 'Filing issue…' };
    case 'completed': return { pending: 'Waiting for the issue link…' };
    case 'blocked':
    case 'interrupted': return { error: request.detail || 'The Office could not file this issue.' };
    default: return receiptId ? { pending: 'Queued to file issue…' } : {};
  }
}
