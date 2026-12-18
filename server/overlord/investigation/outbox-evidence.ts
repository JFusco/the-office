import type { HumanAction } from '../../../src/shared';
import { dueLessonDecisions, LESSON_DIGEST } from '../../../src/conversations/lesson-digest';
import { currentOutbox } from '../../conversations/current-outbox';
import type { Store } from '../../store/store';
import { publicText } from '../cases/replay';
import { digest } from '../repair-case';

/** The journal binds the action without retaining conversation text or owner instructions. */
export function bindAction(store: Store, a: HumanAction) {
    const decisions = a.id === LESSON_DIGEST ? dueLessonDecisions(store.state, store.clock.now()).map(d => d.id).sort() : undefined;
    const day = store.state.coordination?.time?.entries.find(e => 'time:' + e.id === a.id);
    const publication = day && digest([day.id, day.key, day.revision || 1, day.seconds]);
    return { revision: digest([a.id, a.role, a.title, a.ticket, a.detail, a.nextAction, decisions, publication]),
        ...(decisions && { decisions }), ...(publication && { publication }) };
}
export type ActionBinding = ReturnType<typeof bindAction>;

export const outboxText = (value?: string) => publicText(value?.replace(/(?:\b[a-z][\w+.-]*:\/\/|\bwww\.|\bmailto:|\/\/)\S+/gi, '[link]'));

export function actionFields(action: HumanAction) {
    return { title: outboxText(action.title), ticket: outboxText(action.ticket), role: action.role,
        detail: /^(question|message):/.test(action.id) || action.ownerSteps ? undefined : outboxText(action.detail),
        next: outboxText(action.nextAction) };
}

/** Re-read the current local action only for this private session. Never include messages, links or owner steps. */
export function actionContext(store: Store, id: string, binding?: ActionBinding) {
    if (!binding) return;
    const action = currentOutbox(store).find(a => a.id === id && a.status === 'open');
    if (!action || bindAction(store, action).revision !== binding.revision)
        return { status: 'No matching open action. Check for original proof. Do not infer completion or request a write.' };
    return { status: action.status, ...actionFields(action) };
}
