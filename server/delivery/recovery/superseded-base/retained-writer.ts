import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { TicketJob, WorkTime } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import { readBoundedBytesNoFollowSync } from '../../../store/owned-artifact';
import { digest, ownedPath } from '../../../store/readback-evidence';
import { ResultSchema } from '../../../workers/stage-result-schema';
import { isSha } from '../../publication/original-git';
import { retiredStageClaim } from '../../harness/retired-stage-claim';

/** Correlate and parse only the bytes from the bounded owned read. */
export function retainedBytes(root: string, path: string) {
    const ownership = ownedPath({ dataRoot: root }, path);
    const read = readBoundedBytesNoFollowSync(path, 8 * 1024 * 1024);
    if (!('bytes' in read) || !isDeepStrictEqual(ownedPath({ dataRoot: root }, path), ownership) ||
        ownership.at(-1)?.dev !== read.identity.dev || ownership.at(-1)?.ino !== read.identity.ino)
        throw new Error('Original artifact unavailable');
    return { text: read.bytes.toString('utf8'), file: { path, ownership, sha256: read.sha256 } };
}

const completion = z.object({ workerId: z.string(), session: z.string(), provider: z.string(), resultSha256: z.string() });
const envelope = z.object({
    session: z.string(), provider: z.string(), result: z.unknown(),
    writerRouteSha256: z.string().optional(), checks: z.unknown().optional(),
});
const assignment = z.object({
    id: z.string(), claimId: z.string(), role: z.literal('developer'), stage: z.literal('github-update-base'),
    lane: z.literal('delivery'), work: z.object({ id: z.string(), kind: z.literal('delivery'), projectId: z.string() }),
    scope: z.object({ repository: z.string(), worktree: z.string(), artifacts: z.string() }),
    writerBinding: z.unknown().optional(), candidate: z.unknown().optional(),
});
const savedCandidate = z.object({ head: z.string(), branch: z.string(), worktree: z.string() });
const savedBinding = z.object({ head: z.string(), branch: z.string(), cwd: z.string(), claim: z.string() });
const identity = z.object({
    attemptId: z.string(), requestId: z.string(), threadId: z.string(), projectId: z.string(),
    repository: z.string(), role: z.literal('developer'),
});
const provider = z.object({
    project: z.string(), repository: z.string(), role: z.literal('developer'), readOnly: z.literal(false),
    provider: z.string(), session: z.string().nullable(), writerRouteSha256: z.string().optional(),
});

function retainedCompletion(store: Store, job: TicketJob, worker: WorkTime) {
    try {
        if (worker.role !== 'developer' || worker.stage !== 'github-update-base' || worker.lane !== 'delivery' ||
            worker.ticket !== job.key || worker.requestId !== job.id || worker.executionStatus !== 'completed' ||
            !worker.sessionId || !Number.isFinite(Date.parse(worker.endedAt)) ||
            store.state.workLog?.filter(w => w.id === worker.id).length !== 1) return null;
        const directory = resolve(store.dataRoot, 'sessions', worker.id);
        if (['error.json', 'output-error.json'].some(name => existsSync(resolve(directory, name)))) return null;
        const resultFile = retainedBytes(store.dataRoot, resolve(directory, 'result.json'));
        const receiptFile = retainedBytes(store.dataRoot, resolve(directory, 'execution-completion.json'));
        const receipt = completion.parse(JSON.parse(receiptFile.text));
        if (receipt.workerId !== worker.id || receipt.session !== worker.sessionId || receipt.provider !== worker.provider ||
            receipt.resultSha256 !== resultFile.file.sha256) return null;
        return { directory, resultFile, fingerprint: digest([resultFile.file, receiptFile.file]) };
    } catch {
        return null;
    }
}

