import { itQuestionThread } from '../../../src/conversations/it-request';
import { LESSON_DIGEST } from '../../../src/conversations/lesson-digest';
import { conversationResolved } from '../../conversations/outbox';
import { settledSlackReadback } from '../../conversations/slack/settled-readback';
import type { Store } from '../../store/store';
import { digest } from '../repair-case';
import type { ActionBinding } from './outbox-evidence';

function decided(store: Store, decision: string) {
    const { state } = store;
    const record = state.knowledge?.lessons.find(l => 'lesson-issue:' + l.id === decision)?.repositoryInstruction;
    if (record) return record.status === 'declined' || record.status === 'filed' && !!record.issueUrl && !record.lanePending;
    const proposals = state.officeKnowledge?.proposals ?? state.knowledge?.officeProposals;
    return proposals?.some(p => 'office-lesson:' + p.id === decision && ['accepted', 'declined'].includes(p.status));
}

/** Keep the original obligations separate from the revision of the currently visible digest. */
export function pendingDecisions(store: Store, prior?: string[], current?: string[]) {
    if (!prior?.length) return current;
    return [...new Set([...prior.filter(id => !decided(store, id)), ...(current ?? [])])].sort();
}

/** Unknown sources and changed time revisions require independent proof.
 * Keep reading their records on every wake without dispatching models to a missing action. */
export function canRecheck(store: Store, id: string, binding: ActionBinding) {
    if (id.startsWith('time:')) {
        const day = store.state.coordination?.time?.entries.find(e => 'time:' + e.id === id);
        return !!day && binding.publication === digest([day.id, day.key, day.revision || 1, day.seconds]);
    }
    return /^(question|message|candidate-cleanup):/.test(id) ||
        [LESSON_DIGEST, 'github', 'azure', 'assignment-listener', 'intake'].includes(id);
}

/** An outbox projection can become resolved while an action is hidden or deferred.
 * Read only the original domain's saved disposition. Unsupported sources stay unconfirmed. */
export function disposition(store: Store, id: string, binding?: ActionBinding, decisions = binding?.decisions) {
    const { state, project } = store;
    const coordination = state.coordination;
    if (id === LESSON_DIGEST) return !!decisions?.length && decisions.every(decision => decided(store, decision));
    if (id.startsWith('time:')) {
        const ledger = coordination?.time;
        const day = ledger?.entries.find(e => 'time:' + e.id === id);
        if (!day || day.status !== 'posted' || binding?.publication !== digest([day.id, day.key, day.revision || 1, day.seconds])) return false;
        const latest = ledger?.publications?.slice().reverse().find(p => p.projectId === project.id && p.key === day.key &&
            p.covered.some(c => c.id === day.id && c.revision === (day.revision || 1) && c.seconds === day.seconds));
        return latest?.status === 'verified';
    }
    if (id.startsWith('candidate-cleanup:')) return coordination?.jobs?.find(j =>
        'candidate-cleanup:' + j.id === id)?.candidateCleanup?.status === 'done';
    if (!/^(question|message):/.test(id)) return false;
    const messages = state.messages.filter(m => !m.contextProject || m.contextProject === project.id);
    const source = messages.find(m => id === 'question:' + m.id || id === 'message:' + m.id);
    if (!source) return false;
    const scoped = { ...state, project, messages };
    if (id.startsWith('message:')) return conversationResolved(scoped, source) || settledSlackReadback(scoped, source);
    if (source.from === 'it') return itQuestionThread(scoped, id)?.request.status === 'answered';
    return !!source.question && messages.some(m => m.from === 'human' && m.ticket === source.ticket &&
        m.actionId === id && m.status === 'answered' && !m.error && m.receipts.every(r => r.verified && !r.uncertain));
}
