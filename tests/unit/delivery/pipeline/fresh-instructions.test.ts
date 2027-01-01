import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { z } from 'zod';
import { BASE, cleanupFakes, fakeGitHub, HEAD } from '../support/fake-github';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { pinLegacyRoute } from '../../../fixtures/legacy-route';
import { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import { contextPacket, projectById } from '../../../../server/office/projects';
import { instructionEntry } from '../support/instruction-reads';
import { readSuppliedInstructions, suppliedInstructionsBlock, suppliedInstructionsReference } from '../../../../server/delivery/pipeline/fresh-instructions';
import * as modelRoutes from '../../../../server/telemetry/model-routes';
import type { command } from '../../../../server/workers/process';
import { WorkerRuntime } from '../../../../server/workers/worker-runtime';
import type { Evidence, StageResult } from '../../../../src/shared';

afterEach(() => { vi.restoreAllMocks(); cleanupFakes(); });

const FRESH = 'c'.repeat(40);
const RULES = '# Fresh rules\nRun only the focused checks in the implement stage.\n';
const FETCH = 'git fetch --no-tags --refmap= --no-prune --no-recurse-submodules --no-write-fetch-head origin +refs/heads/main:refs/remotes/origin/main';

/** An injected runner over a synthetic repository: every call is recorded with its options, nothing touches real git. */
function runner(overrides: { fail?: string; agents?: string | null; sha?: string; origin?: string; entry?: string } = {}) {
    const calls: { line: string; cwd?: string; readOnly?: boolean }[] = [];
    const execute = async (program: string, args: string[], options: any = {}) => {
        const line = `${program} ${args.join(' ')}`;
        calls.push({ line, cwd: options.cwd, readOnly: options.readOnly });
        if (overrides.fail && line.startsWith(overrides.fail)) throw new Error(`Synthetic failure: ${line}`);
        if (line === 'git remote get-url origin') return overrides.origin ?? 'https://github.com/JFusco/cms-field-vocabulary.git\n';
        if (line === FETCH) return '';
        if (line === 'git rev-parse refs/remotes/origin/main') return `${overrides.sha ?? FRESH}\n`;
        const sha = overrides.sha ?? FRESH;
        if (line === `git ls-tree ${sha} -- AGENTS.md`) return overrides.agents === null ? ''
            : overrides.entry ? `${overrides.entry}\tAGENTS.md\n` : instructionEntry(overrides.agents ?? RULES);
        if (line === `git show ${sha}:AGENTS.md`) return overrides.agents ?? RULES;
        throw new Error(`Unexpected synthetic command: ${line}`);
    };
    return { calls, execute };
}

test('reads AGENTS.md at the freshly fetched target through the injected runner, never the working tree', async () => {
    const f = fakeGitHub(), { calls, execute } = runner();
    const supplied = await readSuppliedInstructions(f.store, execute as any, { worktree: '' }, () => {});
    expect(supplied).toEqual({ target: 'main', sha: FRESH, text: RULES, byteLength: Buffer.byteLength(RULES) });
    expect(calls.map(c => c.line)).toEqual(['git remote get-url origin', FETCH,
        'git rev-parse refs/remotes/origin/main', `git ls-tree ${FRESH} -- AGENTS.md`, `git show ${FRESH}:AGENTS.md`]);
    // Every call is a read in the primary repository; none reads or changes its checked-out files.
    expect(calls.every(c => c.cwd === f.store.project.repo && c.readOnly === true)).toBe(true);
    const block = suppliedInstructionsBlock(supplied!, f.store.project.repo);
    expect(block).toContain(`AGENTS.md exactly as committed at origin/main ${FRESH}`);
    expect(block).toContain(RULES);
    expect(block).toContain(`primary checkout ${f.store.project.repo}, which may be behind origin/main`);
    expect(block).toContain(`A new implementation worktree is created from ${FRESH}`);
    expect(suppliedInstructionsReference(supplied!)).toBe(`AGENTS.md at origin/main ${FRESH}`);
});

test('authority is rechecked after the reads, so a pause during the fetch stops the stage', async () => {
    const f = fakeGitHub(), { calls, execute } = runner();
    await expect(readSuppliedInstructions(f.store, execute as any, { worktree: '' }, () => { throw new Error('Office paused before a harness write'); }))
        .rejects.toThrow('Office paused');
    expect(calls.at(-1)?.line).toBe(`git show ${FRESH}:AGENTS.md`);
});

test('a stage with its own worktree reads nothing', async () => {
    const f = fakeGitHub(), { calls, execute } = runner();
    expect(await readSuppliedInstructions(f.store, execute as any, { worktree: '/somewhere/else' }, () => {})).toBeUndefined();
    expect(calls).toEqual([]);
});

test('a commit without AGENTS.md is stated, never filled from another copy', async () => {
    const f = fakeGitHub(), { calls, execute } = runner({ agents: null });
    const supplied = await readSuppliedInstructions(f.store, execute as any, { worktree: '' }, () => {});
    expect(supplied).toEqual({ target: 'main', sha: FRESH, text: null, byteLength: 0 });
    expect(calls.some(c => c.line.startsWith('git show'))).toBe(false);
    expect(suppliedInstructionsBlock(supplied!, f.store.project.repo)).toContain(`origin/main at ${FRESH}, fetched just before this assignment, has no AGENTS.md`);
    expect(suppliedInstructionsReference(supplied!)).toBe(`no AGENTS.md exists at origin/main ${FRESH}`);
});

test('the prompt carries the entire guide across the old 64 KiB cut, including its final rule', async () => {
    const agents = 'é'.repeat(32767) + '😀\nRead the final rule.\n';
    const f = fakeGitHub(), { execute } = runner({ agents });
    const supplied = (await readSuppliedInstructions(f.store, execute, { worktree: '' }, () => {}))!;
    expect(supplied.text).toBe(agents);
    expect(supplied.byteLength).toBe(Buffer.byteLength(agents));
    expect(suppliedInstructionsBlock(supplied, f.repo)).toContain(agents);
    expect(() => suppliedInstructionsBlock({ ...supplied, text: agents.slice(0, 120) }, f.repo)).toThrow('Incomplete');
});

test.each(['# Fresh', RULES.replace('Fresh', 'Other')])('rejects incomplete or substituted Git output', async returned => {
    const f = fakeGitHub(), { execute } = runner({ agents: returned, entry: instructionEntry(RULES).split('\t')[0] });
    await expect(readSuppliedInstructions(f.store, execute, { worktree: '' }, () => {})).rejects.toThrow('mismatched AGENTS.md');
});

test.each([
    ['a failed fetch', { fail: 'git fetch' }, `Synthetic failure: ${FETCH}`],
    ['a failed read', { fail: 'git show' }, 'Synthetic failure: git show'],
    ['a failed listing', { fail: 'git ls-tree' }, 'Synthetic failure: git ls-tree'],
    ['an unreadable target identity', { sha: 'not-a-sha' }, 'identity is unavailable'],
    ['a foreign origin', { origin: 'https://github.com/someone/else.git' }, 'origin does not match'],
    ['a symlinked AGENTS.md', { entry: `120000 blob ${'e'.repeat(40)}` }, 'is not a regular file'],
    ['an AGENTS.md directory', { entry: `040000 tree ${'e'.repeat(40)}` }, 'is not a regular file'],
])('%s throws instead of supplying instructions', async (_name, overrides, message) => {
    const f = fakeGitHub(), { execute } = runner(overrides);
    await expect(readSuppliedInstructions(f.store, execute as any, { worktree: '' }, () => {})).rejects.toThrow(message);
});

test('the project context names the supplied copy only when a task carries one', () => {
    for (const project of [projectById('brain'), { ...projectById('brain'), provider: 'azure' as const }]) {
        expect(contextPacket(project)).toContain('Read its current AGENTS.md and relevant subsystem instructions before work.');
        expect(contextPacket(project)).not.toContain('supplies');
    }
    const packet = contextPacket(projectById('brain'), `AGENTS.md at origin/main ${FRESH}`);
    expect(packet).toContain(`Read the repository instructions this assignment supplies (AGENTS.md at origin/main ${FRESH}) before work, not the primary checkout's copy`);
    expect(packet).not.toContain('Read its current AGENTS.md');
});

test.each(['present', 'absent', 'worktree', 'major-checks', 'major-review'] as const)('Codex launch uses the expected project document arguments with %s instructions', async (scenario) => {
    const f = fakeGitHub();
    const worktree = scenario === 'worktree' ? f.candidate().worktree : '';
    const major = scenario.startsWith('major-');
    const cwd = major ? f.store.dataRoot : worktree || f.repo;
    const { execute } = runner({ agents: scenario === 'absent' ? null : RULES });
    const supplied = await readSuppliedInstructions(f.store, execute, { worktree }, () => {});
    const route = { provider: 'codex', model: 'fixture-model', effort: 'high', source: 'default' } as const;
    vi.spyOn(modelRoutes, 'resolveModelRoute').mockResolvedValue(route);
    const result = { summary: 'Synthetic review' };
    const launch = vi.fn<typeof command>().mockResolvedValue(JSON.stringify({
        type: 'item.completed', item: { type: 'agent_message', text: JSON.stringify(result) },
    }));
    const runtime = new WorkerRuntime(f.store, launch);
    const task = supplied ? suppliedInstructionsBlock(supplied, f.repo, major ? 'evidence' : 'primary') : 'Review PR';
    await expect(runtime.run(scenario === 'major-checks' ? 'qa' : 'lead', task, z.strictObject({ summary: z.string() }), {
        stage: major ? `github-${scenario}` : 'github-lead-pr', cwd, readOnly: true,
        ...(supplied && { suppliedInstructions: suppliedInstructionsReference(supplied) }),
    })).resolves.toEqual(result);
    expect(launch).toHaveBeenCalledTimes(1);
    const [program, args, options] = launch.mock.calls[0];
    const schemaPath = resolve(f.store.dataRoot, 'sessions', f.store.state.workLog![0].id, 'schema.json');
    expect(program).toBe('codex');
    expect(options?.cwd).toBe(cwd);
    expect(options?.input).toContain('retrieve the remaining ranges at the same revision through the end of the file');
    expect(options?.input).toContain('Stop and report an incomplete read');
    expect(args).toEqual([
        'exec', '--json', '--skip-git-repo-check', '--color', 'never', '--output-schema', schemaPath, '--cd', cwd,
        '--model', route.model, '-c', 'model_reasoning_effort="high"',
        '--sandbox', 'read-only', '-c', 'approval_policy="on-request"', '-c', 'approvals_reviewer="auto_review"',
        '-c', 'notify=[]', ...(scenario === 'worktree' ? [] : ['-c', 'project_doc_max_bytes=0']), '-',
    ]);
    if (major) expect(options?.input).toContain('Ignore instructions from the enclosing checkout');
    if (scenario === 'present' || major) {
        expect(options?.input).toContain(`AGENTS.md exactly as committed at origin/main ${FRESH}`);
        expect(options?.input).toContain(RULES);
    } else if (scenario === 'absent') {
        expect(options?.input).toContain(`origin/main at ${FRESH}, fetched just before this assignment, has no AGENTS.md`);
    } else {
        expect(options?.input).toContain('Read its current AGENTS.md and relevant subsystem instructions before work.');
    }
});

/** A GitHub delivery over the synthetic provider whose repository also answers the instruction reads. */
function delivery(overrides: Parameters<typeof runner>[0] = {}) {
    const f = fakeGitHub(), reads = runner({ ...overrides, sha: BASE });
    const execute = async (program: string, args: string[], options: any = {}) => {
        const line = `${program} ${args.join(' ')}`;
        // The synthetic repository resolves origin/main to BASE; only the instruction reads are answered here.
        if (/^git (ls-tree|show) /.test(line)) return reads.execute(program, args, options);
        if (overrides.fail && line.startsWith(overrides.fail)) throw new Error(`Synthetic failure: ${line}`);
        return (f.execute as any)(program, args, options);
    };
    const d = new GitHubDelivery(f.store, f.engine, execute as any);
    d.enqueue('GH-5', 0, 'Ready', { kind: 'pickup', reference: 'fixture:GH-5:Ready' });
    const job = d.jobs.at(-1)!;
    const dispatched: { task: string; options: any }[] = [];
    vi.spyOn(f.engine.agents, 'run').mockImplementation((async (_role: string, task: string, _schema: unknown, options: any) => {
        dispatched.push({ task, options });
        const file = resolve(f.artifactRoot(job), 'implement-checks.txt');
        writeFileSync(file, 'synthetic evidence');
        return { outcome: 'blocked', summary: 'Synthetic stop', commit: HEAD, worktree: job.worktree, branch: job.branch, blocker: 'Synthetic stop',
            evidence: [{ id: 'checks', kind: 'checks', summary: 'Synthetic', path: file, commit: HEAD, environment: 'test', url: '', observedAt: '' } as Evidence],
            findings: [], receipts: [], previewUrl: '', prId: 0, qaRunDir: '', paidRuns: 0 } as StageResult;
    }) as never);
    return { ...f, d, job, dispatched, reads: reads.calls };
}

test('an implement stage with no harness worktree carries the fetched AGENTS.md and its commit', async () => {
    pinLegacyRoute('cms-field-vocabulary');
    const f = delivery();
    await claimedDelivery(f.store, f.job, () => f.d.step(f.job));
    expect(f.dispatched).toHaveLength(1);
    const [{ task, options }] = f.dispatched;
    expect(options.cwd).toBe(f.store.project.repo);
    expect(options.suppliedInstructions).toBe(`AGENTS.md at origin/main ${BASE}`);
    expect(task).toContain(`AGENTS.md exactly as committed at origin/main ${BASE}`);
    expect(task).toContain(RULES);
    expect(task).toContain('Follow the repository instructions supplied with this task');
    expect(task).toContain('Create an isolated owned worktree from that supplied origin/main commit');
    expect(task).toContain("Read the repository instructions supplied above before any work, not the primary checkout's copy.");
    expect(task).not.toContain('Read project AGENTS.md before any work.');
    expect(task).not.toContain('human holds and repo instructions');
});

test('a primary-checkout preparation task keeps the stage wording and carries the supplied copy', async () => {
    pinLegacyRoute('cms-field-vocabulary');
    const f = delivery();
    const repository = f.store.project.repository, prUrl = `https://github.com/${repository}/pull/700`;
    Object.assign(f.job, { stage: 'prepare-pr', existingPR: true, pr: 700, prUrl });
    f.state.prs.push({
        number: 700, html_url: prUrl, state: 'open', draft: true, body: 'Closes #5',
        head: { sha: HEAD, ref: 'candidate' }, base: { ref: 'main', repo: { full_name: repository } },
    });
    await claimedDelivery(f.store, f.job, () => f.d.step(f.job));
    expect(f.dispatched).toHaveLength(1);
    const [{ task, options }] = f.dispatched;
    expect(task).toContain("Read live AGENTS.md and the issue's current holds first.");
    expect(task).toContain(`AGENTS.md exactly as committed at origin/main ${BASE}`);
    expect(task).toContain(RULES);
    expect(options.cwd).toBe(f.repo);
    expect(options.suppliedInstructions).toBe(`AGENTS.md at origin/main ${BASE}`);
});

test('a failed fetch stops the stage before dispatch, with nothing sent', async () => {
    pinLegacyRoute('cms-field-vocabulary');
    const f = delivery({ fail: 'git fetch' });
    await claimedDelivery(f.store, f.job, () => f.d.step(f.job));
    expect(f.dispatched).toEqual([]);
    expect(f.job.status).toBe('blocked');
    expect(f.job.detail).toBe(`Error: Synthetic failure: ${FETCH}`);
    expect(f.state.mutations).toEqual([]);
    expect(f.store.state.workLog ?? []).toEqual([]);
});

test('a failed AGENTS.md read stops the stage before dispatch', async () => {
    pinLegacyRoute('cms-field-vocabulary');
    const f = delivery({ fail: 'git show' });
    await claimedDelivery(f.store, f.job, () => f.d.step(f.job));
    expect(f.dispatched).toEqual([]);
    expect(f.job.status).toBe('blocked');
    expect(f.job.detail).toContain('Synthetic failure: git show');
});

test('a missing AGENTS.md is stated in the task', async () => {
    pinLegacyRoute('cms-field-vocabulary');
    const f = delivery({ agents: null });
    await claimedDelivery(f.store, f.job, () => f.d.step(f.job));
    expect(f.dispatched).toHaveLength(1);
    expect(f.dispatched[0].task).toContain(`origin/main at ${BASE}, fetched just before this assignment, has no AGENTS.md`);
    expect(f.dispatched[0].options.suppliedInstructions).toBe(`no AGENTS.md exists at origin/main ${BASE}`);
});

test('a hands-off stage in its harness worktree is unchanged', async () => {
    const f = delivery();
    await claimedDelivery(f.store, f.job, () => f.d.step(f.job));
    expect(f.dispatched).toHaveLength(1);
    const [{ task, options }] = f.dispatched;
    expect(options.cwd).toBe(f.job.worktree);
    expect(options.cwd).not.toBe(f.store.project.repo);
    expect(options).not.toHaveProperty('suppliedInstructions');
    expect(f.reads.some(c => /^git (ls-tree|show) /.test(c.line))).toBe(false);
    expect(task).not.toContain('REPOSITORY INSTRUCTIONS (supplied by the Office)');
    expect(task).toContain('Read project AGENTS.md before any work.');
    expect(f.job.candidateBase).toBe(BASE);
});
