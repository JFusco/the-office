import { historicalLinkEdit } from './historical-link-edit';
import { savedAuthor } from '../../../github/identity/office-authors';
import { reconcileGitHubWrite } from '../../../github/identity/write-boundary';
import { createHash } from 'node:crypto';
import { holdReason } from '../../../office/project-holds';
import { harnessEffect } from '../../harness/effect';
import { readBackOrThrow } from '../../harness/read-retry';
import { projectGraphql, type Execute } from '../../board/project-graphql';
import { PIN_COURIER_PR_QUERY } from './pin-courier-read';
import type { PendingTrackerLink } from './pending-tracker-link';
import { resumeLinkedDelivery } from './resume-linked-delivery';
import { findTrackingIssue } from '../dependabot/tracking-issue';
import type { DependabotPR } from '../dependabot/qualify';
import type { PullInventory } from '../shared-pr-inventory';
import type { Store } from '../../../store/store';
import { workKey, type DependabotAdoption, type EffectIntent, type TicketJob } from '../../../../src/shared';

const sha = (value: unknown) => createHash('sha256').update(JSON.stringify(value)).digest('hex');
export class LinkIdentityConflict extends Error {}
export class LinkSnapshotChanged extends Error {}
export const editorMatches = (editor: any) => editor?.__typename === 'Bot' && editor.login === 'pin-courier' && editor.databaseId === 351979519;

export function outstandingBodyEdit(store: Store, record: DependabotAdoption, editor?: string) {
    const key = workKey({ projectId: store.project.id, kind: 'delivery', id: record.id });
    const rows = store.db.prepare("SELECT id FROM effects WHERE work_key=? AND status IN ('dispatching','uncertain')").all(key);
    return rows.some(row => {
        const id = String(row.id);
        if (!id.startsWith(`harness:${record.id}:pr-body:${record.pr}:`)) return false;
        if (editor === undefined) return true;
        const effect = store.getEffect<{ issue: number }>(id);
        return effect?.operation === 'github-pr-body' && effect.target === record.url && effect.payload?.issue === record.issue &&
            savedAuthor(effect) === editor;
    });
}

