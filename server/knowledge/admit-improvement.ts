import { checkEmployeeTarget, permitted, initiativePolicy, hasSource } from '../initiative/authorization';
import { teamFor } from '../initiative/records';
import type { Store } from '../store/store';
import type { KnowledgeImprovement } from '../../src/contracts/knowledge';
import type { FeatureManifest } from '../../src/contracts/features';
import type { PublicationReceipt } from '../features/publication';
import type { EffectIntent } from '../../src/shared';
import { executeGitHubWrite, reconcileGitHubWrite, selectGitHubWriter } from '../github/identity/write-boundary';
import { writerSuccessor } from '../github/identity/writer-successor';
import { holdReason } from '../office/project-holds';
import { improvementDigest, IMPROVEMENT_POLICY } from './propose-improvements';
import { improvementManifest, improvementMarker, improvementProvider } from './improvement-publication';
import { retryDelay } from './run-retrospective';
import { linkedRepairGap } from './linked-repair-gate';
import { improvementIncidentKey } from './improvement-incident';
import { checkExistingWork, improvementConflict } from './improvement-coverage';

const manifestMatchesProject = (store: Store, manifest?: FeatureManifest) =>
    !manifest || manifest.destination === store.project.repository && manifest.provider === store.project.provider;

const destinationMatches = (store: Store, item: KnowledgeImprovement) =>
    item.destination === store.project.id && (item.repository === undefined || item.repository === store.project.repository) &&
    manifestMatchesProject(store, item.manifest);

const receiptMatches = (item: KnowledgeImprovement, receipt: PublicationReceipt) =>
    !!receipt?.key && !!receipt.url && (!item.providerId || item.providerId === receipt.key) && (!item.url || item.url === receipt.url);

