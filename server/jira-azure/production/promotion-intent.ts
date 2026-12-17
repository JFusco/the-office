import { createHash, randomUUID } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import type { EffectIntent, Ticket } from '../../../src/shared';
import type { AzureBinding } from '../../office/project-bindings-config';
import type { Store } from '../../store/store';

interface Promotion {
    lead: string;
    commit: string;
    /** Earlier promotions saved only the lead and commit. */
    members?: { key: string; commit: string }[];
    reference?: string;
}

export type PromotionIntent = EffectIntent<Promotion>;
export const covers = (intent: Pick<PromotionIntent, 'payload'>, ticket: Ticket) =>
    (intent.payload.members ?? [{ key: intent.payload.lead, commit: intent.payload.commit }])
        .some(member => member.key === ticket.key && member.commit === ticket.commit);

/** The shared PR carries the staging revision even when another ticket missed its comparison. */
export function alreadyPromoted(intent: PromotionIntent, ticket: Ticket): boolean {
    const commit = ticket.commit.toLowerCase();
    if (intent.payload.commit.toLowerCase() === commit || intent.payload.members?.some(member => member.commit.toLowerCase() === commit))
        return true;
    // The legacy write omitted other participants. Only a later first follow proves this ticket was outside it.
    return !intent.payload.members && !(Date.parse(ticket.production?.since ?? '') > Date.parse(intent.dispatchedAt));
}

// Azure GUIDs are case-insensitive. Names, refs and other opaque identifiers are not.
export function repositoryIdentity(id: string): string {
    return /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(id) ? id.toLowerCase() : id;
}

function canonicalOrganization(value: string): string {
    const url = URL.parse(value);
    if (!url) return value;
    url.pathname = url.pathname.replace(/\/+$/, '');
    return url.href;
}

export function retainLatePromotionReceipt(store: Store, claimed: PromotionIntent, receipt: { id: number }) {
    return store.transaction(() => {
        const current = store.getEffect<Promotion>(claimed.id);
        if (current?.status !== 'uncertain' || current.receipt !== null || !claimed.dispatchedAt
            || !isDeepStrictEqual(current, { ...claimed, status: 'uncertain', error: current.error })) return;
        return store.updateEffect<Promotion>(claimed.id, 'uncertain', saved => { saved.receipt = receipt; });
    });
}

/** Skip provider reads and loading the full history on idle polls, including unprovable legacy attempts. */
export function hasPromotionReceiptToCheck(store: Store) {
    return !!store.db.prepare(`SELECT 1 FROM effects WHERE id GLOB 'promotion-pr:*'
        AND status IN ('dispatching','uncertain')
        AND (json_extract(body,'$.receipt.id') > 0 OR length(json_extract(body,'$.payload.reference')) > 0) LIMIT 1`).get();
}

/** A branch pair has one writer, even if all the tickets in the original request have left the queue. */
export function promotionLedger(store: Store, azure: AzureBinding) {
    const { organization, project, repositoryId } = azure;
    const from = store.project.target, to = azure.production!.branch;
    const target = `${from}->${to}`, projectId = store.project.id;
    const refs = { source: `refs/heads/${from}`, target: `refs/heads/${to}`, open: 0 };
    const expectedState = { ...refs, organization: canonicalOrganization(organization), project, repositoryId: repositoryIdentity(repositoryId) };
    const matches = (saved: unknown) => {
        if (isDeepStrictEqual(saved, refs)) return true; // Legacy scope was the project store and exact refs.
        const historical = saved as Partial<typeof expectedState> | null;
        return typeof historical?.organization === 'string' && typeof historical.repositoryId === 'string' &&
            isDeepStrictEqual(expectedState,
            { ...historical, organization: canonicalOrganization(historical.organization),
                repositoryId: repositoryIdentity(historical.repositoryId) });
    };
    const read = () => {
        const rows = store.db.prepare("SELECT body FROM effects WHERE id GLOB 'promotion-pr:*' ORDER BY rowid").all() as { body: string }[];
        return rows.map(row => JSON.parse(row.body) as PromotionIntent).filter(intent =>
            intent.work.projectId === projectId && intent.work.kind === 'delivery' && intent.operation === 'azure-pr-create'
            && intent.target === target && matches(intent.expectedState));
    };
    const history = read();
    const sent = history.filter(intent => intent.status === 'dispatching' || intent.status === 'uncertain');
    const verified = history.filter(intent => intent.status === 'verified');
    const prepared = history.find(intent => intent.status === 'prepared');
    const unchanged = (reconciled: PromotionIntent[] = []) =>
        isDeepStrictEqual(history.map(intent => reconciled.find(saved => saved.id === intent.id) ?? intent), read());

    function next(pending: Ticket[]) {
        const lead = pending[0];
        const refusals = history.filter(intent => intent.status === 'rejected' && !intent.dispatchedAt && pending.some(t => covers(intent, t)));
        const attempt = Math.max(lead.production?.prAttempt ?? 0, refusals.length);
        // A prepared write may have survived a restart. Resume its exact authorization or refuse it unsent.
        if (prepared) return { attempt, intent: prepared };
        const scope = createHash('sha256').update(JSON.stringify([projectId, expectedState])).digest('hex');
        const id = `promotion-pr:v2:${scope}:${history.length}`;
        const payload: Promotion = { lead: lead.key, commit: lead.commit, members: pending.map(({ key, commit }) => ({ key, commit })), reference: randomUUID() };
        const work = { projectId, kind: 'delivery' as const, id: lead.key };
        return { attempt, intent: { id, work, attemptId: id, operation: 'azure-pr-create', target, authorization: lead.runId, payload, expectedState } };
    }
    return { sent, verified, unchanged, next };
}
