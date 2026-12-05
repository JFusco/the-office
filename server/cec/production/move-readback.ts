import type { EffectIntent, Ticket } from '../../../src/shared';
import { storedWords } from '../../comments/stored-words';
import type { JiraBinding } from '../../office/project-bindings-config';
import { Effects } from '../../store/effects';
import type { Store } from '../../store/store';
import { jiraCollection } from '../parking/jira-collection';
import { readIssue, type Execute } from '../parking/jira-issue';

type ProductionMove = EffectIntent<{ to: string; comment: string }>;

export function pendingProductionMoves(store: Store, ticket: Ticket): ProductionMove[] {
    const rows = store.db.prepare(`SELECT body FROM effects WHERE status IN ('dispatching','uncertain')
        AND id LIKE 'production-status:%' AND json_extract(body,'$.operation') = 'jira-transition'
        AND json_extract(body,'$.work.projectId') = ? AND json_extract(body,'$.work.kind') = 'delivery'
        AND json_extract(body,'$.work.id') = ? AND json_extract(body,'$.authorization') = ?`)
        .all(store.project.id, ticket.key, ticket.runId) as { body: string }[];
    return rows.map(row => JSON.parse(row.body) as ProductionMove)
        .filter(effect => effect.dispatchedAt && effect.target && effect.payload.to && effect.payload.comment);
}

/** A reached status and a matching Office comment can settle the original transition after reassignment. */
export async function reconcileProductionMoves(store: Store, execute: Execute, binding: JiraBinding, ticket: Ticket) {
    let failure: { error: unknown } | undefined;
    for (const sent of pendingProductionMoves(store, ticket)) {
        try {
            const { to, comment } = sent.payload;
            if ((await readIssue(execute, binding, sent.target)).status !== to) continue;
            await new Effects(store).reconcile(sent.id, async () => {
                const rows = await jiraCollection(execute, binding, ['comment', 'query', '--issue-id', sent.target], 'comments');
                const matches = rows.filter(row => row.id && row.author?.accountId === binding.account &&
                    Date.parse(row.created) >= Date.parse(sent.dispatchedAt) && storedWords(row.body) === storedWords(comment));
                return { verified: matches.length === 1, receipt: { status: to, commentId: String(matches[0]?.id ?? '') }, requireUnchangedIntent: true };
            });
        } catch (error) {
            failure ??= { error };
        }
    }
    return failure;
}