/** `controls: false` ignores only the temporary office controls (learning disabled, pause, drain). */
export function improvementEligible(store: Store, item: KnowledgeImprovement, controls = true): boolean {
    if (item.origin === 'initiative' || item.id.startsWith('employee-')) {
        if (!permitted(store,item,controls) || !destinationMatches(store,item) || item.digest !== improvementDigest(item)) return false;
        const q = teamFor(store).inquiries.find(q => q.improvement === item.id);
        return !!q && hasSource(store,q);
    }
    const grant = store.state.knowledge?.improvementGrant;
    const incidents = item.incidents.map(id => improvementIncidentKey(store, id));
    return (!controls || !!store.state.knowledge?.enabled && !store.state.paused && !store.state.draining) && !!grant?.enabled && grant.policy === IMPROVEMENT_POLICY && grant.projectId === store.project.id && !!grant.source &&
        destinationMatches(store, item) && item.origin === 'work' && incidents.every(Boolean) && new Set(incidents).size >= 2 &&
        !!item.evidence.length && !!item.cause && !!item.change && !!item.regression && !!item.acceptance.length &&
        item.digest === improvementDigest(item) &&
        !item.incidents.some(id => store.state.knowledge?.followups?.some(followup => followup.id === id && holdReason(store.project, followup.key)) || store.state.coordination?.jobs?.some(job => id === `job:${job.id}` && holdReason(store.project, job.key)) || store.state.tickets.some(ticket => id === `ticket:${ticket.runId}` && holdReason(store.project, ticket.key)));
}
/** Independent create/assign/queue grant. Feature approvals are never invented or invoked. */
export async function admitImprovement(store: Store, id: string, provider: import('../features/publication').FeaturePublisher & { closed?(key: string): Promise<boolean>; openItems(): Promise<{ key: string; text: string; url: string }[]>; verifyFinal: NonNullable<import('../features/publication').FeaturePublisher['verifyFinal']> } = improvementProvider(store, id), checkTarget = checkEmployeeTarget): Promise<void> {
    let item = store.state.knowledge?.improvements?.find(item => item.id === id);
    if (!item || item.status === 'closed') return;
    if (item.status === 'open' || item.origin === 'initiative' && item.status === 'uncertain' && item.providerId &&
        !permitted(store,item,false) && item.effectIds.every(id=>store.getEffect(id)?.status==='verified') &&
        item.effectIds.some(id=>store.getEffect(id)?.operation==='improvement-create')) {
        const status = item.status;
        if (store.state.paused || store.state.draining) return;
        item.nextCheckAt = new Date(store.clock.now().getTime() + 86400000).toISOString();
        if (!destinationMatches(store, item)) {
            item.detail = 'Review the original improvement publication in its saved destination before checking closure.';
            store.save();
            return;
        }
        store.save();
        const key = item.providerId, { repository, provider: owningProvider } = store.project;
        try {
            if (key && await provider.closed?.(key) && store.project.repository === repository && store.project.provider === owningProvider &&
                item.status === status && item.providerId === key && destinationMatches(store, item)) {
                item.status = 'closed';
                item.detail = 'Owning provider confirms this improvement is closed; original incident outcomes remain separate.';
                store.save();
            }
        } catch { /* Unavailable read preserves externally-open capacity. */ }
        return;
    }
    const policy = item.origin === 'initiative' ? initiativePolicy : IMPROVEMENT_POLICY;
    const grantIdentity = () => policy === initiativePolicy ? JSON.stringify([policy,teamFor(store).grant]) : JSON.stringify(store.state.knowledge?.improvementGrant);
    const digest = item.digest, grant = grantIdentity();
    // Set only when the sole failed check is a temporary office control; authorization or source changes leave it false.
    let controlOnly = false;
    const current = () => {
        const value = store.state.knowledge?.improvements?.find(item => item.id === id);
        controlOnly = false;
        if (!value || value.digest !== digest || grant !== grantIdentity() || !improvementEligible(store, value)) {
            controlOnly = !!value && value.digest === digest && grant === grantIdentity() && improvementEligible(store, value, false);
            throw new Error('Improvement authorization, specification or source controls changed');
        }
        return value;
    };
    const readBackItem = (intent: Readonly<EffectIntent>) => {
        const value = store.state.knowledge?.improvements?.find(entry => entry.id === id);
        if (!value || intent.target !== store.project.repository || !destinationMatches(store, value))
            throw Error('Review the original improvement publication in its saved destination');
        return value;
    };
    // An already verified write must retain its original identity even if further dispatch was revoked.
    const rememberVerified = (effectId:string) => {
        const intent=store.getEffect(effectId);
        if (intent?.status!=='verified') return;
        const value=readBackItem(intent);
        if (intent.work.id!==id || intent.work.projectId!==store.project.id || intent.work.kind!=='issue' ||
            intent.attemptId!==digest || !intent.operation.startsWith('improvement-') || !value.effectIds.includes(effectId))
            throw Error('Improvement receipt binding changed');
        const receipt=intent.receipt as PublicationReceipt;
        if (!receiptMatches(value,receipt)) throw Error('Improvement identity changed');
        if (value.providerId===receipt.key && value.url===receipt.url) return;
        store.transaction(()=>{ value.providerId=receipt.key; value.url=receipt.url; });
    };
    const readBack = async (intent: Readonly<EffectIntent>) => {
        readBackItem(intent);
        const result = await provider.readBack(intent);
        const value = readBackItem(intent);
        const saved = intent.receipt as PublicationReceipt | null;
        if (result.verified && (!receiptMatches(value, result.receipt) ||
            saved && (saved.key !== result.receipt.key || saved.url !== result.receipt.url)))
            throw Error('Improvement read-back differs from the original publication identity');
        return { ...result, receipt: saved ?? result.receipt, requireUnchangedIntent: true };
    };
    try {
        // Read-back settles the original effect even after authority is revoked. It grants no new write.
        for (const effectId of item.effectIds) {
            const prior = store.getEffect(effectId);
            if (prior && ['uncertain', 'dispatching'].includes(prior.status)) {
                if (!await reconcileGitHubWrite(store, effectId, readBack)) throw new Error('Original publication remains uncertain; never resend');
            }
            rememberVerified(effectId);
        }
        current();
        if (item.status === 'proposed' && (store.state.knowledge!.improvements || []).filter(other => other.id !== id && ['reserved', 'publishing', 'uncertain', 'open'].includes(other.status)).length >= 3) return;
        if (policy===initiativePolicy && !item.providerId) {
            await checkTarget(store,item);
            if (store.state.knowledge?.improvements?.find(i=>i.id===id)?.status==='closed') return;
            current();
        }
        const savedManifest = item.manifest;
        if (!savedManifest) {
            const open = await provider.openItems();
            const linked = await linkedRepairGap(store, item.incidents.map(id => improvementIncidentKey(store, id)!).filter(Boolean), open, provider.closed?.bind(provider));
            if (linked) throw new Error(linked);
            checkExistingWork(store, item, open);
            const conflict = improvementConflict(store, item);
            if (conflict) throw Error(conflict);
            const manifest = await improvementManifest(store, item, provider);
            await provider.validate(manifest); current();
            store.transaction(() => { const value = current(); if ((store.state.knowledge!.improvements || []).filter(other => other.id !== id && ['reserved', 'publishing', 'uncertain', 'open'].includes(other.status)).length >= 3) throw new Error('Improvement capacity changed before reservation'); Object.assign(value, { manifest, grant: policy, status: 'reserved' }); });
        }
        const manifest = current().manifest!, row = manifest.items[0];
        for (const operation of row.operations) {
            item = current();
            const effectId = writerSuccessor(store, `improvement:${id}:${operation.id}`), marker = improvementMarker(id);
            const prior = store.getEffect(effectId);
            if (prior && ['uncertain', 'dispatching'].includes(prior.status) && !await reconcileGitHubWrite(store, effectId, readBack)) throw new Error('Original publication remains uncertain; never resend');
            const verified = store.getEffect(effectId);
            let receipt: PublicationReceipt;
            if (verified?.status === 'verified') receipt = verified.receipt as PublicationReceipt;
            else {
                const key = item.providerId || '';
                // The writer is selected before the publication records this Effect id.
                const payload = { item: row, operation, key, marker, ...(store.project.provider === 'github' && (!prior || (prior.payload as { additiveOwners?: boolean }).additiveOwners) ? { additiveOwners: true } : {}) };
                const writer = await selectGitHubWriter(store, { id: effectId, operation: `improvement-${operation.kind}`, target: store.project.repository, payload });
                store.transaction(() => { const value = current(); value.status = 'publishing'; if (!value.effectIds.includes(effectId)) value.effectIds.push(effectId); });
                receipt = await executeGitHubWrite(store, { id: effectId, work: { projectId: store.project.id, kind: 'issue', id }, attemptId: digest, operation: `improvement-${operation.kind}`, target: store.project.repository,
                    authorization: policy, payload, expectedState: { digest, grant },
                    preflight: async () => {
                        await provider.preflight(row, operation, key, store.getEffect(effectId) ?? undefined);
                        if (operation.kind === 'create') {
                            const open = await provider.openItems();
                            const linked = await linkedRepairGap(store, current().incidents.map(id => improvementIncidentKey(store, id)!).filter(Boolean), open, provider.closed?.bind(provider));
                            if (linked) throw new Error(linked);
                            checkExistingWork(store, current(), open);
                        }
                        current();
                    },
                    claim: () => operation.kind === 'create' ? improvementConflict(store, current()) : undefined,
                    dispatch: () => { current(); return provider.dispatch(row, operation, key, marker); },
                    verify: receipt => provider.verify(receipt, operation, store.getEffect(effectId) ?? undefined) }, {}, writer);
            }
            rememberVerified(effectId);
            if (!receiptMatches(current(),receipt)) throw Error('Improvement identity changed');
        }
        item = current();
        if (!await provider.verifyFinal(row, { key: item.providerId!, url: item.url! })) throw new Error('Final content, assignment or pickup visibility is unverified');
        store.transaction(() => { const value = current(); value.status = 'open'; value.detail = 'Publication verified; normal project intake and delivery gates apply.'; delete value.reconcileAttempts; });
    } catch (error) {
        item = store.state.knowledge?.improvements?.find(item => item.id === id);
        if (item) {
            const unsettled = item.effectIds.some(effect => ['dispatching', 'uncertain'].includes(store.getEffect(effect)?.status || ''));
            // A prepared employee manifest stays reserved during a pause. Dispatched writes always reconcile first.
            if (controlOnly && policy===initiativePolicy && item.manifest && !item.providerId && !unsettled &&
                !item.effectIds.some(id=>store.getEffect(id)?.dispatchedAt)) {
                item.status = 'reserved';
                item.detail = 'Publication paused before dispatch. Recheck authority and target when resumed.';
                item.nextCheckAt = new Date(store.clock.now().getTime()+60000).toISOString();
                store.save();
                return;
            }
            // A pause, drain or disable that lands while the request waits defers an unreserved, undispatched proposal; queueImprovements re-admits it.
            if (controlOnly && item.status === 'proposed' && !item.manifest && !item.providerId && !unsettled && (policy===initiativePolicy || store.state.paused || store.state.draining || !store.state.knowledge?.enabled)) {
                item.detail = 'Admission deferred before any write: the project was paused, draining or had learning disabled. It is queued again when those controls clear.';
                store.save();
                return;
            }
            item.status = unsettled || item.providerId ? 'uncertain' : 'needs-input'; item.detail = String(error).slice(0, 600);
            // queueImprovements schedules the next read-back at this deadline; the request itself completes.
            item.reconcileAttempts = (item.reconcileAttempts || 0) + 1;
            item.nextCheckAt = new Date(store.clock.now().getTime() + retryDelay(item.reconcileAttempts)).toISOString();
            store.save();
        }
    }
}
