import { isDeepStrictEqual } from 'node:util';
import type { AzureBinding } from '../../office/project-bindings-config';
import { Effects } from '../../store/effects';
import type { Store } from '../../store/store';
import type { AzureRead } from './contained';
import { repositoryIdentity, type PromotionIntent } from './promotion-intent';

interface Row {
    pullRequestId: number;
    repository: { id: string };
    sourceRefName: string;
    targetRefName: string;
    status: string;
    description?: string;
}

type TerminalStatus = 'completed' | 'abandoned';
export interface PromotionReceipt { id: number; terminalStatus?: TerminalStatus }

export const promotionReference = (reference: string) => `<!-- office-promotion:${reference} -->`;
export const promotionReceipt = (intent: PromotionIntent) => intent.receipt as PromotionReceipt | null;
const terminal = (status: string): status is TerminalStatus => status === 'completed' || status === 'abandoned';

export function promotionReadback(store: Store, azure: AzureBinding, read: AzureRead) {
    const from = store.project.target, to = azure.production!.branch;
    const matches = (row: Row) => typeof row?.repository?.id === 'string'
        && repositoryIdentity(row.repository.id) === repositoryIdentity(azure.repositoryId)
        && Number.isSafeInteger(row.pullRequestId)
        && row.pullRequestId > 0 && row.sourceRefName === `refs/heads/${from}` && row.targetRefName === `refs/heads/${to}`;
    async function list(status: 'active' | 'all', page: string[] = []) {
        const rows = await read<Row[]>(['repos', 'pr', 'list', '--repository', azure.repositoryId, '--status', status,
            '--source-branch', from, '--target-branch', to, ...page]);
        if (!Array.isArray(rows) || rows.some(row => !matches(row) || row.status !== 'active' && (status === 'active' || !terminal(row.status))))
            throw new Error('Azure did not return the requested repository and promotion branches');
        return rows.sort((a, b) => a.pullRequestId - b.pullRequestId);
    }

    async function history() {
        const seen = new Map<number, Row>();
        for (let page = 0; page <= 10; page++) {
            const rows = await list('all', ['--top', '100', '--skip', String(seen.size)]);
            if (!rows.length) return seen;
            if (page === 10 || rows.length > 100) break;
            for (const row of rows) {
                if (seen.has(row.pullRequestId)) throw new Error('Azure promotion history pagination did not advance');
                seen.set(row.pullRequestId, row);
            }
        }
        throw new Error('Azure promotion history could not be read in full');
    }

    async function byId(id: number) {
        const row = await read<Row>(['repos', 'pr', 'show', '--id', String(id), '--detect', 'false']);
        if (matches(row) && row.pullRequestId === id && (row.status === 'active' || terminal(row.status))) return row;
    }

    /** Absence from the open list alone cannot retire a verified creation and authorize a later one. */
    async function closed(previous: PromotionIntent) {
        const id = promotionReceipt(previous)?.id, row = id && await byId(id);
        return !!row && terminal(row.status);
    }

    /** A person can open a PR on the same refs. Only the saved ID or the original unique reference proves our write. */
    async function settle(sent: PromotionIntent[], open: Row[]) {
        let all: Map<number, Row> | undefined;
        const reconciled: PromotionIntent[] = [];
        for (const original of sent) {
            const id = promotionReceipt(original)?.id, reference = original.payload.reference;
            let row: Row | undefined;
            if (id) row = open.find(candidate => candidate.pullRequestId === id) ?? await byId(id);
            else if (original.receipt === null && reference) {
                const match = (candidate: Row) => candidate.description?.split(/\r?\n/).includes(promotionReference(reference));
                const complete = all ??= await history();
                const found = [...complete.values()].filter(match);
                if (found.length === 1 && open.every(candidate => complete.has(candidate.pullRequestId)
                    && (!match(candidate) || candidate.pullRequestId === found[0].pullRequestId))) row = found[0];
            }
            if (!isDeepStrictEqual(original, store.getEffect(original.id))) return;
            if (!row) continue;
            const receipt: PromotionReceipt = { id: row.pullRequestId };
            if (terminal(row.status)) receipt.terminalStatus = row.status;
            const verified = await new Effects(store).reconcile(original.id, async current => ({
                verified: isDeepStrictEqual(original, current), receipt, requireUnchangedIntent: true,
            }));
            if (!verified) continue;
            const saved = store.getEffect<PromotionIntent['payload']>(original.id);
            if (saved?.status !== 'verified' || !isDeepStrictEqual(saved.receipt, receipt)) return;
            reconciled.push(saved);
        }
        return reconciled;
    }
    return { open: () => list('active'), closed, settle };
}
