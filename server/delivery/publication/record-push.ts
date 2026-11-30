import { PublishedTargetMoved } from '../recovery/published-target/refs';
import { currentAssignment } from '../../workers/assignment-context';
import { pushArguments, forwardUpdate } from './conditional-push';
import { originalGit } from './original-git';
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { activeEffectId } from '../harness/effect';
import { artifact, digest, ownedPath, sha } from '../../store/readback-evidence';
import { sanitize } from '../../office/security';
import { settledPushBoundary } from './settled-push-boundary';
import { assertPushCredential } from '../../github/identity/push-credentials';
import type { command } from '../../workers/process';
import type { LifecycleDiagnostic } from '../../workers/lifecycle/contract';
import type { Store } from '../../store/store';
import type { TicketJob, WorkRef } from '../../../src/shared';

type Candidate = Readonly<{ head: string; branch: string; worktree: string }>;

/**
 * Whose push this is when it is not a delivery job's own: the active Effect id, its work reference and attempt, and
 * the owned directory its native capture goes in (a maintenance run keeps it under the run and candidate, #612).
 */
export interface PushCapture { effectId: string; work: WorkRef; attemptId: string; root: string }

type PushOptions =
    | { capture?: PushCapture; expectedOld?: never; beforeNative?: never }
    | { capture?: never; expectedOld: string; beforeNative: () => Promise<void> };

