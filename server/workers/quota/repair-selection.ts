import { randomUUID } from 'node:crypto';
import { qualifiedCli, repairInvocation, type RepairCli, type RepairInputs } from '../repair-cli';
import { repairRoutes, type RepairTask, type RepairPolicy, type RepairRoute } from '../../telemetry/repair-routes';

type Claim = { decisionId: string; head: string; state: 'unstarted' | 'started' | 'uncertain' };
type Qualified = { state: 'available'; qualified: RepairRoute; cli: RepairCli; current: () => boolean };
export type RepairAvailability =
    | Qualified
    | { state: 'unavailable'; reason: 'quota' | 'disabled' | 'offline' | 'not-qualified'; resetAt?: string }
    | { state: 'unknown' };

export interface RepairAttempt {
    id: string;
    decisionId: string;
    head: string;
    stage: RepairTask['stage'];
    route: RepairRoute;
    checkedAt: string;
    cliIdentity?: string;
    writerSession?: string;
    writerModel?: string;
    writerEffort?: string | null;
    status: 'reserved' | 'unavailable' | 'unknown';
    reason?: string;
    recheckAt?: string;
}

/** All callbacks belong to the claim owner. Missing prelaunch proof is never inferred from a missing PID. */
interface Boundary<T> {
    inputs: RepairInputs;
    now(): Date;
    inspect(): Claim | undefined;
    /** A service-identity compatibility check and a fresh account/hold check for this exact route. */
    availability(route: RepairRoute): Promise<RepairAvailability>;
    /** Atomically compare the current unstarted decision, save every attempt and consume this decision once. */
    reserve(claim: Claim, attempts: readonly RepairAttempt[]): boolean;
    /** The authorized worker runtime owns dispatch and terminal evidence. */
    start(attempt: RepairAttempt, command: NonNullable<ReturnType<typeof repairInvocation>>): Promise<T>;
}
const reconcile = { state: 'reconcile', reason: 'Reconcile the claim, process, saved result, candidate and Effects.' } as const;

function matches(claim: Claim | undefined, decisionId: string, head: string) {
    return claim?.state === 'unstarted' && claim.decisionId === decisionId && claim.head === head;
}

function accountIsCurrent(availability: Qualified) {
    try { return availability.current() === true; }
    catch { return false; }
}

/** Probe a route without spending a reservation. Unknown evidence stops the search. */
export async function firstQualifiedRepairRoute(task: RepairTask, policy: RepairPolicy, current: () => boolean,
    probe: (route: RepairRoute) => Promise<RepairAvailability>) {
    const choices = repairRoutes(task, policy);
    if (choices.state !== 'eligible') return;
    for (const route of choices.routes) {
        if (!current()) return;
        const result = await probe(route);
        if (result.state === 'unknown') return;
        if (result.state === 'available') return current() && accountIsCurrent(result) ? result : undefined;
    }
}

