import { historicalLinkEdit } from './historical-link-edit';
import { savedAuthor } from '../../../github/identity/office-authors';
import { reconcileGitHubWrite } from '../../../github/identity/write-boundary';
import { createHash } from 'node:crypto';
import { holdReason } from '../../../office/project-holds';
import { activeEffectId, harnessEffect } from '../../harness/effect';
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
type LinkEffect = EffectIntent<{ issue: number }> & { intendedBodySha256?: string };
type LinkReceipt = { head?: string; issue?: number; bodySha256?: string; kind?: string; historicalHead?: string };
const linkHead = (effect: EffectIntent) => /^pr-body:\d+:([a-f0-9]{40})(?::|$)/.exec(String((effect.expectedState as any)?.key))?.[1];
const linkPrefix = (record: DependabotAdoption) => `harness:${record.id}:pr-body:${record.pr}:`;
const adoptionKey = (store: Store, record: DependabotAdoption) => workKey({ projectId: store.project.id, kind: 'delivery', id: record.id });
export class LinkIdentityConflict extends Error {}
export class LinkSnapshotChanged extends Error {}
export const editorMatches = (editor: any) => editor?.__typename === 'Bot' && editor.login === 'pin-courier' && editor.databaseId === 351979519;

export function outstandingBodyEdit(store: Store, record: DependabotAdoption) {
    const rows = store.db.prepare("SELECT id FROM effects WHERE work_key=? AND status IN ('dispatching','uncertain')").all(adoptionKey(store, record));
    return rows.some(row => String(row.id).startsWith(linkPrefix(record)));
}

/** A matching Office edit can keep waiting for the native association. It grants no new write. */
export function savedLinkBodyEdit(store: Store, record: DependabotAdoption, head: string, body: string, editor: string) {
    const digest = sha(body);
    const rows = store.db.prepare("SELECT body FROM effects WHERE work_key=? AND status IN ('dispatching','uncertain','verified')")
        .all(adoptionKey(store, record));
    return rows.some(row => {
        const effect = JSON.parse(String(row.body)) as LinkEffect;
        if (!effect.id.startsWith(linkPrefix(record)) || !effect.dispatchedAt || effect.attemptId !== record.id ||
            effect.authorization !== 'office-harness' || effect.operation !== 'github-pr-body' || effect.target !== record.url ||
            effect.payload?.issue !== record.issue || linkHead(effect) !== head || savedAuthor(effect) !== editor) return false;
        const receipt = effect.receipt as LinkReceipt | null;
        return effect.status === 'verified'
            ? receipt?.head === head && receipt.issue === record.issue && receipt.bodySha256 === digest
            : effect.intendedBodySha256 === digest;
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
    const prior = () => (store.db.prepare('SELECT body FROM effects WHERE work_key=?').all(adoptionKey(store, record)) as { body: string }[])
        .map(row => JSON.parse(row.body) as LinkEffect).filter(e => e.id.startsWith(linkPrefix(record)));
    guard();
    const p = await read(); guard();
    if (!await findTrackingIssue(store, execute, pr.number, issue, 'pin-courier')) throw new LinkSnapshotChanged('Original tracking issue no longer matches');
    guard();
    // Never evade an older uncertain PATCH with a new body-version key, even if the bot advanced its head.
    for (const effect of prior()) {
        if (effect.operation !== 'github-pr-body' || effect.target !== pr.url || effect.payload?.issue !== issue)
            throw new LinkIdentityConflict('Prior PR link intent identity changed');
        const head = linkHead(effect);
        const saved = effect.receipt as LinkReceipt | null;
        if (head && effect.status === 'verified' && saved?.kind === 'historical-body-edit' && saved.historicalHead === head) continue;
        if (!head || effect.status === 'verified' && saved?.head !== head) throw new LinkIdentityConflict('Prior PR link receipt/head changed');
        if (['dispatching', 'uncertain'].includes(effect.status)) {
            if (!await reconcileGitHubWrite<unknown>(store, effect.id, async intent => {
                guard();
                if (!linked(p, pr.head) || (readOnly && job && job.head !== pr.head))
                    return { verified: false, receipt: null };
                if (head === pr.head) {
                    if (readOnly && !job) return { verified: false, receipt: null };
                    const bodySha256 = effect.intendedBodySha256;
                    const receipt = typeof p.body === 'string' && bodySha256 === sha(p.body) ? { head, issue, bodySha256 } : { head };
                    return { verified: true, receipt };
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
    const base = `harness:${record.id}:${key}`;
    const bodySha256 = sha(body);
    const receipt = async () => {
        const current = await read();
        return linked(current, pr.head) && current.body === body ? { head: pr.head, issue, bodySha256 } : null;
    };
    await harnessEffect(store, record, {
        key, operation: 'github-pr-body', target: pr.url, payload: { issue },
        assertCurrent: () => {
            // Admission has no intent yet. A prepared dispatch uses the refusal below.
            if (!store.getEffect(activeEffectId(store, base))) guard();
        },
        claim: () => {
            try { guard(); }
            catch (error) { return String(error); }
        },
        guard: async () => {
            guard(); await headGuard(); await pending?.verifyCard(); guard();
            if (!await findTrackingIssue(store, execute, pr.number, issue, 'pin-courier')) throw new LinkSnapshotChanged('Original tracking issue no longer matches');
            const current = await read(); guard();
            if (!editorMatches(current?.editor) || sha(current) !== snapshot) throw new LinkSnapshotChanged('PR body/head/editor/link changed before link repair');
        },
        dispatch: async id => {
            // Persist the exact intended body without changing the saved payload used by historical readers.
            if (!store.updateEffect(id, 'dispatching', (intent: LinkEffect) => { intent.intendedBodySha256 = bodySha256; }))
                throw new Error('The original PR link intent changed before dispatch');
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
