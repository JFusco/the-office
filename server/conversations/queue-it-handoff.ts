import { itHandoffId, itHandoffSource } from '../../src/conversations/it-handoff';
import type { TeamMessage } from '../../src/shared';
import type { Store } from '../store/store';

/** The same identity holds for a fresh handoff and an operator-admitted historical one. */
export function existingItHandoff(store: Store, original: TeamMessage, answer: TeamMessage): TeamMessage | undefined {
    const matches = store.state.messages.filter(message => message.id === itHandoffId(original.id));
    if (!matches.length) return;
    const [child] = matches;
    const source = itHandoffSource(store.state, child);
    if (matches.length !== 1 || source?.original !== original || source.answer !== answer)
        throw new Error('Ellis handoff identity does not match the saved answer');
    return child;
}

export function queueItHandoff(store: Store, original: TeamMessage, answer: TeamMessage): TeamMessage {
    return store.transaction(() => {
        const existing = existingItHandoff(store, original, answer);
        if (existing) return existing;
        const id = itHandoffId(original.id), at = store.clock.now().toISOString();
        const child: TeamMessage = {
            id, requestId: id, itHandoff: { projectId: store.project.id, originalId: original.id, answerId: answer.id },
            from: 'pm', to: 'it', ticket: original.ticket, body: original.body, actionId: '',
            status: 'queued', createdAt: at, sessionId: '', recheck: false, error: '', recipients: [], receipts: [],
        };
        if (!itHandoffSource(store.state, child)) throw new Error('Ellis handoff requires Morgan’s completed answer');
        store.state.messages.push(child);
        store.state.lastHandoff = { at, from: 'pm', to: 'it', ticket: original.ticket || 'Team message' };
        store.emit('message-handoff', 'Morgan’s saved answer and operational follow-up are queued for Ellis.', 'it', original.ticket);
        return child;
    });
}
