import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { EffectIntent } from '../../../../src/shared';
import type { Execute } from '../../../delivery/board/project-graphql';
import { readRepo } from '../../../delivery/intake/dependabot/qualify';
import { matchesPatchTarget } from '../../../delivery/publication/compare-patch-history';
import { readDescriptionHistory } from '../../../delivery/publication/description-history';
import { observeMetadataPatch, type PatchRead } from '../../../delivery/publication/observe-metadata-patch';
import { sanitize } from '../../../office/security';
import { digest } from '../../../store/readback-evidence';
import { EffectUncertainError, type EffectOperation } from '../../../store/effects';
import type { Store } from '../../../store/store';
import { canonicalDigest } from '../route-entry';
import { executeGitHubWrite, reconcileGitHubWrite, selectGitHubWriter, type GitHubWriteOptions } from '../write-boundary';
import { bindEditPacket, EditTrialPacket, editPatchTarget, editPreState, type BoundEditTrial, type EditPayload } from './edit-packet';
import { editQualification } from './edit-qualification';
import { assertSavedTrial, isTrialWriter, TRIAL_AUTHORIZATION, trialExpectedState, trialWork } from './saved-trial';
import { scopedReads } from './scoped-reads';
import { describeReads, scopedReadShortfall, type ScopedReadReport } from './scoped-read-report';
import { admitBound } from './trial-admission';
import { isSuccessorOf } from './trial-packet';
import { refuse } from './trial-refusal';
import { trialResult, type AppTrialResult } from './trial-result';
import { observePull } from './trial-target';

/** `check` reads and binds only; `run` sends the one approved body edit, or reads back the Effect already attempted. */
export const EditTrialRequest = z.strictObject({ mode: z.enum(['check', 'run']), packet: EditTrialPacket });
/** The canonical read after the PATCH, with the pull request opener and any saved App-scoped read report. */
export interface EditReceipt { number: number; head: string; contentSha256: string; openerId: number | null; scopedReads?: ScopedReadReport }
type EditAttemptReceipt = EditReceipt | { scopedReads: ScopedReadReport };
export type EditTrialResult = Omit<AppTrialResult, 'receipt'> & { receipt: EditReceipt | null; reads: ScopedReadReport | null };

const inProgress = new WeakMap<Store, Set<string>>();

/** The shared trial admission, and no Office job or bot adoption owns the pull request: the trial needs an unowned scratch PR. */
export function admitEdit(store: Store, packet: EditTrialPacket): BoundEditTrial {
    const trial = admitBound(store, bindEditPacket(store.project, packet)), coordination = store.state.coordination;
    if (coordination?.jobs?.some(job => job.pr === trial.number && !['completed', 'cancelled'].includes(job.status)) ||
        coordination?.adoptions?.some(adoption => adoption.pr === trial.number))
        refuse(`an Office job owns pull request #${trial.number}; the trial needs an unowned scratch pull request`);
    return trial;
}

/** The live title, body and edit history, in the form the packet's pre-state digest binds, read only at the approved open target. */
async function preState(store: Store, execute: Execute, trial: BoundEditTrial) {
    const history = await readDescriptionHistory(store, execute, trial.number);
    if (!matchesPatchTarget(history, editPatchTarget(trial))) refuse('the pull request is not open at its approved head and base');
    return editPreState(history);
}
const facts = (trial: BoundEditTrial) => ({ repository: trial.packet.repository, number: trial.number, target: trial.target, head: trial.edit.pull.head.sha, issue: trial.edit.issue });

/** Read-only, under the write's credential: the pull request at its approved identity, head and base, showing the approved title and body. */
function canonical(store: Store, execute: Execute, trial: BoundEditTrial): PatchRead<EditReceipt> {
    return async sink => {
        const pr = await readRepo(store, execute, `pulls/${trial.number}`), { pull, before, body } = trial.edit;
        sink?.response(pr);
        if (pr?.number !== trial.number || pr.id !== pull.id || pr.node_id !== pull.nodeId || pr.html_url !== trial.target || pr.state !== 'open' ||
            pr.merged !== false || pr.head?.sha !== pull.head.sha || pr.head?.ref !== pull.head.ref || pr.base?.ref !== pull.base.ref) {
            sink?.refused('pull request target differs');
            return null;
        }
        if (pr.title !== before.title || pr.body !== body) {
            sink?.refused('selected content differs');
            return null;
        }
        const openerId = typeof pr.user?.id === 'number' ? pr.user.id : null;
        return { number: trial.number, head: pr.head.sha, contentSha256: digest({ title: pr.title, body: pr.body }), openerId };
    };
}

