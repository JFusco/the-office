import { OWNER } from '../contracts/people';

/** A recorded action that asks for the issue card to be moved: only Joe moves a card. */
const CARD_MOVE = /^(?:After [^.]*?,\s*)?(?:move|return) (?:the|this issue|this) card\b/i;

/** The owner of a recorded action: Joe for a card move, otherwise `fallback`. */
export function actionOwner(action: string): string | undefined;
export function actionOwner(action: string, fallback: string): string;
export function actionOwner(action: string, fallback?: string) {
    return CARD_MOVE.test(action.trim()) ? OWNER.name : fallback;
}
