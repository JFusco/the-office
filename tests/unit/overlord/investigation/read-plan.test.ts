import { mkdirSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { readPlan, requestedTools } from '../../../../server/overlord/investigation/read-plan';
import { investigate } from '../../../../server/overlord/investigation/session';
import { candidates, reserve, runInvestigation } from '../../../../server/overlord/investigation/wake';
import { leads } from '../../../../server/overlord/investigation/sources';
import { latest } from '../../../../server/overlord/investigation/journal';
import type { command } from '../../../../server/workers/process';
import type { repairSession } from '../../../../server/overlord/repair-session';
import { stopped } from '../recovery-fixture';

test.each([
    ['history,changes', 'echo hello'], ['history,history', ''], ['issue,', ''],
    ['changes,saved:x:0', ''], ['runs,url', ''], ['issue,pr,runs,checks,releases,history,changes', ''],
])('rejects unsafe or over-budget group %s before dispatch', (read, command) => {
    expect(() => readPlan({ read, command }, 6)).toThrow();
});

test('old requests and saved pages retain their single tool identity', () => {
    expect(requestedTools({ read: 'issue,pr', command: 'ls' })).toEqual(['read', 'command']);
    expect(readPlan({ read: 'saved:x:0', command: '' }, 1)).toMatchObject({
        count: 1, operations: [{ tool: 'read', arg: 'saved:x:0' }],
    });
});

function setup() {
    const { store, dir: path, blocked, commit } = stopped();
    const dir = realpathSync(path);
    mkdirSync(join(dir, 'overlord'), { mode: 0o700 });
    const select = () => candidates(store, () => leads(store, blocked, [], () => 'clear'))[0];
    const reads: string[] = [];
    const execute = vi.fn<typeof command>(async (_, args) => {
        if (args.includes('rev-parse')) return commit;
        if (args.includes('--stat')) { reads.push('changes'); return 'changed files'; }
        if (args.includes('log')) { reads.push('history'); return 'recorded commits'; }
        return '';
    });
    const run = (worker: typeof repairSession, enabled = () => true, saved = () => {}) => {
        const candidate = select(), entry = reserve(candidate, commit)!;
        return runInvestigation(candidate, entry, enabled, (current, checkpoint) =>
            investigate(store, entry, dir, { repo: dir } as never, current, () => {
                checkpoint();
                saved();
            }, execute, worker));
    };
    return { store, run, reads };
}

const answer = (read = '') => ({ session: 'receipt', provider: 'codex' as const, model: 'test',
    effort: 'high', result: { command: '', read, finding: 'Inspect evidence', next: 'Check the revision',
        briefTeam: false, revisitMinutes: 0 } });

test('a group costs one model turn but each read, including unavailable evidence, spends a slot', async () => {
    const { run, reads, store } = setup();
    const worker = vi.fn<typeof repairSession>()
        .mockResolvedValueOnce(answer('history, changes, issue'))
        .mockResolvedValueOnce(answer('history,changes,pr'))
        .mockResolvedValueOnce(answer('changes'));
    await expect(run(worker)).rejects.toThrow('read allowance exhausted');
    expect(reads).toEqual(['history', 'changes', 'history', 'changes']);
    const prompts = worker.mock.calls.map(([input]) => input.prompt);
    expect(prompts[0]).toContain('6 model turns and 6 reads remain');
    expect(prompts[0]).toContain('300s total, 120s without stdout, 0 retries');
    expect(prompts[1]).toContain('5 model turns and 3 reads remain');
    expect(prompts[1]).toContain('recorded commits');
    expect(prompts[1]).toContain('changed files');
    expect(prompts[1]).toContain('Read unavailable');
    expect(prompts[2]).toContain('4 model turns and 0 reads remain');
    expect(latest(store)[0].next).toContain('4 completed tool results');
});

test('losing ownership between reads retains the first result and names the missing one on the next claim', async () => {
    const { run, reads, store } = setup();
    let enabled = true;
    await expect(run(async () => answer('history,changes'), () => enabled, () => {
        if (reads.length) enabled = false;
    })).rejects.toThrow('Case changed');
    const last = latest(store)[0];
    expect(last.turn?.tools).toMatchObject({
        'read:history': { status: 'completed' }, 'read:changes': { status: 'requested' },
    });
    expect(last.state).toBe('interrupted');
    expect(reads).toEqual(['history']);
    vi.spyOn(store.clock, 'now').mockReturnValue(new Date(last.nextAt!));
    const resumed = vi.fn<typeof repairSession>().mockResolvedValueOnce(answer('changes')).mockResolvedValueOnce(answer());
    await run(resumed);
    const prompt = resumed.mock.calls[0][0].prompt;
    expect(prompt).toContain('recorded commits');
    expect(prompt).toContain('"unknown":["read:changes"]');
    expect(prompt).toContain('6 model turns and 6 reads remain');
    expect(reads).toEqual(['history', 'changes']);
    expect(resumed.mock.calls[1][0].prompt).toContain('changed files');
    expect(latest(store)[0].state).toBe('waiting');
});
