import { createHash } from 'node:crypto';
import type { Store } from '../store/store';

/** Only persisted PM notes attributable to an answered human request carry human input provenance. */
export function deliveryHumanInputs(store: Store, ticket: string) {
    return store.state.projectNotes.filter(note => note.ticket === ticket).flatMap(note => {
        const request = store.state.messages.find(m => m.id === note.requestId);
        if (!request || request.from !== 'human' || request.to !== 'pm' || request.ticket !== ticket || request.status !== 'answered' || request.error || request.contextProject && request.contextProject !== store.project.id) return [];
        const answers = store.state.messages.filter(m => m.requestId === request.id && m.from === 'pm' && m.status === 'answered' && !m.error && m.ticket === ticket && m.receipts.every(r => r.verified && !r.uncertain));
        if (!answers.length) return [];
        return [{ noteId: note.id, requestId: request.id, projectId: store.project.id, ticket, human: request.body, summary: note.summary, detail: note.detail, createdAt: note.createdAt }];
    });
}
export function deliveryInputSha256(store: Store, ticket: string) {
    const inputs = deliveryHumanInputs(store, ticket), binding = store.state.coordination?.jobs?.find(j => j.key === ticket && j.status !== 'cancelled')?.featureBinding;
    return createHash('sha256').update(JSON.stringify(binding ? [inputs, binding] : inputs)).digest('hex');
}
