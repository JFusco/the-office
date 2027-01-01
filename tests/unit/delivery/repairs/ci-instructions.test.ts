import { instructionEntry } from '../support/instruction-reads';
import { test, expect, vi } from 'vitest';
import { Agents } from '../../../../server/workers/agents';
import { ciFixture, oldHead, plan } from '../../../fixtures/ci-repair';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { logFixture } from './workflow-log/fixture';
import type { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';

const RULES = '# Brain rules\nRun only the focused checks.\n';
const REFERENCE = `AGENTS.md at origin/main ${oldHead}`;

/** The fetched target carries RULES as AGENTS.md; `fail` names one git read that fails instead. */
function supplyInstructions(delivery: GitHubDelivery, fail?: 'fetch' | 'show') {
    const inner = delivery.execute;
    delivery.execute = (async (program: string, args: string[], options?: any) => {
        if (program === 'git' && args[0] === fail) throw new Error(`synthetic ${fail} failure`);
        if (program === 'git' && args[0] === 'ls-tree') return instructionEntry(RULES);
        if (program === 'git' && args[0] === 'show') return RULES;
        return inner(program, args, options);
    }) as typeof inner;
}
const writes = (calls: { bin: string; args: string[] }[]) =>
    calls.filter(c => c.args[0] === 'push' || c.args.some(a => /^(PATCH|POST|PUT|DELETE)$/.test(a)));

test('CI diagnosis carries AGENTS.md from the fetched target and names that copy at launch', async () => {
    const f = ciFixture(); await f.delivery.queueCIRepair(f.job); supplyInstructions(f.delivery);
    const issued: { program: string; args: string[]; prompt: string; readOnly?: boolean }[] = [];
    f.engine.agents = new Agents(f.store, async (program, args, options = {}) => {
        issued.push({ program, args, prompt: options.input || '', readOnly: options.readOnly });
        const events = [{ type: 'thread.started', thread_id: crypto.randomUUID() },
            { type: 'item.completed', item: { type: 'agent_message', text: JSON.stringify(plan('blocked')) } }];
        for (const event of events) options.onLine?.(JSON.stringify(event));
        return events.map(event => JSON.stringify(event)).join('\n');
    });
    const runs = vi.spyOn(f.engine.agents, 'run');
    await claimedDelivery(f.store, f.job, () => f.delivery.step(f.job));
    expect(runs).toHaveBeenCalledTimes(1);
    expect(runs.mock.calls[0][3]).toMatchObject({ cwd: f.store.project.repo, suppliedInstructions: REFERENCE, stage: 'github-ci-diagnosis', readOnly: true });
    expect(issued).toHaveLength(1);
    const [{ prompt, args }] = issued;
    expect(issued[0]).toMatchObject({ program: 'codex', readOnly: true });
    expect(args).toContain('project_doc_max_bytes=0');
    expect(prompt.match(/PROJECT CONTEXT/g)).toHaveLength(1);
    expect(prompt.split(RULES)).toHaveLength(2);
    expect(prompt).toContain(`<<<AGENTS.md@${oldHead}\n${RULES}\nAGENTS.md@${oldHead}>>>`);
    expect(prompt).toContain(`Read the repository instructions this assignment supplies (${REFERENCE})`);
    expect(prompt).not.toContain('Read its current AGENTS.md');
    expect(prompt).toContain(f.job.ciRepairs![0].evidencePath);
    expect(prompt).toContain('body-max-line-length');
    expect(f.job.ciRepairs![0].plan).toEqual(plan('blocked'));
    expect(f.job.ciRepairs![0].diagnosisStarted).toBe(true);
});

test.each(['fetch', 'show'] as const)('a failed %s stops CI diagnosis before its attempt marker, with nothing sent', async fail => {
    const f = ciFixture(); await f.delivery.queueCIRepair(f.job); supplyInstructions(f.delivery, fail);
    f.engine.agents.run = vi.fn();
    const before = f.calls.length;
    await claimedDelivery(f.store, f.job, () => f.delivery.step(f.job));
    expect(f.engine.agents.run).not.toHaveBeenCalled();
    expect(f.job.ciRepairs![0].phase).toBe('diagnose'); expect(f.job.ciRepairs![0].diagnosisStarted).toBeUndefined();
    expect(f.job.status).toBe('blocked'); expect(f.job.detail).toContain(`synthetic ${fail} failure`);
    expect(writes(f.calls.slice(before))).toEqual([]);
});

test('post-merge CI recovery carries AGENTS.md from the fetched target and names that copy at launch', async () => {
    const f = logFixture(); supplyInstructions(f.delivery);
    const options: any[] = [], run = f.engine.agents.run;
    f.engine.agents.run = (async (role, task, schema, opts) => { options.push(opts); return run(role, task, schema, opts); }) as typeof run;
    await expect(f.recover()).rejects.toThrow('fixture diagnosis');
    expect(f.prompts[0]).toContain(`<<<AGENTS.md@${oldHead}\n${RULES}\nAGENTS.md@${oldHead}>>>`);
    expect(f.prompts[0]).toContain('Read the supplied repository instructions and issue acceptance.');
    expect(f.prompts[0]).not.toContain('Read current AGENTS');
    expect(options[0]).toMatchObject({ stage: 'ci-recovery', suppliedInstructions: REFERENCE });
    expect(options[0].cwd).toBeUndefined();
});

test.each(['fetch', 'show'] as const)('a failed %s stops post-merge CI recovery before its attempt marker or log request', async fail => {
    const f = logFixture(); supplyInstructions(f.delivery, fail);
    await expect(f.recover()).rejects.toThrow(`synthetic ${fail} failure`);
    expect(f.prompts).toEqual([]); expect(f.gets).toEqual([]);
    expect(f.job.ciRecoveryAttemptAt).toBeUndefined(); expect(f.job.ciDiagnosticInput).toBeUndefined(); expect(f.job.ciDiagnosticAssignment).toBeUndefined();
    expect(writes(f.calls)).toEqual([]);
});