/** At most one launch. A failure after reservation cannot select another provider. */
export async function selectRepairWorker<T>(task: RepairTask, policy: RepairPolicy, owner: Boundary<T>) {
    const selection = repairRoutes(task, policy);
    if (selection.state === 'no-model') return selection;
    const live = owner.inspect();
    if (!live?.decisionId?.trim() || live.state !== 'unstarted' || !/^[a-f0-9]{40}$/.test(live.head)) return reconcile;
    if (selection.state !== 'eligible') return selection;
    const { decisionId, head } = live;
    const claim = { decisionId, head, state: 'unstarted' } as const;
    const { stage } = task;
    if (task.stage === 'review' && task.writer.head !== head) return reconcile;
    const writer = task.stage === 'review' ? { writerSession: task.writer.session.trim(),
        ...(task.writer.model !== undefined && { writerModel: task.writer.model }),
        ...(task.writer.effort !== undefined && { writerEffort: task.writer.effort }) } : {};
    const attempts: RepairAttempt[] = [];
    for (const choice of selection.routes) {
        const route = Object.freeze(choice);
        let availability: RepairAvailability;
        try { availability = await owner.availability(route); }
        catch { availability = { state: 'unknown' }; }
        if (!matches(owner.inspect(), decisionId, head)) return reconcile;
        const now = owner.now();
        const attempt = { id: randomUUID(), decisionId, head, stage, ...writer, route, checkedAt: now.toISOString() };
        let unknownReason = 'Account or compatibility evidence is missing or changed.';
        if (availability.state === 'available') {
            const checked = availability.qualified;
            if (checked?.provider === route.provider && checked.model === route.model && checked.readOnly === route.readOnly &&
                checked.effort === route.effort && accountIsCurrent(availability)) {
                const cli = { ...availability.cli };
                if (qualifiedCli(cli, route)) {
                    const reserved = Object.freeze({ ...attempt, cliIdentity: cli.identity, status: 'reserved' as const });
                    if (owner.reserve(claim, [...attempts, reserved]) !== true || !accountIsCurrent(availability)) return reconcile;
                    const command = repairInvocation(cli, route, attempt.id, owner.inputs);
                    if (!command) return reconcile;
                    return { state: 'launched', attempt: reserved, result: await owner.start(reserved, command) } as const;
                }
                unknownReason = 'Qualified CLI identity changed.';
            }
        }
        const unavailable = availability.state === 'unavailable' && ['quota', 'disabled', 'offline', 'not-qualified'].includes(availability.reason)
            ? availability : undefined;
        const reset = unavailable?.resetAt ? Date.parse(unavailable.resetAt) : NaN;
        const recheckAt = new Date(reset > now.getTime() ? reset : now.getTime() + 15 * 60_000).toISOString();
        attempts.push({ ...attempt, status: unavailable ? 'unavailable' : 'unknown',
            reason: unavailable?.reason ?? unknownReason, recheckAt });
        if (!unavailable) break;
    }
    if (owner.reserve(claim, attempts) !== true) return reconcile;
    return { state: 'waiting', reason: attempts.map(a => a.reason).join(', '),
        recheckAt: attempts.map(a => a.recheckAt!).sort()[0] } as const;
}

/** Supplied by the worker owner from the launch receipt and prelaunch session inventory, never the model result. */
export interface ReviewOrigin {
    previousSessions: ReadonlySet<string>;
    started: { attemptId: string; session: string; decisionId: string; cliIdentity: string; mode: 'new' | 'resumed' };
}

/** Only a routing check. A matching route cannot establish a verdict, approval or write. */
export function repairReviewMatches(task: Extract<RepairTask, {stage: 'review'}>, policy: RepairPolicy,
    attempt: RepairAttempt, result: { attemptId: string; provider: string; session: string; head: string; readOnly: boolean },
    currentHead: string, origin: ReviewOrigin | undefined) {
    if (result.provider === 'codex' && result.session?.trim() === 'no-thread') return false;
    if (origin?.started?.mode !== 'new' || origin.started.attemptId !== attempt.id ||
        origin.started.decisionId !== attempt.decisionId || origin.started.session !== result.session ||
        !attempt.cliIdentity || origin.started.cliIdentity !== attempt.cliIdentity ||
        origin.previousSessions?.has(result.session) !== false) return false;
    const selection = repairRoutes(task, policy);
    return selection.state === 'eligible' && attempt.status === 'reserved' && attempt.stage === 'review' &&
        attempt.id === result.attemptId && result.readOnly === true && attempt.route.readOnly === true &&
        attempt.route.provider === result.provider && !!result.session?.trim() && attempt.writerSession === task.writer.session.trim() &&
        attempt.writerModel === task.writer.model && attempt.writerEffort === task.writer.effort &&
        attempt.writerSession !== result.session.trim() && (result.provider !== 'claude' || result.session === attempt.id) &&
        currentHead === task.writer.head && result.head === currentHead && attempt.head === currentHead &&
        selection.routes.some(r => r.provider === result.provider && r.model === attempt.route.model && r.effort === attempt.route.effort);
}
