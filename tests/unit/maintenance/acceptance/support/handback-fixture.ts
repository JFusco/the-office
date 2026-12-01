import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import type { MaintenancePublicationCandidate as Candidate, MaintenanceResult, MaintenanceRun } from '../../../../../src/shared';
import { Store } from '../../../../../server/store/store';
import { projectById } from '../../../../../server/office/projects';
import { command } from '../../../../../server/workers/process';
import { prepareEditorClone } from '../../../../../server/maintenance/publication/editor-clone';
import { bindEditorOutput, openEditorAttempt } from '../../../../../server/maintenance/acceptance/attempt';

export function handbackFixture(clean: (() => void)[]) {
    const root = realpathSync(mkdtempSync(join(tmpdir(), 'accept-editor-')));
    clean.push(() => rmSync(root, { recursive: true, force: true }));
    const home = join(root, 'home'), repo = join(root, 'original'), candidateDir = join(root, 'candidate'), parent = join(root, 'clones'), data = join(root, 'data');
    for (const path of [home, repo, parent, data, join(data, 'maintenance-v2')]) mkdirSync(path, { mode: 0o700 });
    const env = { PATH: process.env.PATH!, HOME: home, XDG_CONFIG_HOME: home, GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1', GIT_TERMINAL_PROMPT: '0' };
    const git = (cwd: string, ...args: string[]) => execFileSync('git', args, { cwd, env, encoding: 'utf8' }).trim();
    const execute: typeof command = (program, args, opts = {}) => command(program, args, { ...opts, replaceEnv: { ...opts.replaceEnv, ...env } });
    git(repo, 'init', '-q', '--template=', '-b', 'main');
    git(repo, 'config', 'user.name', 'Fixture'); git(repo, 'config', 'user.email', 'fixture@example.invalid');
    writeFileSync(join(repo, 'source.ts'), 'original\n'); writeFileSync(join(repo, 'pnpm-lock.yaml'), 'fixture: old\n');
    git(repo, 'add', '.'); git(repo, 'commit', '-qm', 'initial');
    const base = git(repo, 'rev-parse', 'HEAD'), branch = 'codex/21-fixture';
    git(repo, 'worktree', 'add', '-qb', branch, candidateDir, base);
    const project = { ...projectById('cms-field-vocabulary'), repo }, path = join(root, 'office.sqlite');
    const reopen = () => { const s = new Store(path, project, data); clean.push(() => { if (s.db.isOpen) s.close(); }); return s; };
    const store = reopen(); store.state.paused = false;
    const candidate: Candidate = { index: 0, key: 'fix-21',
        issue: { number: 21, nodeId: 'I21', title: 'fixture', url: '', effectId: 'fixture', adopted: true, at: '' },
        candidate: { base, branch, worktree: candidateDir, gitDir: git(candidateDir, 'rev-parse', '--absolute-git-dir'), gitCommonDir: join(repo, '.git'),
            createdBy: 'maintenance', at: '', hooks: { hooksPath: '', destinations: [], chain: '' } } };
    const run: MaintenanceRun = { id: 'run-weekly', publicationVersion: 2, acceptancePolicy: 'a'.repeat(64), weekly: true, stage: 'proposal', requestedAt: '',
        startedAt: '', endedAt: '', status: 'working', error: '', steps: [], publication: { version: 1, candidates: [candidate], evidence: [] } };
    store.state.maintenance = { runs: [run], ledger: '', lastDaily: '', lastWeekly: '' };
    const proposal = async (message: string, watchVersion: 1 | 2 = 1) => {
        delete candidate.editor;
        const clone = await prepareEditorClone(store, execute, candidate, () => {}, parent, home, watchVersion);
        const step = run.steps.length, attempt = openEditorAttempt(store, run, candidate, step);
        writeFileSync(join(clone.worktree, 'source.ts'), 'changed source\n'); writeFileSync(join(clone.worktree, 'pnpm-lock.yaml'), 'fixture: new\n');
        git(clone.worktree, 'add', '.'); git(clone.worktree, '-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-qm', message);
        const head = git(clone.worktree, 'rev-parse', 'HEAD'), worker = 'worker-' + step;
        const built = { issue: 21, head, branch, worktree: clone.worktree, summary: 'synthetic proposal' };
        const result: MaintenanceResult = { outcome: 'passed', summary: '', ledger: '', receipts: [], candidates: [built], blocker: '', checks: [] };
        run.steps.push({ stage: 'proposal', role: 'developer', at: '', publicationVersion: 2, result });
        run.publication!.evidence.push({ step, stage: 'proposal', workerId: worker, issue: 21, branch, head, checks: [] });
        bindEditorOutput(store, attempt, worker, head);
        return { head, step, attempt, clone, built, editor: candidate.editor! };
    };
    return { root, store, candidate, run, execute, branch, base, git, reopen, proposal };
}
