import { repairRedoLinks } from './repair-redo-link';
import { admittedMajor, admitMajor, majorBranch, majorTurn } from './major-lane';
import { guardMajorTurn, verifyMajorTurn, type SettlementContext } from './settle-major';
import { observeReservations } from './observe-reservations';
import { hasBackgroundAuthority } from '../../../triage/settings';
import { holdReason } from '../../../office/project-holds';
import { handsOff } from '../../harness/scope';
import { dependabotPR, inPickupLane, readRepo } from '../dependabot/qualify';
import { ensureReviewCards, ensureTrackingIssue } from '../dependabot/tracking-issue';
import { closesIssue, linkPR } from '../dependabot/link-pr';
import { autoAdoptable, autoAdopts, waitsQuietly } from './auto-adopt';
import type { PendingTrackerLink } from './pending-tracker-link';
import { outstandingBodyEdit, relinkPinCourier } from './relink-pin-courier';
import { MISSING_NATIVE_LINK } from './resume-linked-delivery';
import type { Execute } from '../../board/project-graphql';
import type { PullInventory } from '../shared-pr-inventory';
import type { Store } from '../../../store/store';
import type { DependabotAdoption, PickupPolicy, TicketJob } from '../../../../src/shared';

export interface DependencyBot {
    id: 'dependabot' | 'pin-courier';
    label: string;
    /** The bot's own open PRs, from the poll's shared inventory when one is given. */
    openPulls: (store: Store, execute: Execute, inventory?: PullInventory) => Promise<any[]>;
    refusal: (store: Store, execute: Execute, pull: any) => Promise<string>;
}
type Guard = () => void;
type PendingLink = (record: DependabotAdoption) => Promise<PendingTrackerLink>;

/**
 * A bot PR the project adopts automatically (./effective-auto-adopt.ts), or whose card a person moved to the pickup
 * lane, is bridged into the existing-PR flow: the harness creates one tracking issue, links the PR with
 * `Closes #<issue>` and puts the issue card, and the PR card when there is one, In review.
 * PR discovery then routes it to Sam's review, the guarded merge and closeout. Nothing is merged here.
 * Adoption never stops the rest of the poll: its own failures are recorded on the adoption.
 * With `underWay` (a GitHub quota hold) only those records are adopted; no new PR is taken up.
 */
export async function adoptDependencyBot(store: Store, execute: Execute, jobs: TicketJob[], pickup: PickupPolicy, bot: DependencyBot, inventory?: PullInventory, underWay?: (record: DependabotAdoption) => boolean, pendingLink?: PendingLink, context?: SettlementContext): Promise<void> {
    const handsOffProject = handsOff(store);
    if (!handsOffProject || store.state.paused || store.state.draining)
        return;
    const all = store.state.coordination!.adoptions ??= [];
    const records = all.filter(record => (record.bot || 'dependabot') === bot.id);
    const guard: Guard = () => { if (store.state.paused || store.state.draining) throw new Error('Office paused before a dependency adoption write'); };
    let pulls: any[];
    try { pulls = await bot.openPulls(store, execute, inventory); }
    catch (error) { store.emit(`${bot.id}-unavailable`, `${bot.label} PRs could not be read; adoption skipped this poll: ${String(error)}`, 'pm', ''); return; }
    const historical = records.filter(r => r.bot === 'pin-courier' && r.majorBranch && !r.majorAdmission &&
        admittedMajor(r, store.state.coordination?.jobs ?? jobs));
    if (historical.length) store.transaction(() => {
        for (const r of historical) admitMajor(records, r, undefined, true);
    });
    const repairing = bot.id === 'pin-courier' ? await repairRedoLinks(store, execute, records, jobs, pulls, inventory, underWay) : new Set<number>();
    const remaining = () => records.filter(record => !repairing.has(record.pr));
    withdrawStale(store, remaining(), pulls, bot);
    const taken = (p: any) => !underWay || records.some(record => record.pr === p.number && underWay(record));
    if (pickup.enabled && (!underWay || records.some(underWay))) {
        let ready: any[] = [];
        const auto = autoAdopts(store.project, bot.id, handsOffProject);
        try { ready = auto ? await autoAdoptable(store, execute, pulls, pickup.status) : await inPickupLane(store, execute, pulls, pickup.status); }
        catch (error) { store.emit(`${bot.id}-unavailable`, `${bot.label} PR cards could not be read; adoption skipped this poll: ${String(error)}`, 'pm', ''); }
        const major = (p: any) => bot.id === 'pin-courier' && majorBranch(p.head?.ref);
        const eligible = ready.filter(p => !repairing.has(p.number) && taken(p));
        const ordered = [...eligible.filter(p => !major(p)), ...eligible.filter(major).sort((a, b) => a.number - b.number)];
        for (const p of ordered) {
            const turn = major(p) ? guardMajorTurn(context, records, p.number) : undefined;
            if (turn) {
                const prior = records.find(r => r.pr === p.number);
                if (prior?.majorSettlement || !majorTurn(records, jobs, p.number)) continue;
                if (prior?.status !== 'adopted' && !(await verifyMajorTurn(context, records))) break;
                if (!majorTurn(records, jobs, p.number) || store.state.paused || store.state.draining) continue;
            }
            await adoptOne(store, execute, records, p, pickup, () => {
                guard();
                if (!turn) return;
                const state = store.state.coordination!;
                const currentPickup = state.pickup ?? pickup;
                if (!state.enabled || !hasBackgroundAuthority(state) || !handsOff(store) || !currentPickup.enabled ||
                    currentPickup.status !== pickup.status || holdReason(store.project, `GH-${p.number}`) || !taken(p))
                    throw Error('Pickup or adoption authority changed before the upgrade could be admitted');
                turn();
                if (!context && !majorTurn(state.adoptions ?? [], state.jobs ?? jobs, p.number))
                    throw Error('The major upgrade slot changed during pickup');
            }, bot, auto, inventory);
        }
    }
    await reverify(store, execute, remaining(), pulls, jobs, guard, bot, inventory, pendingLink);
    if (bot.id === 'pin-courier' && !underWay) await observeReservations(store, execute, pulls);
}

