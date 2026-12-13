import { RepairStop } from './repair-stop';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { Incident } from '../../src/contracts/incidents';
import { approvedBot, publishApproved } from './automated-publication';
import { authorizeRepair, diagnosisOnly, hasPublicationRoutes } from './authorize-repair';
import { displayIncident, isDisplayRecovery } from '../incidents/display-check';
import { displayPolicy, permittedDisplay } from './display-authority';
import { followAction } from './follow-action';
import { supportsGeneratedUpdates } from './follow-deploy';
import type { FollowSession } from './follow-checkpoint';
import { inspectRepair } from './follow-inspect';
import type { followOffice } from './follow-office';
import { boundFix, followRepair, scopedBindings, type Follow } from './follow-repair';
import { followWorker, type DiagnosisEvidence } from './follow-worker';
import { command } from '../workers/process';
import { TrialGitHub } from './trial-github';
import { repairMain } from './repair-main';
import { publicationRoutes } from './publication-identity';
import { currentCase, repairCase, validatedBindings } from './repair-case';
import { repairPairReady } from './repair-pair';
import { requireProof } from './trial-github';
import { trialAction } from './trial-proof';

type Office = ReturnType<typeof followOffice>;
type Input = { session: FollowSession; data: string; dir: string; office: Office; row: Follow; current(): boolean;
    generated?: { capable: typeof supportsGeneratedUpdates; verify: typeof repairMain } };
const defaults = { approvedBot, publishApproved, inspectRepair, followWorker };

/** A display-only correction cannot repair a worker contract. Require at least one exact,
 * dispatchable route so deployment could actually produce recovery evidence. */
function displayEligible(incident: Incident | undefined) {
    if (incident && displayIncident(incident)) return true;
    return !!incident && incident.cause.source === 'stopped-work' && incident.cause.author === 'harness' &&
        incident.cause.kind === 'display-regression' &&
        incident.subjects.filter(s => s.status === 'open').every(s => s.kind === 'delivery');
}
export function permitsRepair(row: Follow, i: Incident, { policy, hash }: Pick<FollowSession,'policy'|'hash'>) {
    const grant = policy.grant;
    if (!displayPolicy(policy, row) || isDisplayRecovery(i) && !permittedDisplay(policy, i, row.source)) return false;
    if (row.policy !== hash || policy.mode !== 'deliver' || !grant || grant.source !== row.source || grant.claim !== row.key ||
        !displayEligible(i) ||
        row.key !== repairCase(i).key || row.id !== i.id) return false;
    const bindings = validatedBindings(i, i.repair?.subjects ?? repairCase(i).subjects, grant.bindings);
    return !!bindings?.some(b => b.disposition === 'route');
}

