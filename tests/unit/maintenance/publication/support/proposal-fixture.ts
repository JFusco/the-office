import { mkdirSync } from 'node:fs';
import { basename, dirname, resolve } from 'node:path';
import { fakeMaintenanceGitHub } from './fake-maintenance-github';
import { BODY } from './issue-body';
import type { LaunchQualificationRefusal } from '../../../../../server/workers/launch-qualification';
import type { MaintenanceRun } from '../../../../../src/shared';

const BASE = 'b'.repeat(40);
export const identity = { source: 'contentstack-docs', locator: 'https://example.test/docs#fields', change: 'field x added', profile: 'contentstack' };
export const surface = { issue: 0, worktree: '', branch: '', head: '', summary: 'contentstack-docs https://example.test/docs#fields: field x added (contentstack)' };
const approach = { plan: 'none', review: 'focused', validation: 'developer-checks', checks: [], reason: 'r' } as any;

export function proposalFixture(decision: Record<string, unknown> = {}, onDisk = false) {
    const f = fakeMaintenanceGitHub({ onDisk });
    const run = { id: 'run-1', requestedAt: '', startedAt: '', endedAt: '', status: 'working', weekly: true, stage: 'proposal', error: '', steps: [] } as MaintenanceRun;
    f.store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: '' };
    mkdirSync(resolve(f.project.repo, '.git', 'worktrees'), { recursive: true });
    const launches: any[] = [];
    const agents = { run: async (_role: string, _task: string, _schema: unknown, opts: any) => { launches.push(opts); return { outcome: 'create', issue: 0, title: '[Bug] Restore x', body: BODY, labels: ['bug', 'area:sources'], identity, approach: null, summary: 's', blocker: '', ...decision }; } };
    let branch = '', name = '';
    const execute = async (program: string, args: string[], options: any = {}) => {
        if (program === 'gh') return f.execute(program, args, options);
        const line = args.join(' ');
        if (line === 'remote get-url origin') return `https://github.com/${f.repository}.git`;
        if (args[0] === 'fetch' || args[0] === 'for-each-ref' || args[0] === 'status') return '';
        if (line === 'rev-parse refs/remotes/origin/main' || line === 'rev-parse HEAD') return BASE;
        if (args[0] === 'worktree') { branch = args[3]; name = basename(args[4]); mkdirSync(args[4], { recursive: true }); mkdirSync(resolve(f.project.repo, '.git', 'worktrees', name), { recursive: true }); return ''; }
        if (line === 'branch --show-current') return branch;
        if (line === 'rev-parse --absolute-git-dir') return resolve(f.project.repo, '.git', 'worktrees', name);
        if (line === 'rev-parse --git-common-dir') return resolve(f.project.repo, '.git');
        return f.execute(program, args, options);
    };
    const ctx = (qualified: () => LaunchQualificationRefusal | undefined = () => undefined, run = f.store.state.maintenance!.runs[0]) => ({ store: f.store, execute: execute as any, agents: agents as any, run, index: 0, surface, approach,
        evidence: JSON.stringify({ candidates: [surface] }), policies: [], owner: (subject: string, issue?: number) => ({ run, claim: 'maintenance' as const, subject, issue, current: () => undefined }),
        skip: () => false, assertCurrent: () => {}, qualified });
    return { ...f, get store() { return f.store; }, run, launches, ctx, expected: resolve(dirname(f.project.repo), `${basename(f.project.repo)}-worktrees`, '100-restore-x') };
}