function attributedWriter(store: Store, job: TicketJob, worker: WorkTime, publishedHead: string | null,
    execution: NonNullable<ReturnType<typeof retainedCompletion>>, saved: z.infer<typeof envelope>,
    result: z.infer<typeof ResultSchema> | null) {
    try {
        if (store.state.workLog?.filter(w => w.sessionId === worker.sessionId || w.claimId === worker.claimId).length !== 1)
            return null;
        const claim = retiredStageClaim(store, job, 'update-base', worker.claimId);
        if (claim.status !== 'completed') return null;
        const { directory } = execution;
        const [assignmentFile, identityFile, providerFile] = ['assignment.json', 'assignment-identity.json', 'provider.json']
            .map(name => retainedBytes(store.dataRoot, resolve(directory, name)));
        const a = assignment.parse(JSON.parse(assignmentFile.text));
        const i = identity.parse(JSON.parse(identityFile.text));
        const p = provider.parse(JSON.parse(providerFile.text));
        const { repository, id } = store.project;
        if (a.id !== worker.id || a.claimId !== claim.id || a.work.id !== job.id || a.work.projectId !== id ||
            a.scope.repository !== repository || a.scope.worktree !== job.worktree || a.scope.artifacts !== directory ||
            i.attemptId !== worker.id || i.requestId !== job.id || i.threadId !== worker.sessionId ||
            i.projectId !== id || i.repository !== repository ||
            p.project !== id || p.repository !== repository || p.provider !== worker.provider || (p.session !== worker.sessionId && !(worker.provider === 'codex' && p.session === null)) ||
            p.writerRouteSha256 !== worker.writerRouteSha256 || saved.writerRouteSha256 !== worker.writerRouteSha256 ||
            (worker.writerRouteSha256 && (!a.writerBinding || digest(a.writerBinding) !== worker.writerRouteSha256))) return null;

        const candidate = savedCandidate.safeParse(a.candidate);
        const binding = savedBinding.safeParse(a.writerBinding);
        const candidateMatches = candidate.success && candidate.data.head === job.head &&
            candidate.data.branch === job.branch && candidate.data.worktree === job.worktree;
        const bindingMatches = binding.success && binding.data.head === job.head &&
            binding.data.branch === job.branch && binding.data.cwd === job.worktree && binding.data.claim === claim.id;
        const assigned = isSha(job.head) && (a.candidate === undefined || candidateMatches) &&
            (worker.writerRouteSha256 ? bindingMatches : worker.provider === 'claude' && candidateMatches);
        const fingerprint = digest([execution.fingerprint, claim, assignmentFile.file, identityFile.file, providerFile.file]);
        if (!result || result.branch !== job.branch || result.worktree !== job.worktree || result.prId !== job.pr || !isSha(result.commit))
            return { fingerprint, accepted: assigned ? job.head : null, inputEvidence: assigned ? 'assignment' : 'unavailable',
                result: null, checkedStep: false, checkSeals: undefined, binding: undefined } as const;
        const checkedStep = job.steps.some(step => step.stage === 'update-base' &&
            (step.workerId === undefined || step.workerId === worker.id) &&
            (step.nativeResultSha256 === undefined || step.nativeResultSha256 === digest(saved.result)) &&
            isDeepStrictEqual(step.result, saved.result));
        // An older envelope can predate candidate fields. The exact saved step and the published
        // accepted head can corroborate its history. Contradictory assigned input never qualifies.
        const legacy = !worker.writerRouteSha256 && worker.provider === 'claude' && a.candidate === undefined &&
            a.writerBinding === undefined && checkedStep && isSha(publishedHead) && publishedHead === job.head;
        const inputEvidence = assigned ? 'assignment' : legacy ? 'legacy-publication' : 'unavailable';
        const accepted = assigned || legacy ? job.head : null;
        return { fingerprint, accepted, inputEvidence, result, checkedStep, checkSeals: saved.checks, binding: a.writerBinding } as const;
    } catch {
        return null;
    }
}

export function retainedWriter(store: Store, job: TicketJob, worker: WorkTime, publishedHead: string | null = null) {
    const execution = retainedCompletion(store, job, worker);
    if (!execution) return { transport: null, writer: null };

    let saved: z.infer<typeof envelope> | undefined;
    try {
        const parsed = envelope.parse(JSON.parse(execution.resultFile.text));
        if (parsed.session === worker.sessionId && parsed.provider === worker.provider) saved = parsed;
    } catch { /* The receipt still proves transport when the sealed payload cannot be interpreted. */ }
    const structured = ResultSchema.safeParse(saved?.result);
    const result = structured.success ? structured.data : null;
    return {
        transport: { fingerprint: execution.fingerprint, outcome: result?.outcome ?? null },
        writer: saved ? attributedWriter(store, job, worker, publishedHead, execution, saved, result) : null,
    };
}

export type RetainedWriter = NonNullable<ReturnType<typeof attributedWriter>>;
