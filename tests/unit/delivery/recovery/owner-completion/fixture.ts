import { mkdirSync, writeFileSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import type { StageResult, WorkTime } from '../../../../../src/shared';
import { refusedWriter } from '../../attempts/quota/refused-writer';
import { fakeGitHub, HEAD } from '../../support/fake-github';

const closed = { state: 'closed', state_reason: 'completed', closed_at: '2026-12-05T21:12:50Z' };

/** A stopped implementation with a retained checkout and an ended writer, whose issue a person closed as completed. */
export function closedImplementation(setup = refusedWriter()) {
    const { f, job } = setup;
    job.candidateBase = HEAD;
    job.head = '';
    job.prUrl = '';
    Object.assign(f.state.issue, closed);
    const common = resolve(f.repo, '.git'), admin = resolve(common, 'worktrees', 'candidate');
    mkdirSync(admin, { recursive: true });
    writeFileSync(resolve(job.worktree, '.git'), 'gitdir: ' + relative(job.worktree, admin) + '\n');
    writeFileSync(resolve(admin, 'gitdir'), relative(admin, resolve(job.worktree, '.git')) + '\n');
    const registry = { worktree: job.worktree, admin, head: HEAD };
    f.delivery.execute = async (program, args, opts) => {
        if (program === 'git') {
            if (args.includes('--git-common-dir') && opts?.cwd === f.repo) return common + '\n';
            if (args.includes('--absolute-git-dir')) return registry.admin + '\n';
            if (args[0] === 'worktree' && args.includes('-z') && opts?.cwd === f.repo)
                return ['worktree ' + registry.worktree, 'HEAD ' + registry.head, 'branch refs/heads/' + job.branch, '', ''].join('\0');
            if (args.includes('--porcelain=v2')) return ['# branch.oid ' + f.state.local.head, '# branch.head ' + f.state.local.branch,
                ...(f.state.local.dirty ? ['? file.ts'] : []), ''].join('\0');
        }
        return f.execute(program, args, opts);
    };
    return { ...setup, registry };
}

/** A developer returned `blocked` before any candidate existed, then a person delivered the fix and the issue closed as completed. */
export function closedVerdict(f = fakeGitHub(5, { onDisk: true })) {
    f.delivery.enqueue('GH-5', 0, 'Ready', { kind: 'pickup', reference: 'fixture:GH-5:Ready' });
    const job = f.delivery.jobs.at(-1)!, at = f.store.clock.now().toISOString(), worker = crypto.randomUUID();
    const claim = f.store.claimWork({ projectId: f.store.project.id, kind: 'delivery', id: job.id }, 'fixture worker', 'implement', 'delivery')!;
    f.store.finishClaim(claim.id, 'completed');
    const result: StageResult = { outcome: 'blocked', summary: 'Another session owns this ticket.', commit: '', evidence: [], findings: [], receipts: [],
        previewUrl: '', worktree: '', branch: '', prId: 0, qaRunDir: '', paidRuns: 0, blocker: 'Another session owns this ticket.' };
    Object.assign(job, { status: 'blocked', stage: 'implement', detail: 'Error: Another session owns this ticket.', admittedAssignees: ['JFusco'],
        stop: { kind: 'unclassified', at }, steps: [{ stage: 'implement', result, workerId: worker }] });
    f.store.state.workLog = [{ id: worker, requestId: job.id, sessionId: worker, stage: 'github-implement', ticket: job.key, lane: 'delivery', provider: 'claude',
        role: 'developer', status: 'blocked', executionStatus: 'completed', claimId: claim.id, startedAt: at, endedAt: at } as WorkTime];
    Object.assign(f.state.issue, closed);
    return { f, job };
}
