import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import { digest, sha } from '../store/readback-evidence';
import type { WorkTime } from '../../src/shared';
import { DEVELOPER_EFFORT, DEVELOPER_MODEL } from './claude';
import { QualificationRecord, substitute } from './launch-qualification';
import { ISOLATED_EDITOR_V2, type MaintenanceLaunchPolicy } from './maintenance-launch';

const Hash = z.string().regex(/^[a-f0-9]{64}$/);
export const V2LaunchProof = z.object({
    policySha256: Hash, build: Hash, schemaSha256: Hash,
    route: z.object({ model: z.string().min(1), effort: z.string().min(1) }).strict(),
}).strict();

type RecordedMaintenancePolicy = MaintenanceLaunchPolicy & { id: string; scratch?: string | null };
type ReadbackWork = Pick<WorkTime, 'id' | 'stage' | 'requestId' | 'role' | 'provider' | 'requestedModel' | 'requestedEffort'>;

/** Reconstruct the original ordered invocation using the archived record and retained same-assignment schema. */
export function v2LaunchProofMatches(input: { policy: RecordedMaintenancePolicy; proof: z.infer<typeof V2LaunchProof>;
    worker: ReadbackWork; schema: string; schemaPath: string; qualification: string; recordSha256: string;
    executable: QualificationRecord['executable']; args: string[] }): boolean {
    const { policy, proof, worker, schema, schemaPath, qualification, args } = input;
    if (digest(policy) !== proof.policySha256 || sha(schema) !== proof.schemaSha256 || sha(qualification) !== input.recordSha256
        || worker.requestId !== policy.enrollment?.runId || worker.requestedModel !== proof.route.model || worker.requestedEffort !== proof.route.effort) return false;
    let record: QualificationRecord;
    try { record = QualificationRecord.parse(JSON.parse(qualification)); } catch { return false; }
    if (record.policy !== policy.id || record.provider !== worker.provider || !record.stages.includes(worker.stage)
        || !isDeepStrictEqual(record.executable, input.executable)) return false;
    if (record.provider === 'claude' && (proof.route.model !== DEVELOPER_MODEL || proof.route.effort !== DEVELOPER_EFFORT)) return false;
    if (policy.id === ISOLATED_EDITOR_V2 && (record.build !== proof.build || record.network.allowed.length)) return false;
    const candidate = policy.candidate, source = policy.source;
    const bindings = {
        ...proof.route, session: worker.id, schemaPath, schema, cwd: policy.cwd,
        scratch: policy.scratch ?? undefined, gitDir: candidate?.gitDir, gitCommonDir: candidate?.gitCommonDir,
        branchRef: candidate && `refs/heads/${candidate.branch}`, sourceGitDir: source?.gitCommonDir, sourceWorktree: source?.worktree,
    };
    return isDeepStrictEqual(args, record.arguments.map(arg => substitute(arg, bindings)));
}
