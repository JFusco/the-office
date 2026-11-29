import { isDeepStrictEqual } from 'node:util';
import type { Stage, StageResult } from '../../src/shared';
import type { WorkerKnowledgeLink } from '../../src/contracts/knowledge-outcomes';
import { sanitizeObject } from '../office/security';
import type { Store } from '../store/store';

/** Only the exact latest attempt backing the retained stage result can supply its original worker link. */
export function attemptKnowledge(store: Store, key: string, stage: Stage, retained: StageResult): WorkerKnowledgeLink | undefined {
    if (!retained.knowledgeCitations?.length) return;
    try {
        const row = store.db.prepare('SELECT status,body FROM attempts WHERE ticket=? AND stage=? ORDER BY rowid DESC LIMIT 1')
            .get(key, stage) as { status: string; body: string } | undefined;
        if (row?.status !== retained.outcome) return;
        const { workerKnowledge, startedAt, endedAt, elapsedMs, ...result } = JSON.parse(row.body);
        if (!isDeepStrictEqual(sanitizeObject(result), sanitizeObject(retained))) return;
        if (typeof workerKnowledge?.assignmentId !== 'string' || typeof workerKnowledge?.resultSha256 !== 'string') return;
        const worker = store.state.workLog?.find(work => work.id === workerKnowledge.assignmentId && work.ticket === key && work.stage === stage);
        if (!worker?.endedAt || !worker.startedAt || !startedAt || !endedAt || worker.startedAt > endedAt || worker.endedAt > endedAt) return;
        return workerKnowledge;
    } catch { return; }
}
