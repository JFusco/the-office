import type { Ticket } from '../../../src/shared';
import type { AzureBinding } from '../../office/project-bindings-config';
import { sanitize } from '../../office/security';
import { Effects, EffectUncertainError } from '../../store/effects';
import type { Store } from '../../store/store';
import { containedIn, type AzureRead } from './contained';
import { isFollowed } from './awaiting-production';
import { alreadyPromoted, covers, hasPromotionReceiptToCheck, promotionLedger, retainLatePromotionReceipt, type PromotionIntent } from './promotion-intent';
import { promotionReadback, promotionReceipt, promotionReference, type PromotionReceipt } from './promotion-readback';

export interface PromotionIO { read: AzureRead; write: AzureRead }

/** What the pull request says. Each line is its own argument; none is empty or starts with a dash. */
export function promotionText(target: string, production: string, tickets: readonly Ticket[]): { title: string; lines: string[] } {
    const listed = tickets.slice(0, 20);
    return {
        title: `Promote ${target} to ${production}: ${tickets.map(t => t.key).join(', ')}`.slice(0, 380),
        lines: [`Promotes what is on ${target} to ${production}.`, `Verified on ${target} by the Office:`,
            ...listed.map(t => `* ${t.key}: ${sanitize(t.summary).replace(/\s+/g, ' ').slice(0, 120)}${t.prId ? ` (pull request ${t.prId})` : ''}`),
            ...(tickets.length > listed.length ? [`* and ${tickets.length - listed.length} more`] : []),
            `This pull request carries everything on ${target}, including changes the Office did not deliver.`,
            'Opened by the Office on Joe\'s behalf. The Office does not complete this pull request or start a deploy.'],
    };
}

const MAX_REFUSALS = 3;

/**
 * Makes sure a staging-to-production pull request is open for tickets whose commit is on staging and
 * not yet on production: the one already open is joined, otherwise one is opened through Effects.
 * An uncertain creation keeps the original intent until Azure confirms its ID or Office reference.
 * Nothing is opened while another ticket of the Office is still in staging QA, since the pull
 * request carries everything on staging.
 */