/** The patch observer of this trial; `matched` hears that the baseline was read at the exact approved pre-state. */
function observer(store: Store, execute: Execute, trial: BoundEditTrial, matched?: () => void) {
    const { before } = trial.edit;
    return observeMetadataPatch(store, execute, editPatchTarget(trial), history => {
        const same = history.title === before.title && history.body === before.body && isDeepStrictEqual(history.revision, before.revision);
        if (same) matched?.();
        return same;
    });
}

/** Read-only, under the saved writer: never a PATCH, never a qualification, and never a new read report. */
async function reconcile(store: Store, execute: Execute, trial: BoundEditTrial): Promise<void> {
    const watch = observer(store, execute, trial), read = canonical(store, execute, trial);
    await reconcileGitHubWrite<EditReceipt | null>(store, trial.packet.effectId, async saved => {
        const receipt = await watch.read(trial.packet.effectId, 'reconciliation', read);
        const scopedReads = (saved.receipt as EditAttemptReceipt | null)?.scopedReads;
        return { verified: receipt !== null, receipt: receipt && { ...receipt, scopedReads } };
    });
}

/**
 * Sends the trial once through the write boundary and Effects, as `trial-comment.ts` does, with the patch observer.
 * The credential check runs under the App token minted for `rest-update-pull`: first every read a `pr-edit` adapter
 * makes (any not `ok` rejects the intent unsent, its saved error naming each outcome), then the target, then the exact
 * approved title, body and history, which must also be what the observer's baseline saw. The claim admits again.
 * Returns the read report this attempt made, if any.
 */
async function dispatch(store: Store, execute: Execute, trial: BoundEditTrial): Promise<ScopedReadReport | undefined> {
    const { packet, payload, target } = trial, id = packet.effectId;
    let baseline = false, reads: ScopedReadReport | undefined;
    const watch = observer(store, execute, trial, () => { baseline = true; }), read = canonical(store, execute, trial);
    const options: GitHubWriteOptions = {
        preState: () => preState(store, execute, trial), patchObserver: watch,
        credentialCheck: async () => {
            reads = await scopedReads(store, execute, facts(trial), 'app');
            // Saved before any refusal, so a rejected trial keeps each outcome on its receipt too.
            const report = reads;
            store.updateEffect(id, 'prepared', current => { current.receipt = { scopedReads: report }; });
            if (scopedReadShortfall(reads, `app:${packet.installationId}`)) throw new Error(`The App-scoped reads did not all pass: ${describeReads(reads)}`);
            await observePull(store, execute, packet, trial.edit.pull, target);
            if (canonicalDigest(await preState(store, execute, trial)) !== packet.beforeDigest) throw new Error('The pull request title, body or edit history changed before dispatch');
            if (!baseline) throw new Error('The edit history baseline was not observed at the approved pre-state');
        },
        trial: { installationId: packet.installationId, repositoryId: packet.repositoryId, admit: () => { admitEdit(store, packet); } },
    };
    const operation: EffectOperation<EditPayload, EditAttemptReceipt> = {
        id, work: trialWork(trial), attemptId: id,
        operation: trial.operation, target, authorization: TRIAL_AUTHORIZATION, payload, expectedState: trialExpectedState(trial),
        preflight: async () => { admitEdit(store, packet); },
        claim: () => {
            try { admitEdit(store, packet); }
            catch (error) { return error instanceof Error ? error.message : String(error); }
        },
        // Body only: the title is never sent.
        dispatch: async value => {
            if (!reads) throw new Error('The claimed trial has no App-scoped read report');
            const evidence = { scopedReads: reads };
            if (!store.updateEffect(id, 'dispatching', current => { current.receipt = evidence; }))
                throw new Error('The trial was settled before its read report could be saved');
            const patch = () => execute('gh', ['api', `repos/${packet.repository}/pulls/${value.number}`, '--method', 'PATCH', '--input', '-'],
                { cwd: store.project.repo, input: JSON.stringify({ body: value.body }), timeout: 60000 });
            const receipt = await watch.dispatch(id, patch, read);
            return receipt ? { ...receipt, ...evidence } : evidence;
        },
        verify: async receipt => 'contentSha256' in receipt ? { verified: true, qualification: editQualification(store.getEffect(id)) } : false,
    };
    const selected = await selectGitHubWriter(store, operation, options);
    if (!isTrialWriter(selected?.writer, trial)) refuse('the write boundary did not select the approved App trial writer');
    if (!store.getEffect(id)) admitEdit(store, packet);
    try { await executeGitHubWrite(store, operation, options, selected); }
    catch (error) {
        if (!(error instanceof EffectUncertainError || store.getEffect(id)?.status === 'rejected')) throw error;
    }
    return reads;
}