function settle(store: Store, record: DependabotAdoption, status: DependabotAdoption['status'], detail: string, kind: string): void {
    if (record.status === status && record.detail === detail) return;
    Object.assign(record, { status, detail, at: new Date().toISOString() });
    store.emit(kind, detail, 'pm', record.issue ? `GH-${record.issue}` : '');
}

async function adoptOne(store: Store, execute: Execute, records: DependabotAdoption[], p: any, pickup: PickupPolicy, guard: Guard, bot: DependencyBot, auto = false, inventory?: PullInventory): Promise<void> {
    const pr = { ...dependabotPR(p), bot: bot.id };
    let record = records.find(r => r.pr === pr.number);
    if (record?.status === 'adopted' || record?.majorSettlement || holdReason(store.project, `GH-${pr.number}`))
        return;
    if (auto && !record) {
        // A failed read leaves no record: this PR is qualified again next poll, and the other PRs and bots still run.
        let refused: string;
        try { refused = await bot.refusal(store, execute, p); }
        catch (error) { store.emit(`${bot.id}-unavailable`, `${bot.label} PR #${pr.number} could not be qualified; adoption skipped it this poll: ${String(error)}`, 'pm', ''); return; }
        if (waitsQuietly(refused))
            return;
    }
    if (!record)
        records.push(record = { id: crypto.randomUUID(), pr: pr.number, url: pr.url, title: pr.title, issue: 0, status: 'adopting', detail: `${bot.label} PR #${pr.number} adoption started.`, at: new Date().toISOString(), ...(bot.id !== 'dependabot' ? { bot: bot.id } : {}) });
    if (bot.id === 'pin-courier' && majorBranch(p.head?.ref)) record.majorBranch ??= p.head.ref;
    if (!store.state.coordination!.adoptions!.includes(record)) store.state.coordination!.adoptions!.push(record);
    const initialStatus = record.status;
    const current = () => {
        const matches = store.state.coordination!.adoptions!.filter(r => (r.bot || 'dependabot') === bot.id && r.pr === pr.number);
        return matches.length === 1 && matches[0] === record && record.status === initialStatus && !record.majorSettlement;
    };
    try {
        const refused = await bot.refusal(store, execute, p);
        if (record.majorBranch && !current()) return;
        if (refused) {
            settle(store, record, 'refused', auto ? `${bot.label} PR #${pr.number} was not adopted automatically: ${refused}. Handle it manually.` : `${bot.label} PR #${pr.number} was not adopted: ${refused}. Move its card out of ${pickup.status} or handle it manually.`, `${bot.id}-refused`);
            return;
        }
        if (record.majorBranch && record.majorBranch !== p.head?.ref) throw Error('Major branch changed during adoption');
        const writeGuard = headGuard(store, execute, p, bot, () => {
            guard();
            if (record.majorBranch && !current()) throw Error('This adoption changed during pickup');
        });
        const issue = await ensureTrackingIssue(store, execute, record, pr, writeGuard);
        if (record.majorBranch && !current()) return;
        record.issue = issue.number;
        // Link first: a card moved out of the pickup lane before the link would never be offered again.
        if (!closesIssue(pr.body, issue.number))
            await linkPR(store, execute, record, pr, issue.number, writeGuard, inventory);
        await ensureReviewCards(store, execute, record, issue, pr.number, pickup.status, writeGuard);
        const detail = `${bot.label} PR #${pr.number} adopted through #${issue.number}; required GitHub checks and repository rules govern its Office merge${record.majorBranch ? ' after paired regression checks and independent review' : ', without an added review or QA cycle'}.`;
        if (record.majorBranch && record.bot === 'pin-courier') {
            const refusal = store.transaction(() => {
                // A final guard can record a follow-up even when admission cannot proceed.
                try {
                    guard();
                    if (!current()) throw Error('This adoption changed during pickup');
                } catch (error) { return { error }; }
                const all = store.state.coordination!.adoptions!;
                admitMajor(all, record, pr.head);
                for (const prior of all)
                    if (prior.majorSettlement && !prior.majorSettlement.successor) prior.majorSettlement.successor = record.id;
                settle(store, record, 'adopted', detail, `${bot.id}-adopted`);
            });
            if (refusal) throw refusal.error;
        } else settle(store, record, 'adopted', detail, `${bot.id}-adopted`);
    }
    catch (error) {
        if (record.majorBranch && !current()) return;
        settle(store, record, 'blocked', `${bot.label} PR #${pr.number} adoption stopped: ${String(error)}`, `${bot.id}-blocked`);
    }
}

