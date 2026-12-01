import { realpathSync } from 'node:fs';
import { isAbsolute, resolve } from 'node:path';
import { z } from 'zod';
import { QualificationRecord } from '../../workers/launch-qualification';
import { V2LaunchProof, v2LaunchProofMatches } from '../../workers/maintenance-launch-proof';
import { maintenanceVersionMatches } from '../../workers/maintenance-version';
import { policyId, providerFor, type MaintenanceLaunchPolicy } from '../../workers/maintenance-launch';
import type { Role, WorkTime } from '../../../src/shared';
import type { Store } from '../../store/store';
import type { MaintenanceRun } from '../../../src/shared';

const LaunchRecord = z.object({
    workerId: z.string().min(1), stage: z.string().min(1), policy: z.string().min(1),
    executable: QualificationRecord.shape.executable, recordSha256: z.string().regex(/^[a-f0-9]{64}$/),
    args: z.array(z.string()).min(1), cwd: z.string().min(1), at: z.iso.datetime(),
    v2: V2LaunchProof.optional(),
}).strict();
type RecordedPolicy = MaintenanceLaunchPolicy & { id: string; scratch?: string | null };
interface OriginalV2Launch {
    work: Pick<WorkTime, 'id' | 'stage' | 'requestId' | 'role' | 'provider' | 'requestedModel' | 'requestedEffort'>;
    read: (file: 'schema.json' | 'maintenance-qualification.json') => string;
    schemaPath: string;
}

/**
 * The two directories a versioned (#612) maintenance worker's records must show for its read-back, validated
 * separately. `worktree` is the assignment's candidate (`assignment.scope.worktree`): the policy it saved names it,
 * and it must be the primary checkout (a reader with no candidate yet) or a candidate this run recorded. `process` is
 * where the child actually ran, which its native session records: the same directory, except for a checks runner,
 * which starts in its own private scratch, so its saved policy scratch must be the one its retained launch record
 * shows. Anything else is a mismatch.
 */
export function versionedWorkerDirectories(store: Pick<Store, 'project'>, run: Pick<MaintenanceRun, 'publication' | 'steps' | 'publicationVersion' | 'acceptancePolicy'> & Partial<Pick<MaintenanceRun, 'id'>>,
    assignment: { id: string; stage: string; role: Role; maintenancePolicy: RecordedPolicy }, launch: unknown, spawned: boolean, original?: OriginalV2Launch): { worktree: string; process: string } {
    const policy = assignment.maintenancePolicy, cwd = policy.cwd;
    const v2 = run.publicationVersion === 2;
    if (v2 ? !run.id || store.project.repository !== 'JFusco/cms-field-vocabulary'
        || !maintenanceVersionMatches(store.project.id, { ...run, id: run.id }, assignment.stage, assignment.role, policy)
        : policy.version !== 1 || policy.enrollment !== undefined || policy.attemptId !== undefined || run.publicationVersion !== undefined && run.publicationVersion !== 1)
        throw new Error('The original maintenance launch policy version or enrollment does not match its run');
    const real = (path: string) => { try { return realpathSync(path); } catch { return resolve(path); } };
    // A harness-prepared candidate, or a legacy group's verified candidate carried forward into versioned readers and checks.
    // An editor in its private clone ran in the clone the harness recorded for it, and only there; every other worker
    // ran in the primary checkout or a real candidate, never in a clone.
    const clones = (run.publication?.candidates || []).flatMap(candidate => candidate.editor ? [candidate.editor.worktree] : []);
    if (policy.kind === 'editor' && policy.isolation === 'private') {
        const binding = policy.candidate, source = policy.source;
        const own = binding && source && binding.worktree === cwd && (run.publication?.candidates || []).filter(({ editor }) =>
            editor?.worktree === cwd && editor.branch === binding.branch && editor.gitDir === binding.gitDir && editor.gitDir === binding.gitCommonDir
            && editor.source.worktree === source.worktree && editor.source.gitCommonDir === source.gitCommonDir);
        if (!own || !own.length) throw new Error('The versioned maintenance worker ran outside its harness-bound cwd');
        if (v2) {
            const records = own.flatMap(candidate => candidate.acceptance?.version === 2 ? candidate.acceptance.attempts.filter(attempt =>
                attempt.id === policy.attemptId && attempt.runId === run.id && attempt.project === store.project.id && attempt.candidateKey === candidate.key
                && attempt.index === candidate.index && attempt.issue === candidate.issue?.number && attempt.branch === candidate.editor?.branch
                && attempt.base === candidate.editor?.base && attempt.cloneId === candidate.editor?.identity && attempt.policyDigest === run.acceptancePolicy
                && (!attempt.workerId || attempt.workerId === assignment.id)) : []);
            if (own.length !== 1 || records.length !== 1) throw new Error('The v2 editor read-back has no matching original attempt');
        }
    } else {
        const recorded = [...(run.publication?.candidates || []).flatMap(candidate => candidate.candidate ? [candidate.candidate.worktree] : []),
            ...run.steps.filter(step => step.stage === 'proposal' && step.publicationVersion === undefined)
                .flatMap(step => step.result.candidates.map(candidate => candidate.worktree ? real(candidate.worktree) : ''))]
            .filter(path => path && !clones.includes(path));
        if (cwd !== store.project.repo && !recorded.includes(cwd)) throw new Error('The versioned maintenance worker ran outside its harness-bound cwd');
    }
    const checks = policy.kind === 'checks', process = checks ? policy.scratch || '' : cwd;
    if (checks && (!isAbsolute(process) || resolve(process) !== process)) throw new Error('The versioned checks worker has no harness-bound scratch');
    if (spawned) {
        const parsed = LaunchRecord.safeParse(launch);
        if (!parsed.success) throw new Error('The original maintenance launch record is missing or malformed');
        const record = parsed.data;
        if (!['reader', 'editor', 'checks'].includes(policy.kind) || policy.id !== policyId(providerFor(assignment.role), policy)
            || record.workerId !== assignment.id || record.stage !== assignment.stage || record.policy !== policy.id)
            throw new Error('The original maintenance launch record names another worker, stage or policy');
        if (record.cwd !== process) throw new Error('The versioned maintenance launch record shows another cwd');
        if (v2 && (!original || !record.v2 || original.work.id !== assignment.id || original.work.stage !== assignment.stage || original.work.role !== assignment.role
            || !v2LaunchProofMatches({ policy, proof: record.v2, worker: original.work, schema: original.read('schema.json'),
                schemaPath: original.schemaPath, qualification: original.read('maintenance-qualification.json'), args: record.args, executable: record.executable, recordSha256: record.recordSha256 }))
            || !v2 && record.v2) throw new Error('The original maintenance launch proof is missing or differs from the worker and its archived route');
    }
    return { worktree: cwd, process };
}
