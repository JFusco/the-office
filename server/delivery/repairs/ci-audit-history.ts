import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { TicketJob, WorkTime } from '../../../src/shared';
import type { Store } from '../../store/store';
import { digest } from '../../store/readback-evidence';
import { completedResult } from '../../workers/worker-completion';
import { continuationWorkerProof } from '../recovery/implementation/continuation-evidence';

export const Audit = z.object({ outcome: z.enum(['passed', 'blocked']), originalWorkerId: z.string(), nativeSha256: z.string(),
    completeNativeExecution: z.boolean(), noExternalWrites: z.boolean(), summary: z.string(),
    calls: z.array(z.object({ id: z.string(), inputSha256: z.string(), classification: z.enum(['read-only', 'owned-diagnostic', 'external', 'unknown']) }).strict()) }).strict();

type Observation = { reader: string; observation: string };
type AuditResult = z.infer<typeof Audit>;
const changed = 'The original CI audit evidence changed or is missing. Keep the delivery stopped and inspect the original sessions.';
const conflict = 'Independent CI reviews disagree about the same worker. Check the original calls and both reviews before closing delivery.';

function decision(audit: AuditResult) {
    const { outcome, noExternalWrites, completeNativeExecution, calls } = audit;
    return { outcome, noExternalWrites, completeNativeExecution, calls: [...calls].sort((a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0) };
}

export function assertNoCIAuditConflict(store: Store, job: TicketJob) {
    const rows = store.db.prepare('SELECT writer, observation FROM ci_diagnosis_audits WHERE project=? AND job=?')
        .all(store.project.id, job.id) as { writer: string; observation: string }[];
    const decisions = new Map<string, string>();
    for (const row of rows) {
        const verdict = digest(JSON.parse(row.observation).verdict);
        const prior = decisions.get(row.writer);
        if (prior !== undefined && prior !== verdict) throw Error(conflict);
        decisions.set(row.writer, verdict);
    }
}

export function completedCIAuditReaders(store: Store, job: TicketJob, since: string) {
    return store.state.workLog?.filter(w => w.requestId === job.id && w.stage === 'ci-recovery-original-readback' &&
        w.startedAt >= since && w.executionStatus === 'completed') ?? [];
}

/** Import older completed readers too. A negative observation survives later readers and loss of a work log entry. */
export function retainCIAudits(store: Store, job: TicketJob, writer: WorkTime, nativeSha256: string,
    { requiredReader, inputSha256 }: { requiredReader?: string; inputSha256?: string } = {}) {
    const scope = [store.project.id, job.id, writer.id] as const;
    const readers = completedCIAuditReaders(store, job, writer.startedAt);
    const seen = new Map<string, { audit: AuditResult; observation: object; inputSha256?: string }>();
    const decisions = new Set<string>();
    let invalid = false;
    for (const reader of readers) {
        try {
            const result = completedResult(store, reader);
            if (!result || reader.role !== 'pm' || reader.claimId === writer.claimId || seen.has(reader.id)) throw Error(changed);
            const proof = continuationWorkerProof(store, job, reader, true, store.project.repo);
            const audit = Audit.parse(proof.result);
            if (audit.originalWorkerId !== writer.id || audit.nativeSha256 !== nativeSha256) throw Error(changed);
            const observation = { session: reader.sessionId, claim: reader.claimId,
                result: result.sha256, evidence: digest(proof.files), nativeSha256, verdict: decision(audit) };
            const binding = reader.id === requiredReader ? inputSha256 : undefined;
            store.db.prepare('INSERT OR IGNORE INTO ci_diagnosis_audits(project,job,writer,reader,observation) VALUES(?,?,?,?,?)')
                .run(...scope, reader.id, JSON.stringify({ ...observation, inputSha256: binding }));
            seen.set(reader.id, { audit, observation });
            decisions.add(digest(observation.verdict));
        } catch { invalid = true; }
    }
    const rows = store.db.prepare('SELECT reader, observation FROM ci_diagnosis_audits WHERE project=? AND job=? AND writer=?')
        .all(...scope) as Observation[];
    if (decisions.size > 1) throw Error(conflict);
    assertNoCIAuditConflict(store, job);
    if (invalid || rows.length !== seen.size || requiredReader && !seen.has(requiredReader)) throw Error(changed);
    for (const row of rows) {
        const { inputSha256: binding, ...observation } = JSON.parse(row.observation);
        const current = seen.get(row.reader);
        if (!current || !isDeepStrictEqual(observation, current.observation) ||
            row.reader === requiredReader && inputSha256 !== undefined && binding !== inputSha256) throw Error(changed);
        current.inputSha256 = binding;
    }
    return seen;
}