/** A refusal, block or unfinished adoption whose PR closed (merged, superseded or abandoned) no longer needs Joe. */
function withdrawStale(store: Store, records: DependabotAdoption[], pulls: any[], bot: DependencyBot): void {
    for (const record of records.filter(r => ['refused', 'blocked', 'adopting'].includes(r.status) &&
        !(r.majorBranch && admittedMajor(r, store.state.coordination?.jobs ?? [])) && !pulls.some(p => p.number === r.pr)))
        settle(store, record, 'withdrawn', `${bot.label} PR #${record.pr} is no longer open; its adoption follow-up is withdrawn.`, `${bot.id}-withdrawn`);
}

/**
 * While delivery is live, an adopted PR must still qualify on its current head (anyone else's push
 * withdraws the adoption, and with it Sam's Dependabot guidance), and a Dependabot rebase that
 * rewrote the body is linked again for its new head.
 */
async function reverify(store: Store, execute: Execute, records: DependabotAdoption[], pulls: any[], jobs: TicketJob[], guard: Guard, bot: DependencyBot, inventory?: PullInventory, pendingLink?: PendingLink): Promise<void> {
    for (const record of records.filter(r => r.status === 'adopted' && r.issue)) {
        const p = pulls.find(pull => pull.number === record.pr);
        const live = jobs.some(job => job.key === `GH-${record.issue}` && job.pr === record.pr && !['completed', 'cancelled'].includes(job.status));
        if (!p) continue;
        try {
            const pinCourier = bot.id === 'pin-courier';
            const hasClosingDirective = closesIssue(p.body || '', record.issue);
            const reconcile = pinCourier && hasClosingDirective && (live || pendingLink) && outstandingBodyEdit(store, record);
            let pending: PendingTrackerLink;
            if (!live) {
                if (!pinCourier || !pendingLink || (hasClosingDirective && !reconcile)) continue;
                pending = hasClosingDirective ? await pendingLink(record).catch(() => undefined) : await pendingLink(record);
                if (!pending) continue;
            }
            const refused = await bot.refusal(store, execute, p);
            if (refused) {
                settle(store, record, 'blocked', `${bot.label} PR #${record.pr} no longer qualifies for adoption: ${refused}. Sam's bot-specific guidance is withdrawn.`, `${bot.id}-blocked`);
                continue;
            }
            const lostLink = pinCourier && jobs.some(j => j.pr === record.pr && j.key === `GH-${record.issue}` && j.status === 'blocked' && j.detail === MISSING_NATIVE_LINK);
            const repair = !hasClosingDirective || lostLink;
            if (repair || reconcile) {
                const pr = { ...dependabotPR(p), bot: bot.id, branch: p.head?.ref }, writeGuard = headGuard(store, execute, p, bot, guard);
                if (!repair) {
                    try { await relinkPinCourier(store, execute, record, pr, jobs, writeGuard, inventory, pending, true); }
                    catch { /* Incomplete read-back leaves the original Effect for the next poll. */ }
                }
                else if (pinCourier) await relinkPinCourier(store, execute, record, pr, jobs, writeGuard, inventory, pending);
                else await linkPR(store, execute, record, pr, record.issue, writeGuard, inventory);
            }
            delete record.relinkError;
        }
        catch (error) {
            const detail = `${bot.label} PR #${record.pr} could not be re-linked to #${record.issue}: ${String(error)}`;
            if (record.relinkError !== detail) {
                record.relinkError = detail;
                store.emit(`${bot.id}-blocked`, detail, 'pm', `GH-${record.issue}`);
            }
        }
    }
}

/** Recheck opt-in automation identity and exact head at every adoption write boundary. */
function headGuard(store: Store, execute: Execute, pull: any, bot: DependencyBot, guard: Guard) {
    return async () => {
        guard();
        if (bot.id === 'dependabot') return;
        const current = await readRepo(store, execute, `pulls/${pull.number}`);
        if (current.state !== 'open' || current.head?.sha !== pull.head?.sha || current.head?.ref !== pull.head?.ref) throw new Error(`${bot.id} head changed before adoption write`);
        const refused = await bot.refusal(store, execute, current);
        if (refused) throw new Error(refused);
        guard();
    };
}