/** A bot may replace its description without changing commits. Preserve the old receipt; link this observed body revision once. */
export async function relinkPinCourier(store: Store, execute: Execute, record: DependabotAdoption, pr: DependabotPR & { branch?: string }, jobs: TicketJob[], headGuard: () => Promise<void>, inventory?: Pick<PullInventory, 'invalidate'>, pending?: PendingTrackerLink, readOnly = false, assertRedo?: () => void): Promise<void> {
    const issue = record.issue, job = jobs.find(j => j.key === `GH-${issue}` && j.pr === pr.number && !['completed', 'cancelled'].includes(j.status));
    const guard = () => {
        assertRedo?.();
        const owned = job ? jobs.includes(job) && job.key === `GH-${issue}` && job.pr === pr.number && !['completed', 'cancelled'].includes(job.status) : pending?.eligible();
        if (!owned ||
            store.state.paused || store.state.draining || holdReason(store.project, `GH-${issue}`) || holdReason(store.project, `GH-${pr.number}`) || record.status !== 'adopted' || record.issue !== issue || record.pr !== pr.number || record.bot !== 'pin-courier' ||
            !store.state.coordination?.adoptions?.includes(record) || job?.mergeAttempt ||
            store.activeClaims().some(c => c.work.kind === 'delivery' && c.work.id === (job?.id ?? record.id)) ||
            store.state.workLog?.some(w => w.requestId === (job?.id ?? record.id) && ['running', 'stopping'].includes(w.status)))
            throw new Error('Pin Courier link repair is held or its original delivery is active/changed');
    };
    const [owner, name] = store.project.repository.split('/');
    const read = async () => (await projectGraphql(store, execute, PIN_COURIER_PR_QUERY,
        { owner, name, number: pr.number })).repository?.pullRequest;
    const issueUrl = `https://github.com/${store.project.repository}/issues/${issue}`;
    const linkNodes = (p: any): { number: number; url: string }[] | undefined =>
        p?.closingIssuesReferences?.pageInfo?.hasNextPage === false && Array.isArray(p.closingIssuesReferences.nodes)
            ? p.closingIssuesReferences.nodes : undefined;
    const exactIssue = (i: { number: number; url: string }) => i.number === issue && i.url === issueUrl;
    const linked = (p: any, head: string) => {
        const nodes = linkNodes(p);
        return p?.url === pr.url && p.state === 'OPEN' && p.headRefOid === head && !!nodes?.some(exactIssue) &&
            (!assertRedo || nodes.length === 1);
    };
    const prior = () => (store.db.prepare('SELECT body FROM effects WHERE work_key=?').all(workKey({ projectId: store.project.id, kind: 'delivery', id: record.id })) as { body: string }[])
        .map(row => JSON.parse(row.body) as EffectIntent<{ issue: number }>).filter(e => e.id.startsWith(`harness:${record.id}:pr-body:${pr.number}:`));
    guard();
    const p = await read(); guard();
    if (!await findTrackingIssue(store, execute, pr.number, issue, 'pin-courier')) throw new LinkSnapshotChanged('Original tracking issue no longer matches');
    guard();
    // Never evade an older uncertain PATCH with a new body-version key, even if the bot advanced its head.
    for (const effect of prior()) {
        if (effect.operation !== 'github-pr-body' || effect.target !== pr.url || effect.payload?.issue !== issue)
            throw new LinkIdentityConflict('Prior PR link intent identity changed');
        const head = /^pr-body:\d+:([a-f0-9]{40})(?::|$)/.exec(String((effect.expectedState as any)?.key))?.[1];
        const saved = effect.receipt as { kind?: string; historicalHead?: string } | null;
        if (head && effect.status === 'verified' && saved?.kind === 'historical-body-edit' && saved.historicalHead === head) continue;
        if (!head || effect.status === 'verified' && (effect.receipt as any)?.head !== head) throw new LinkIdentityConflict('Prior PR link receipt/head changed');
        if (['dispatching', 'uncertain'].includes(effect.status)) {
            if (!await reconcileGitHubWrite<unknown>(store, effect.id, async intent => {
                guard();
                if (!linked(p, pr.head) || (readOnly && job && job.head !== pr.head))
                    return { verified: false, receipt: null };
                if (head === pr.head) {
                    if (readOnly && !job) return { verified: false, receipt: null };
                    return { verified: true, receipt: { head } };
                }
                const branch = job ? job.branch : readOnly ? pr.branch : undefined;
                if (!branch || (job && job.head !== pr.head)) return { verified: false, receipt: null };
                const receipt = await historicalLinkEdit(store, execute, intent, {
                    adoption: record.id, number: pr.number, issue, node: p.id, current: pr.head, branch,
                });
                if (!receipt) return { verified: false, receipt: null };
                guard();
                if (!job) {
                    await pending?.verifyCard();
                    guard();
                }
                const current = await read();
                guard();
                if ((job && (job.head !== pr.head || job.branch !== branch)) || current?.id !== p.id || !linked(current, pr.head))
                    return { verified: false, receipt: null };
                return { verified: true, receipt, requireUnchangedIntent: true };
            }))
                throw new Error('Prior PR link PATCH remains unverified; it will not be resent');
        } else if (effect.status !== 'verified' && !(effect.status === 'rejected' && !effect.dispatchedAt))
            throw new Error('Prior PR link intent requires reconciliation');
    }
    if (readOnly) return;
    if (linked(p, pr.head)) { guard(); if (job) resumeLinkedDelivery(store, job, pr.head); return; }
    if (!prior().some(e => e.status === 'verified' && (e.receipt as any)?.kind !== 'historical-body-edit')) throw new LinkIdentityConflict('No verified original Office link to restore');
    if (assertRedo && linkNodes(p)?.length !== 0) throw new LinkSnapshotChanged('Native issue link changed before link repair');
    if (p?.url !== pr.url || p.state !== 'OPEN' || p.headRefOid !== pr.head || p.body !== pr.body || !p.id || !Number.isFinite(Date.parse(p.lastEditedAt)) || !editorMatches(p.editor))
        throw new LinkSnapshotChanged('Only a current Pin Courier body rewrite may restore the original issue link; preserve human/unknown edits');
    const snapshot = sha(p), body = `Closes #${issue}\n\n${p.body}`;
    if (body.length > 65_000) throw new Error('PR body is too long to restore its issue link');
    const key = `pr-body:${pr.number}:${pr.head}:body-${sha({ id: p.id, body: p.body, editedAt: p.lastEditedAt, editor: p.editor })}`;
    const receipt = async () => {
        const current = await read();
        return linked(current, pr.head) && current.body === body ? { head: pr.head, issue, bodySha256: sha(body) } : null;
    };
    await harnessEffect(store, record, {
        key, operation: 'github-pr-body', target: pr.url, payload: { issue }, assertCurrent: guard,
        guard: async () => {
            guard(); await headGuard(); await pending?.verifyCard(); guard();
            if (!await findTrackingIssue(store, execute, pr.number, issue, 'pin-courier')) throw new LinkSnapshotChanged('Original tracking issue no longer matches');
            const current = await read(); guard();
            if (!editorMatches(current?.editor) || sha(current) !== snapshot) throw new LinkSnapshotChanged('PR body/head/editor/link changed before link repair');
        },
        dispatch: async () => {
            // A dispatched body write, even one whose outcome is unknown, leaves the poll's shared open-PR rows stale.
            try { await execute('gh', ['api', `repos/${store.project.repository}/pulls/${pr.number}`, '-X', 'PATCH', '-f', `body=${body}`], { cwd: store.project.repo, timeout: 60000 }); }
            finally { inventory?.invalidate(); }
            return readBackOrThrow(receipt, `Native issue #${issue} link on PR #${pr.number}`);
        },
        readBack: receipt,
    });
    // A terminal effect receipt never authorizes claiming that a later overwritten body is still linked.
    if (!await receipt()) throw new Error('Previously verified body revision changed; retain its receipt for reconciliation');
    guard(); if (job) resumeLinkedDelivery(store, job, pr.head);
}
