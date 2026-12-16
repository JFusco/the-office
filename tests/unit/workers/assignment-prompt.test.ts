import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, onTestFinished, test } from 'vitest';
import { z } from 'zod';
import { saveUnblockBrief } from '../../../server/knowledge/unblock-brief';
import { withAssignment } from '../../../server/workers/assignment-context';
import type { CommandOptions } from '../../../server/workers/spawn-command';
import { WorkerRuntime } from '../../../server/workers/worker-runtime';
import { job, knowledgeStore } from '../knowledge/knowledge-fixture';

const schema = z.object({ ok: z.boolean() }).strict();
const minute = 60000;

function fixture() {
    const { store, close } = knowledgeStore();
    onTestFinished(close);
    const calls: { args: string[]; options: CommandOptions }[] = [];
    const runtime = new WorkerRuntime(store, async (program, args, options = {}) => {
        expect(program).toBe('codex');
        calls.push({ args, options });
        const events = [{ type: 'thread.started', thread_id: crypto.randomUUID() },
            { type: 'item.completed', item: { type: 'agent_message', text: '{"ok":true}' } }];
        for (const event of events) options.onLine?.(JSON.stringify(event));
        return events.map(event => JSON.stringify(event)).join('\n');
    });
    return { store, runtime, calls };
}

test.each([
    { timeout: undefined, inactivityTimeout: undefined, label: 'wall time 45 min, inactivity off' },
    { timeout: 90 * minute, inactivityTimeout: 20 * minute, label: 'wall time 90 min, inactivity 20 min without stdout' },
    { timeout: 0, inactivityTimeout: 45 * minute, label: 'wall time off, inactivity 45 min without stdout' },
    { timeout: 0, inactivityTimeout: undefined, label: 'wall time 0 ms, inactivity off' },
    { timeout: 1200, inactivityTimeout: 400, label: 'wall time 1200 ms, inactivity 400 ms without stdout' },
])('the issued budget matches dispatch with $label', async ({ timeout, inactivityTimeout, label }) => {
    const { runtime, calls } = fixture();
    const task = 'Inspect the assigned evidence.';
    await runtime.run('lead', task, schema, { stage: 'plan-review', readOnly: true, timeout, inactivityTimeout });
    expect(calls).toHaveLength(1);
    const [{ options }] = calls;
    expect(options.timeout).toBe(timeout ?? 45 * minute);
    expect(options.inactivityTimeout).toBe(inactivityTimeout);
    expect(options.input).toContain(label);
    expect(options.input).toContain('0 self-retries');
    expect(options.input).toContain('The harness owns recovery');
    expect(options.input!.split(task)).toHaveLength(2);
});

test('a fresh reader gets the intact task once, the current brief, the exact schema and its own identity', async () => {
    const { store, runtime, calls } = fixture();
    const subject = job({ status: 'blocked', stage: 'lead-pr' });
    store.state.coordination!.jobs!.push(subject);
    saveUnblockBrief(store.state.knowledge!, { kind: 'job', id: subject.id }, {
        at: store.clock.now().toISOString(), retrospectiveId: 'previous', known: 'Waiting on a check',
        decision: 'The publish receipt is unresolved.', next: 'Check the original intent.',
    });
    const task = 'Verify the release candidate.\nCompletion requires the full comparison.\nEvidence: ' +
        JSON.stringify({ source: 'original.txt', text: 'x'.repeat(6000), finding: 'missing row' });
    await runtime.run('lead', task, schema, { stage: 'github-lead-pr', readOnly: true, requestId: subject.id, ticket: subject.key });
    expect(calls).toHaveLength(1);
    const [{ args, options }] = calls, input = options.input!;
    expect(input.split('\n')[1]).toContain('UNBLOCK BRIEF');
    expect(input).toContain('The publish receipt is unresolved.');
    expect(input).toContain(task);
    expect(input.split('Verify the release candidate.')).toHaveLength(2);
    expect(input).toContain('verdict, evidence references, open findings, uncertain effects and next action');
    expect(input).toContain('independent read-back, never a blind resend');
    expect(input).toContain('Missing required policy evidence still blocks.');
    expect(input).not.toContain('COMPLETION CHECKPOINT');
    const work = store.state.workLog!.at(-1)!, dir = resolve(store.dataRoot, 'sessions', work.id);
    for (const name of ['assignment.json', 'schema.json', 'assignment-identity.json'])
        expect(input).toContain(resolve(dir, name));
    const file = args[args.indexOf('--output-schema') + 1];
    expect(file).toBe(resolve(dir, 'schema.json'));
    expect(JSON.parse(readFileSync(file, 'utf8'))).toEqual(z.toJSONSchema(schema, { target: 'draft-7' }));
    expect(JSON.parse(readFileSync(resolve(dir, 'assignment-identity.json'), 'utf8'))).toMatchObject({
        attemptId: work.id, threadId: work.sessionId, requestId: subject.id, projectId: store.project.id, role: 'lead',
    });
});

test('a tool-free meeting receives its time limit without project files, session endpoints or worker instructions', async () => {
    const { store, runtime, calls } = fixture();
    const stage = 'employee-meeting', requestId = 'meeting', task = 'Assess only the supplied records.';
    const claim = store.claimWork({ projectId: store.project.id, kind: 'initiative', id: requestId }, 'fixture', stage, 'delivery')!;
    await withAssignment(claim, 'delivery', () => runtime.run('lead', task, schema,
        { stage, requestId, readOnly: true, timeout: 3 * minute }));
    expect(calls).toHaveLength(1);
    const [{ args, options }] = calls;
    expect(options.input).toContain(task);
    expect(options.input).toContain('wall time 3 min, inactivity off');
    expect(options.input).toContain('You are Sam');
    expect(options.input).not.toMatch(/assignment\.json|\/api\/sessions|PROJECT CONTEXT|CURRENT IT DIAGNOSTICS/);
    expect(args).toContain('features.shell_tool=false');
});