/** Records the one ordinary push already owned by Effects. No retry, status change or recovery admission. */
export async function recordedPush(store: Store, execute: typeof command, job: Pick<TicketJob, 'id'>, candidate: Candidate,
    guard: () => void, timeout: number, { capture, expectedOld, beforeNative }: PushOptions = {}) {
    guard();
    if (!/^[a-f0-9]{40}$/.test(candidate.head) || !/^[\w-]{1,100}$/.test(job.id)) throw new Error('Exact push capture identity is required');
    const id = capture?.effectId ?? activeEffectId(store, `harness:${job.id}:push:${candidate.head}`), effect = store.getEffect(id);
    const work = capture?.work ?? { projectId: store.project.id, kind: 'delivery', id: job.id }, attemptId = capture?.attemptId ?? job.id;
    if (!effect || effect.status !== 'dispatching' || effect.operation !== 'git-push' || effect.work.kind !== work.kind ||
        effect.work.id !== work.id || effect.work.projectId !== store.project.id || work.projectId !== store.project.id || effect.attemptId !== attemptId ||
        effect.target !== `${store.project.repository}:${candidate.branch}` ||
        digest(effect.payload) !== digest({ head: candidate.head, branch: candidate.branch, ...(expectedOld ? {expectedOld} : {}) }))
        throw new Error('The original dispatching push Effect is required before native capture');
    // Check the scoped destination and helper again before native capture, with hook qualification for App pushes.
    await assertPushCredential(store, execute, realpathSync(candidate.worktree));
    guard();
    const root = capture?.root ?? resolve(store.dataRoot, 'ticket-work', job.id);
    ownedPath(store, root);
    const directory = resolve(root, `push-${candidate.head}`);
    mkdirSync(directory, { mode: 0o700 }); // Existing capture requires read-back, never a second command.
    ownedPath(store, directory);
    const trace = resolve(directory, 'git-trace.jsonl'), intent = resolve(directory, 'intent.json');
    writeFileSync(trace, '', { flag: 'wx', mode: 0o600 });
    const traceOwnership = ownedPath(store, trace), cwd = realpathSync(candidate.worktree);
    const save = (name: string, value: unknown) => writeFileSync(resolve(directory, name), JSON.stringify(value, null, 2), { flag: 'wx', mode: 0o600 });
    const argv = pushArguments(candidate.head,candidate.branch,expectedOld);
    save('intent.json', { version: expectedOld ? 2 : 1, ...(expectedOld ? {expectedOld} : {}), effectId: id, effectSha256: digest(effect), work: effect.work, candidate,
        command: ['git', ...argv], cwd,
        trace, traceOwnership, at: store.clock.now().toISOString() });
    const intentProof = artifact(store, intent);
    let pid: number | undefined, lifecycle: LifecycleDiagnostic | undefined;
    let spawnProof: ReturnType<typeof artifact> | undefined, lifecycleProof: ReturnType<typeof artifact> | undefined;
    const authority = () => {
        const owner = store.state.coordination?.jobs?.find(j => j.id === job.id);
        const grant = owner?.publishedTargets?.at(-1), push = owner?.unsentDraftRecovery?.push;
        if (!grant || !push || push.id !== id || push.claim !== currentAssignment()?.claim.id ||
            grant.input.published !== expectedOld || owner?.head !== candidate.head || digest(store.getEffect(id)) !== digest(effect))
            throw new Error('Conditional push no longer belongs to this episode and original claim');
        return { owner, grant, identity: {effect:id,claim:push.claim,intent:digest(intentProof),head:candidate.head,expectedOld:expectedOld!} };
    };
    const finish = (error?: unknown, output = '') => {
        const savedTrace = artifact(store, trace), savedIntent = artifact(store, intent);
        if (digest(savedTrace.ownership) !== digest(traceOwnership) || digest(savedIntent) !== digest(intentProof) ||
            digest(store.getEffect(id)) !== digest(effect) ||
            spawnProof && digest(artifact(store, spawnProof.path)) !== digest(spawnProof) ||
            lifecycleProof && digest(artifact(store, lifecycleProof.path)) !== digest(lifecycleProof))
            throw new Error('Native push capture identity changed; reconcile the original command');
        let boundary: ReturnType<typeof settledPushBoundary> | undefined, unavailable = '';
        if (error && pid && lifecycle && spawnProof && lifecycleProof) {
            try { boundary = settledPushBoundary(readFileSync(trace, 'utf8'), { ...candidate, cwd, pid, lifecycle, expectedOld }); }
            catch (failure) { unavailable = sanitize(String(failure)); }
        }
        const completion = { version: 1, effectId: id, intent: intentProof, trace: savedTrace, pid,
            spawn: spawnProof, lifecycle: lifecycleProof,
            ...(expectedOld ? {forwardUpdate:!error && forwardUpdate(output,candidate.head,candidate.branch,expectedOld)} : {}),
            disposition: error ? 'command-failed' : 'command-completed', error: error ? sanitize(String(error)) : '',
            boundary, boundaryUnavailable: unavailable, at: store.clock.now().toISOString(),
            meaning: 'Diagnostic evidence only. The original Effect, hook side effects and publication read-back retain their existing gates.' };
        if (expectedOld && !error && completion.forwardUpdate) {
            const { grant, identity } = authority();
            if (grant.forwardResult || grant.forwardProof || grant.refusedPush) throw new Error('Conditional push evidence already exists');
            // Anchor the native return and intended file bytes in SQLite before writing the diagnostic copy.
            grant.forwardResult = {...identity,output:output.split(/\r?\n/).filter(line => line.startsWith(' \t')).join('\n'),
                nativeFiles:[savedTrace,...(spawnProof ? [spawnProof] : []),...(lifecycleProof ? [lifecycleProof] : [])].map(file => ({path:file.path,digest:digest(file)})),
                completionSha:sha(JSON.stringify(completion,null,2))};
            store.save();
        }
        save('completion.json',completion);
    };
    guard();
    let result: string;
    if (expectedOld) {
        try {
            await originalGit(execute,candidate.worktree)(['merge-base','--is-ancestor',expectedOld,candidate.head]);
            await beforeNative?.();
            guard();
        } catch (error) {
            // This branch exits before entering execute('git', argv). A missing PID could never prove that.
            store.transaction(() => {
                const {owner,grant,identity} = authority();
                const at = store.clock.now().toISOString();
                const receipt = {kind:'refused-before-native',episode:grant.id,...identity};
                if (!store.updateEffect(id,'dispatching',intent => {
                    intent.status = 'rejected'; intent.receipt = receipt; intent.error = sanitize(String(error));
                })) throw new Error('Conditional push changed before the native refusal was recorded');
                grant.refusedPush = identity;
                owner!.unsentDraftRecovery!.failure = {at,detail:String(error)};
                owner!.stop = structuredClone(owner!.unsentDraftRecovery!.originalStop);
                owner!.status = 'interrupted';
                if (error instanceof PublishedTargetMoved) grant.supersededAt = at;
                store.emit('published-push-unsent','The native push was refused before command invocation. Its original intent is retired.');
            });
            throw error;
        }
    }
    try {
        result = await execute('git', argv, {
            cwd: candidate.worktree, timeout, env: { GIT_TRACE2_EVENT: trace, GIT_TRACE2_ENV_VARS: '', GIT_TRACE2_CONFIG_PARAMS: '', GIT_TRACE2_PARENT_SID: '' },
            onSpawn: value => { if (pid || !Number.isSafeInteger(value) || value < 1) throw new Error('Native push PID changed'); pid = value; save('spawn.json', { pid, effectId: id, at: store.clock.now().toISOString() }); spawnProof = artifact(store, resolve(directory, 'spawn.json')); },
            onLifecycle: value => { save('lifecycle.json', value); lifecycle = value; lifecycleProof = artifact(store, resolve(directory, 'lifecycle.json')); },
        });
    } catch (error) {
        try { finish(error); }
        catch (captureError) { throw new Error(`${String(error)}; native push capture failed: ${String(captureError)}`, { cause: error }); }
        throw error; // Never turn a failed push into success or clear an uncertain Effect.
    }
    finish(undefined,result);
    if (expectedOld && !forwardUpdate(result,candidate.head,candidate.branch,expectedOld)) throw new Error('No correlated forward update on this native push');
    if (expectedOld) {
        const granted = store.state.coordination?.jobs?.find(j => j.id === job.id)?.publishedTargets?.at(-1);
        if (!granted || granted.input.published !== expectedOld || granted.forwardProof)
            throw new Error('Conditional push evidence no longer belongs to its episode');
        const done = artifact(store,resolve(directory,'completion.json'));
        granted.forwardProof = {path:done.path,sha256:done.sha256,ownership:digest(done.ownership)};
        store.save();
    }
    return result;
}