/**
 * The comment trial's answer, plus the read report. `qualified` also needs the same evidence promotion checks: the
 * saved qualification recomputes from the dispatch observation, and every read passed under the App token.
 */
function result(intent: Readonly<EffectIntent> | undefined, trial: BoundEditTrial, mode: AppTrialResult['mode'], failure?: string, attempt?: ScopedReadReport): EditTrialResult {
    const base = trialResult(intent, trial, mode, failure), saved = intent?.receipt as EditAttemptReceipt | null | undefined;
    const receipt = saved && 'contentSha256' in saved ? saved : null;
    const reads = saved?.scopedReads ?? attempt ?? null;
    const qualified = base.qualified && isDeepStrictEqual(editQualification(intent), intent?.qualification) &&
        !scopedReadShortfall(receipt?.scopedReads, `app:${trial.packet.installationId}`);
    const next = qualified === base.qualified ? base.next : 'Delivered but not qualified: the trial is spent; it is never sent again.';
    return { ...base, receipt, reads, qualified, next };
}

async function invoke(store: Store, execute: Execute, mode: AppTrialResult['mode'], packet: EditTrialPacket): Promise<EditTrialResult> {
    const shape = bindEditPacket(store.project, packet), id = packet.effectId, saved = store.getEffect(id);
    const prefixed = store.db.prepare('SELECT id FROM effects WHERE substr(id, 1, ?) = ?').all(id.length + 1, `${id}:`) as { id: string }[];
    if (prefixed.some(row => isSuccessorOf(id, row.id))) refuse('an Effect derived from this trial id exists; reconcile it separately');
    if (saved) {
        assertSavedTrial(saved, shape);
        if (saved.status === 'rejected') refuse('the approved trial Effect was already refused or rejected; it is never sent again or replaced');
        if (saved.status === 'verified' || mode === 'check' && saved.status !== 'prepared') return result(saved, shape, mode);
        if (saved.status === 'dispatching' || saved.status === 'uncertain') {
            try { await reconcile(store, execute, shape); }
            catch (error) { return result(store.getEffect(id), shape, mode, sanitize(error instanceof Error ? error.message : String(error))); }
            return result(store.getEffect(id), shape, mode);
        }
    }
    const trial = admitEdit(store, packet);
    await observePull(store, execute, packet, trial.edit.pull, trial.target);
    if (mode === 'check') {
        if (canonicalDigest(await preState(store, execute, trial)) !== packet.beforeDigest) refuse('the pull request title, body or edit history is not the approved pre-state');
        const reads = await scopedReads(store, execute, facts(trial), 'operator');
        if (scopedReadShortfall(reads, 'operator')) refuse(`the bound pull request, issue link or history does not read as approved: ${describeReads(reads)}`);
        admitEdit(store, packet);
        return result(store.getEffect(id), trial, mode, undefined, reads);
    }
    if (saved?.status === 'prepared') admitEdit(store, packet);
    const reads = await dispatch(store, execute, trial);
    return result(store.getEffect(id), trial, mode, undefined, reads);
}

/**
 * The approved pull request description trial on its configured project: the packet must equal the pending `pr-edit`
 * entry, the store and GitHub; then one body-only PATCH is sent once through Effects as the App, or the Effect already
 * attempted under this id is read back under its saved writer. It qualifies only from the App's own observed edit and
 * never promotes. A rejected trial is spent.
 */
export async function appTrialPrEdit(store: Store, execute: Execute, input: unknown): Promise<EditTrialResult> {
    const { mode, packet } = EditTrialRequest.parse(input);
    const running = inProgress.get(store) ?? new Set<string>();
    inProgress.set(store, running);
    if (running.has(packet.effectId)) refuse('another invocation of this trial is in progress');
    running.add(packet.effectId);
    try { return await invoke(store, execute, mode, packet); }
    finally { running.delete(packet.effectId); }
}
