import { isDeepStrictEqual } from 'node:util';
import { withGitHubSource } from '../../github/call-scope';
import { reconcileGitHubWrite } from '../../github/identity/write-boundary';
import type { Store } from '../../store/store';
import type { EffectIntent } from '../../../src/shared';
import { projectCards, type Execute, type ProjectCard } from '../board/project-graphql';
import { activeEffectId } from '../harness/effect';

/** How long a card add whose read-back did not verify waits before its board is read again. */
export const CARD_ADD_RETRY_MS = 15 * 60 * 1000;

/** When each card add was last read, per store, in this process only: a restart reads on the first poll. */
const lastRead = new WeakMap<object, Map<string, number>>();

/** The GitHub source of a card add whose adoption or alert record has finished its own work; otherwise nothing. */
function finishedOwner(store: Store, attemptId: string): 'bot-adoption' | 'alerts' | undefined {
    const c = store.state.coordination;
    if (c?.adoptions?.some(record => record.id === attemptId && (['adopted', 'withdrawn'].includes(record.status) ||
        !!record.majorAdmission && ['blocked', 'refused'].includes(record.status)))) return 'bot-adoption';
    if (c?.alertIssues?.some(record => record.id === attemptId && ['tracked', 'resolved'].includes(record.status))) return 'alerts';
}

/** The board and issue of an uncertain card add exactly as `ensureReviewCards` or `ensurePickupCard` saved it. */
function cardAdd(store: Store, intent: Readonly<EffectIntent>): { board: string; issue: number } | undefined {
    const issue = (intent.payload as { issue?: unknown } | null)?.issue;
    if (intent.operation !== 'github-project-add' || intent.status !== 'uncertain' || !intent.dispatchedAt ||
        typeof issue !== 'number' || !Number.isSafeInteger(issue) || issue <= 0) return;
    const base = `harness:${intent.attemptId}:card:${issue}`, suffix = `:issue-${issue}`;
    if (activeEffectId(store, base) !== intent.id || !/^(?::retry-[1-9]\d*)?$/.test(intent.id.slice(base.length))) return;
    if (intent.work.projectId !== store.project.id || intent.work.kind !== 'delivery' || intent.work.id !== intent.attemptId ||
        intent.authorization !== 'office-harness' || !isDeepStrictEqual(intent.expectedState, { key: `card:${issue}` })) return;
    if (intent.writer && intent.writer.repository !== store.project.repository) return;
    if (!intent.target.endsWith(suffix) || intent.target.length === suffix.length) return;
    return { board: intent.target.slice(0, -suffix.length), issue };
}

/**
 * Settles by read-back a board-card add an adoption or alert record left uncertain once that record finished its own
 * work. Its own path read the card first and never returned to the add (`ensureReviewCards`, `ensurePickupCard`).
 * The board the add targeted is read under the saved writer: exactly one card for the issue verifies it. Nothing is
 * sent. A card that cannot be read, or a failed read, leaves the add uncertain and read again after 15 minutes.
 */
export async function settleCardAdds(store: Store, execute: Execute): Promise<void> {
    const rows = store.db.prepare(`SELECT body FROM effects WHERE status = 'uncertain'
        AND json_extract(body,'$.operation') = 'github-project-add'`).all() as { body: string }[];
    const reads = lastRead.get(store), kept = new Map<string, number>();
    lastRead.set(store, kept);
    for (const row of rows) try {
        // A card add that is not well formed is left as it is, and the other rows are still read.
        const intent: EffectIntent = JSON.parse(row.body);
        const source = finishedOwner(store, intent.attemptId), target = source && cardAdd(store, intent);
        if (!source || !target) continue;
        const last = reads?.get(intent.id);
        const now = store.clock.now().getTime();
        if (last !== undefined && now >= last && now - last < CARD_ADD_RETRY_MS) { kept.set(intent.id, last); continue; }
        kept.set(intent.id, now);
        await withGitHubSource(source, () => reconcileGitHubWrite<ProjectCard | null>(store, intent.id, async saved => {
            const current = cardAdd(store, saved);
            if (current?.board !== target.board || current.issue !== target.issue) return { verified: false, receipt: null };
            const cards = (await projectCards(store, execute, target.board, [{ kind: 'Issue', number: target.issue }]))
                .filter(card => card.kind === 'Issue' && card.number === target.issue);
            const card = cards.length === 1 && typeof cards[0].id === 'string' && cards[0].id ? cards[0] : null;
            return { verified: !!card, receipt: card, requireUnchangedIntent: true };
        }));
    } catch { /* Uncertain as before; read again after the interval. */ }
}
