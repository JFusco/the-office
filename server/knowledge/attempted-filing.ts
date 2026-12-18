import type { Store } from '../store/store';
import { writerSuccessor } from '../github/identity/writer-successor';

/** Only the existing creation can authorize read-back. A prepared intent has sent nothing. */
export function attemptedFiling(store: Store, id: string) {
    const intent = store.getEffect(writerSuccessor(store, 'lesson-issue:' + id));
    return !!intent && !!(intent.dispatchedAt || intent.status === 'verified') &&
        intent.operation === 'github-issue-create' && intent.target === store.project.repository &&
        intent.work.projectId === store.project.id && intent.work.kind === 'retrospective' && intent.work.id === id && intent.attemptId === id;
}
