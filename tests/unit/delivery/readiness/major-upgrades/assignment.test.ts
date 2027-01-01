import { afterEach, expect, test, vi } from 'vitest';
import { BASE, cleanupFakes } from '../../support/fake-github';
import { instructionEntry, SUPPLIED_AGENTS } from '../../support/instruction-reads';
import { majorFixture, supplementalFixture } from './fixture';

afterEach(cleanupFakes);

test('QA and independent review receive the complete accepted base in their own evidence directories', async () => {
    const f = majorFixture();
    const run = vi.spyOn(f.engine.agents, 'run');
    const sources: string[] = [];
    const guide = 'Review rules\n'.repeat(131) + 'Last rule 🧪';
    const execute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => {
        if (program === '/usr/bin/git' && args[2] === 'ls-tree') return instructionEntry(guide);
        if (program === '/usr/bin/git' && args[2] === 'show') {
            expect(options?.cwd).not.toBe(f.store.project.repo);
            expect(options?.replaceEnv).toMatchObject({ GIT_CONFIG_GLOBAL: '/dev/null', GIT_TERMINAL_PROMPT: '0' });
            sources.push(options!.cwd!);
            expect(args[3]).toBe(`${BASE}:AGENTS.md`);
            return guide;
        }
        return execute(program, args, options);
    };
    await f.gate();
    await f.step();
    await f.step();
    expect(run.mock.calls.map(([role]) => role)).toEqual(['qa', 'lead']);
    expect(sources).toHaveLength(2);
    for (const [index, [, task, , options]] of run.mock.calls.entries()) {
        expect(options).toMatchObject({ suppliedInstructions: `AGENTS.md at origin/main ${BASE}`, readOnly: true });
        expect(options?.cwd).toBe(options?.artifactsRoot);
        expect(options?.cwd).not.toBe(f.store.project.repo);
        expect(task).toContain(`<<<AGENTS.md@${BASE}\n${guide}\nAGENTS.md@${BASE}>>>`);
        expect(task).toContain(`git -C ${JSON.stringify(sources[index])} show ${BASE}:PATH/AGENTS.md`);
        expect(task).not.toContain('session starts in the primary checkout');
        expect(task).toContain('Do not run any repository code');
    }
});

test('supplemental QA uses the same target instructions as the original selection', async () => {
    const f = await supplementalFixture();
    await f.step();
    expect(f.live.tasks).toHaveLength(2);
    for (const task of f.live.tasks) expect(task).toContain(`<<<AGENTS.md@${BASE}\n${SUPPLIED_AGENTS}`);
});

test.each(['missing', 'changed', 'incomplete'] as const)('a %s guide cannot silently fall back to the Office', async situation => {
    const f = majorFixture();
    await f.gate();
    const execute = f.delivery.execute;
    f.delivery.execute = async (program, args, options) => {
        if (program === '/usr/bin/git') {
            if (situation === 'missing' && args[2] === 'ls-tree') return '';
            if (situation === 'changed') {
                if (args[2] === 'rev-parse') return 'e'.repeat(40);
                if (args[2] === 'ls-tree') return '';
            }
            if (situation === 'incomplete' && args[2] === 'show') return '# Synthetic';
        }
        return execute(program, args, options);
    };
    if (situation === 'missing') {
        await f.step();
        expect(f.live.tasks[0]).toContain('has no AGENTS.md');
        expect(f.live.tasks[0]).toContain('do not substitute another copy');
    } else {
        await expect(f.step()).rejects.toThrow(situation === 'changed' ? 'base changed' : 'mismatched AGENTS.md');
        expect(f.live.tasks).toEqual([]);
    }
});

test('first lead slot waits for hosted checks before starting QA', async () => {
    const f = majorFixture();
    f.job.stage = 'lead-pr';
    await f.step();
    expect(f.job).toMatchObject({ status: 'watching', stage: 'merge', steps: [] });
    expect(f.store.state.workLog ?? []).toHaveLength(0);
});

test.each(['qa', 'lead'])('a blocked %s decision cannot become a passed step', async role => {
    const f = majorFixture();
    await f.gate();
    if (role === 'lead') await f.step();
    f.live.refuse = true;
    await f.step();
    expect(f.job.status).toBe('blocked');
    expect(f.job.detail).toContain('Migration required');
    await expect(f.gate(true)).rejects.toThrow(/stale/);
});
