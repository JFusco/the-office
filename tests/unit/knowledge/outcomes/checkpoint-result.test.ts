import { randomUUID } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { expect, test } from 'vitest';
import { completedExecution } from '../../../../server/workers/worker-completion';
import { Agents, ResultSchema } from '../../../../server/workers/agents';
import { captureWorkerKnowledge } from '../../../../server/knowledge/outcomes/worker-result';
import { lessonCitation } from '../../../../server/knowledge/outcomes/citation';
import { knowledgeStore, learningLesson, result } from '../knowledge-fixture';
import { ticket } from '../../jira-azure/parking/fixtures';

test('the runtime binds the accepted Codex checkpoint, while a changed checkpoint cannot supply citations', async () => {
    const f = knowledgeStore('cec');
    try {
        const t = ticket(), subject = { kind: 'ticket', id: t.runId } as const;
        f.store.state.tickets = [t];
        const ref = learningLesson('qa-checkpoint', { revision: 2, stages: ['validate'] });
        f.store.state.knowledge!.lessons.push(ref);
        const native = result('qa', { qa: null, knowledgeCitations: [{ reference: lessonCitation(ref), reason: 'Verified the QA evidence checklist.' }] });
        const agents = new Agents(f.store, async (program, args, options) => {
            expect(program).toBe('codex');
            const dir = dirname(args[args.indexOf('--output-schema') + 1]);
            options?.onLine?.(JSON.stringify({ type: 'thread.started', thread_id: randomUUID() }));
            options?.onLine?.(JSON.stringify({ type: 'turn.started' }));
            writeFileSync(resolve(dir, 'completed-output.json'), JSON.stringify(native));
            throw new Error('max_output_tokens');
        });
        const returned = await agents.run('qa', 'Test a saved checkpoint', ResultSchema, { stage: 'qa', ticket: t.key, officeQA: true });
        const work = f.store.state.workLog!.at(-1)!;
        expect(returned).toEqual(native);
        expect(completedExecution(f.store, work)).toBe(false);
        const capture = () => captureWorkerKnowledge(f.store, subject, t.key, 'qa', 'qa', new Set(), returned);
        expect(capture()).toMatchObject({ assignmentId: work.id, citations: native.knowledgeCitations });
        writeFileSync(resolve(f.store.dataRoot, 'sessions', work.id, 'completed-output.json'), JSON.stringify({ ...native, summary: 'Changed after completion' }));
        expect(capture()).toBeUndefined();
    } finally { f.close(); }
});