export function operations(input: Input, wiring = defaults) {
    const { session, data, dir, office, row, current } = input;
    const { policy, store, journal } = session;
    const { repositoryId, hook } = policy;
    const bot = wiring.approvedBot(data, repositoryId, hook);
    let incident: Incident | undefined;
    let drift: string | undefined;
    const recordDrift = (reason: string) => { drift = reason; };
    const live = async (idle = false) => {
        incident = undefined;
        const found = await office.active(row.id, row, idle, recordDrift, current);
        if (!current() || idle && !found) return null;
        // Retain the original issue solely for recognizing an already started episode on the unpinned read.
        const identity = found ?? (drift ? null : await office.active(row.id, { issue: row.issue }, idle));
        if (!current()) return null;
        if (identity && identity.instance !== row.instance) recordDrift('Office instance changed.');
        else if (identity && identity.source !== row.source) recordDrift('Office source release changed.');
        if (drift || !found || repairCase(found.incident).key !== row.key) return null;
        incident = found.incident;
        return incident;
    };
    const inspect = () => {
        drift = undefined;
        return wiring.inspectRepair({ store, row, bot, policy, dir, data, current, incident: live, caseDrift: recordDrift });
    };
    const approved = () => !!incident && current() && permitsRepair(row, incident, session);
    const recheck = async (packet?: DiagnosisEvidence) => {
        const fresh = await inspect();
        if (!fresh || !currentCase(fresh.incident, row.key, row.issue ?? null, store.clock.now())) return false;
        if (packet && (packet.incident.id !== fresh.incident.id || packet.incident.fingerprint !== fresh.incident.fingerprint ||
            packet.incident.revision !== fresh.incident.revision || packet.incident.revision !== fresh.revision ||
            packet.release.commit !== fresh.source)) return false;
        const step = authorizeRepair(fresh);
        if (!row.diagnosis) return step.step === 'issue' || diagnosisOnly(fresh, step);
        return approved() && step.step === 'reproduce';
    };
    const worker = wiring.followWorker(policy, row, dir, data, bot, current, recheck, () => office.evidence(row.id),
        undefined, undefined, () => { requireProof(current()); journal.save(row); });
    const { capable, verify } = input.generated ?? { capable: supportsGeneratedUpdates, verify: repairMain };
    const idle = async (expectedMain?: string) => {
        const fresh = await inspect();
        if (!fresh || !hasPublicationRoutes(fresh.publication) || !boundFix(row, fresh.incident) || !approved()) return false;
        let latest = await live(true);
        if (!latest || latest.revision !== fresh.revision) return false;
        const step = authorizeRepair(fresh);
        if (step.step !== 'observe' || step.merge !== row.merge || fresh.merge?.onMain !== true ||
            expectedMain !== undefined && expectedMain !== fresh.search.main) return false;
        if (fresh.search.main !== row.merge) {
            if (!capable(data) || !await verify(new TrialGitHub(store, bot, join(dir, 'candidate'), command),
                row, fresh.search.main, current)) return false;
            latest = await live(true);
            if (!latest || latest.revision !== fresh.revision || !capable(data)) return false;
        }
        const fix = boundFix(row, latest);
        return latest.state === 'shipped' && !!fix && fix.onMain && !fix.deployed && !fix.withdrawn &&
            isDeepStrictEqual(fix.bindings, scopedBindings(latest, policy.grant!.bindings)) && approved() &&
            hasPublicationRoutes(publicationRoutes(store, data, bot, policy));
    };
    return { idle, async step(claim: string, reserve: (value: Follow) => void) {
        const result = await followRepair(row, {
            save(next) { requireProof(current()); journal.save(next); },
            async inspect() {
                const fresh = await inspect();
                return fresh && policy.mode === 'deliver' && !row.candidate && !await repairPairReady(policy, data, current)
                    ? { ...fresh, repairPairPending: true } : fresh;
            },
            drift: () => drift, approved, publication: (step, input) => followAction(row, step, input), idle,
            async diagnose() {
                const diagnosis = await worker.diagnose();
                if (diagnosis.route === 'display' && !displayEligible(incident)) return { ...diagnosis, route: 'sensitive' };
                return diagnosis;
            },
            async prepare(branch) {
                try { return await worker.prepare(branch); }
                catch (error) {
                    if (drift === 'Office source release changed.') throw new RepairStop('source');
                    if (drift === 'Office instance changed.') throw new RepairStop('instance');
                    if (drift === 'changed or expired repair') throw new RepairStop('expired');
                    throw error;
                }
            },
            refused(action, id) {
                const effect = store.getEffect(id);
                if (!current() || effect?.status !== 'rejected' || effect.dispatchedAt !== '' || effect.verifiedAt !== '' ||
                    effect.receipt !== null) return false;
                const route = trialAction(id, action);
                return effect.id === id && effect.authorization === 'office-repair' &&
                    isDeepStrictEqual(effect.work, { projectId: store.project.id, kind: 'reconciliation', id: row.key }) &&
                    effect.operation === route.operation && effect.target === route.target &&
                    isDeepStrictEqual(effect.payload, route.payload);
            },
            async publish(action, id) {
                const cwd = row.candidate ? join(dir, 'candidate') : policy.repo;
                const verify = async () => {
                    if (action.kind === 'issue' && !await repairPairReady(policy, data, current)) return false;
                    const fresh = await inspect();
                    if (!fresh || !approved()) return false;
                    const step = authorizeRepair(fresh);
                    return 'intent' in step && step.step === action.kind && step.intent === id &&
                        isDeepStrictEqual(followAction(row, action.kind, fresh), action);
                };
                const prior = store.getEffect(id);
                if (!prior || prior.status === 'prepared') requireProof(await verify());
                return (await wiring.publishApproved({ store, data, cwd, repositoryId, hook, id, claim, repair: row.key, source: row.source,
                    current, action, recheck: verify })).record;
            },
            async event(event, reserve) {
                const fresh = await inspect();
                requireProof(fresh && approved());
                const step = authorizeRepair(fresh);
                requireProof('event' in step && isDeepStrictEqual(event, step.event) && current());
                reserve();
                await office.event(row.id, event);
            },
            async inspectRelease() {
                const latest = await office.inspectRelease(row.id, { source: row.source, manifestDigest: row.manifestDigest });
                incident = latest.incident;
                return latest;
            },
            async deploy() { requireProof(current()); reserve(structuredClone(row)); return true; },
        });
        return result;
    } };
}
