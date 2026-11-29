import { mkdirSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { resolve } from 'node:path';
import { afterEach, expect, test } from 'vitest';
import { captureLearning } from '../../../../server/knowledge/learning-events';
import { dispatchExposure, prepareExposure } from '../../../../server/knowledge/lesson-exposure';
import { lookupJournal } from '../../../../server/knowledge/lookup/receipts';
import { lessonCitation } from '../../../../server/knowledge/outcomes/citation';
import type { WorkerKnowledgeResult } from '../../../../server/knowledge/outcomes/worker-result';
import { knowledgeStore, result } from '../knowledge-fixture';

const closes: (() => void)[] = [];
afterEach(() => closes.splice(0).forEach(close => close()));

function fixture() {
    const f = knowledgeStore(), assignmentId = randomUUID(), dir = resolve(f.store.dataRoot, 'sessions', assignmentId);
    closes.push(f.close);
    mkdirSync(dir, { recursive: true });
    const subject = { kind: 'job', id: 'job:one' } as const;
    const ref = { scope: 'project', id: 'supplied:lesson', revision: 2 } as const;
    const lookup = { scope: 'project', id: 'looked-up:lesson', revision: 4 } as const;
    prepareExposure(f.store, dir, assignmentId, 'github-implement', { text: 'Supplied guidance', selected: [ref], eligible: [ref], omitted: [] }, subject);
    dispatchExposure(f.store, assignmentId);
    const journal = lookupJournal(f.store, dir, assignmentId, 'github-implement', subject);
    journal.append('lookup', { assignment: assignmentId, index: 1, at: f.store.clock.now().toISOString(), outcome: 'served',
        text: 'Looked-up guidance', textSha256: 'b'.repeat(64), snapshot: null, technicalStatus: 'unavailable',
        selected: [{ reference: { id: 'lesson:project:looked-up:lesson', kind: 'lesson', lesson: lookup, contentSha256: 'a'.repeat(64) }, excerptSha256: 'c'.repeat(64) }] });
    journal.finish();
    const reason = 'Checked the exact schema before accepting the change.';
    const native: WorkerKnowledgeResult = { assignmentId, subject, stage: 'implement', resultSha256: 'f'.repeat(64),
        citations: [{ reference: lessonCitation(ref), reason }, { reference: lessonCitation(lookup), reason }] };
    const accept = (proof = native, identity = 'one', outcome: 'passed' | 'blocked' = 'passed') =>
        captureLearning(f.store, subject, 'GH-12', 'implement', identity, result('implement', { outcome }), 'Work verdict', 'work', true, proof);
    return { ...f, native, accept, subject, ref, lookup, reason };
}

test('counts the supplied and served lesson revisions once, even if acceptance is replayed', () => {
    const f = fixture();
    f.accept();
    f.accept(f.native, 'another acceptance event');
    const rows = f.store.state.knowledge!.outcomes!;
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({ assignmentId: f.native.assignmentId, lessons: [f.ref, f.lookup], evidence: [],
        citations: f.native.citations, resultSha256: f.native.resultSha256 });
});

test('ignores wrong revisions, raw lookup IDs, invented references and blank reasons', () => {
    const f = fixture();
    f.accept({ ...f.native, citations: [
        { reference: lessonCitation({ ...f.ref, revision: 3 }), reason: f.reason },
        { reference: 'lesson:project:looked-up:lesson', reason: f.reason },
        { reference: 'brain:unknown', reason: f.reason },
        { reference: lessonCitation(f.ref), reason: '  ' },
    ] });
    expect(f.store.state.knowledge!.outcomes).toBeUndefined();
});

test('rejects blocked, cross-assignment, undispatched, wrong-stage and Harper-origin results', () => {
    const f = fixture();
    f.accept(f.native, 'blocked', 'blocked');
    f.accept({ ...f.native, assignmentId: randomUUID() });
    f.accept({ ...f.native, stage: 'review' });
    f.accept({ ...f.native, subject: { ...f.subject, id: 'job:other' } });
    const exposure = f.store.state.knowledge!.exposures![0], dispatchedAt = exposure.dispatchedAt;
    delete exposure.dispatchedAt;
    f.accept();
    exposure.dispatchedAt = dispatchedAt;
    const accepted = result('implement');
    captureLearning(f.store, f.subject, 'GH-12', 'implement', 'harper', accepted, accepted.summary, 'harper', true, f.native);
    expect(f.store.state.knowledge!.outcomes).toBeUndefined();
});

test('a lookup response bound to a different assignment does not supply a citation', () => {
    const f = fixture();
    f.store.state.knowledge!.lookups![0].records[0].assignment = randomUUID();
    f.accept({ ...f.native, citations: [f.native.citations[1]] });
    expect(f.store.state.knowledge!.outcomes).toBeUndefined();
});