export async function ensurePromotionPR(store: Store, io: PromotionIO, azure: AzureBinding, tickets: readonly Ticket[]): Promise<void> {
    const production = azure.production!, target = store.project.target, repository = store.project.repository;
    const say = (t: Ticket, note: string, kind = 'promotion-pr-waiting') => {
        if (t.production?.note === note) return;
        store.transition(kind, `${t.key}: ${note}`, () => { t.production = { ...t.production, note }; }, 'pm', t.key);
    };
    const abandoned = (t: Ticket, id: number) => say(t, `Pull request ${id} was abandoned. The Office does not open another; open one by hand if the change should still go to ${production.branch}.`, 'promotion-pr-abandoned');
    const waiting = `A ${target} to ${production.branch} pull request was sent, but Azure has not confirmed it. It is not sent again; open one by hand if it is still wanted.`;
    const candidates = new Map(tickets.filter(t => !t.production?.pr).map(t => [t, { commit: t.commit, runId: t.runId }]));
    const checked = new Set<Ticket>(), comparisonFailures = new Map<Ticket, string>();
    const current = (t: Ticket) => store.state.tickets.includes(t) && !t.production?.pr && !t.production?.deployedAt
        && isFollowed(t, store.clock.now()) && candidates.get(t)?.commit === t.commit && candidates.get(t)?.runId === t.runId;
    const report = (verified: PromotionIntent[]) => {
        const newestFirst = [...verified].reverse();
        for (const t of candidates.keys()) {
            if (!current(t)) continue;
            const intent = newestFirst.find(intent => covers(intent, t));
            const receipt = intent && promotionReceipt(intent);
            if (receipt?.terminalStatus === 'abandoned') abandoned(t, receipt.id);
            else if (receipt?.terminalStatus === 'completed' && t.production?.note === waiting) {
                const { note: _, ...kept } = t.production;
                t.production = kept;
                store.save();
            } else {
                const failure = comparisonFailures.get(t);
                if (failure) say(t, failure);
            }
        }
    };
    for (const t of tickets) {
        if (!t.production?.since) { t.production = { ...t.production, since: store.clock.now().toISOString() }; store.save(); }
        if (t.production?.pr) {
            // A recorded pull request someone abandoned is said once and never reopened by the Office.
            if (store.state.azure.prs.find(pr => pr.id === t.production!.pr)?.status === 'abandoned') abandoned(t, t.production.pr);
            continue;
        }
        if (!current(t)) continue;
        const { commit } = t;
        try {
            if (await containedIn(io.read, azure, { branch: target }, commit) && !await containedIn(io.read, azure, { branch: production.branch }, commit))
                checked.add(t);
        }
        catch (error) { comparisonFailures.set(t, `Azure could not compare this ticket's commit with ${target} and ${production.branch}: ${sanitize(String(error)).slice(0, 300)}`); }
    }
    if (!candidates.size && !hasPromotionReceiptToCheck(store)) return;
    const ledger = promotionLedger(store, azure), readback = promotionReadback(store, azure, io.read);
    if (!checked.size && !ledger.sent.some(sent => sent.receipt || sent.payload.reference)) return report(ledger.verified);
    let verified = ledger.verified, observed: Awaited<ReturnType<typeof readback.open>>;
    try {
        observed = await readback.open();
        // Another poll may have settled this promotion while Azure was answering.
        if (!ledger.unchanged()) return;
        if (ledger.sent.length) {
            const reconciled = await readback.settle(ledger.sent, observed);
            if (!reconciled || !ledger.unchanged(reconciled)) return;
        }
    } finally {
        verified = promotionLedger(store, azure).verified;
        report(verified);
    }
    // Terminal evidence obtained during reconciliation takes precedence over the earlier active list.
    const closed = verified.map(promotionReceipt).filter(receipt => receipt?.terminalStatus);
    const open = observed.filter(row => !closed.some(receipt => receipt?.id === row.pullRequestId));
    const pending = [...checked].filter(t => current(t) && (open.length || !verified.some(intent => alreadyPromoted(intent, t))));
    if (!pending.length) return;
    const lead = pending[0];
    const inQA = (t: Ticket) => t.pilot && t.stage === 'staging-qa';
    const unverified = store.state.tickets.filter(inQA).map(t => t.key);
    if (unverified.length) return say(lead, `Waiting to open the ${target} to ${production.branch} pull request until staging QA finishes for ${unverified.join(', ')}.`);
    const record = (id: number, source: 'opened' | 'joined') => {
        const participants = pending.filter(current);
        if (!participants.length) return;
        const url = `${azure.organization.replace(/\/+$/, '')}/${azure.project}/_git/${repository}/pullrequest/${id}`, at = store.clock.now().toISOString();
        for (const t of participants) { const { note: _, ...kept } = t.production || {}; t.production = { ...kept, pr: id, prUrl: url, prSource: source, prAt: at }; }
        store.save();
        store.emit(source === 'opened' ? 'promotion-pr-opened' : 'promotion-pr-joined',
            `${participants.map(t => t.key).join(', ')}: ${source === 'opened' ? 'opened' : 'already covered by'} the ${target} to ${production.branch} pull request ${id}. Completing it and deploying stay with a person. ${url}`, 'pm', participants[0].key);
    };
    if (open.length) return record(open[0].pullRequestId, 'joined');
    if (ledger.sent.length) {
        if (ledger.unchanged()) say(lead, waiting);
        return;
    }
    const previous = ledger.verified.at(-1);
    if (previous && !await readback.closed(previous)) return;
    if (!ledger.unchanged() || !pending.every(current)) return;

    const { intent, attempt } = ledger.next(pending);
    if (attempt >= MAX_REFUSALS) return say(lead, `Opening the ${target} to ${production.branch} pull request was refused ${MAX_REFUSALS} times before anything was sent. The Office has stopped trying; open one by hand.`);
    try {
        let response: { claimed: PromotionIntent; receipt: PromotionReceipt } | undefined;
        let observedActiveId: number | undefined;
        const created = await new Effects(store).execute<typeof intent.payload, PromotionReceipt>({
            ...intent,
            admit: () => { if (!ledger.unchanged()) throw new Error('The promotion changed during the Azure read'); },
            preflight: async () => { if ((await readback.open()).length) throw new Error('A promotion pull request is already open'); },
            claim: () => {
                const owner = pending.find(t => t.key === intent.work.id);
                if (!owner || owner.runId !== intent.authorization || owner.commit !== intent.payload.commit || !intent.payload.reference
                    || intent.payload.members?.length !== pending.length || !pending.every(t => current(t) && covers(intent, t))
                    || store.state.tickets.some(inQA))
                    return 'The approved promotion changed before opening the pull request';
            },
            dispatch: async payload => {
                const claimed = store.getEffect<typeof payload>(intent.id);
                const text = promotionText(target, production.branch, pending);
                const row = await io.write<{ pullRequestId: number }>(['repos', 'pr', 'create', '--repository', azure.repositoryId,
                    '--source-branch', target, '--target-branch', production.branch, '--title', text.title,
                    '--description', promotionReference(payload.reference!), ...text.lines]);
                if (!Number.isSafeInteger(row?.pullRequestId) || row.pullRequestId <= 0) throw new Error('Azure returned no pull request id');
                const receipt = { id: row.pullRequestId };
                if (claimed) response = { claimed, receipt };
                return receipt;
            },
            verify: async receipt => {
                if (!(await readback.open()).some(row => row.pullRequestId === receipt.id)) return false;
                observedActiveId = receipt.id;
                return true;
            },
        }).catch(async (error: unknown) => {
            if (!(error instanceof EffectUncertainError) || !response) throw error;
            const recovered = retainLatePromotionReceipt(store, response.claimed, response.receipt);
            if (!recovered) throw error;
            await readback.settle([recovered], []);
            const saved = store.getEffect<typeof intent.payload>(intent.id);
            const receipt = saved?.status === 'verified' && promotionReceipt(saved);
            if (!receipt) throw error;
            return receipt;
        });
        const active = !created.terminalStatus && (observedActiveId === created.id
            || (await readback.open()).some(row => row.pullRequestId === created.id));
        const saved = store.getEffect<typeof intent.payload>(intent.id);
        if (saved?.status === 'verified' && promotionReceipt(saved)?.terminalStatus) report([saved]);
        else if (active) record(created.id, 'opened');
    }
    catch (error) {
        const saved = store.getEffect(intent.id);
        if (error instanceof EffectUncertainError && saved?.status === 'dispatching') return; // The other executor won the claim.
        if (saved?.status !== 'rejected' || saved.dispatchedAt) throw error;
        // Refused before sending: nothing was written, so the next look is a fresh intent, up to the limit.
        const owner = pending.find(t => t.key === intent.work.id && current(t));
        if (owner) { owner.production = { ...owner.production, prAttempt: attempt + 1 }; store.save(); }
    }
}
