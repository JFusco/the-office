import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import type { DailyCheckpoint, MaintenanceRun, WorkTime } from '../../../src/shared';
import type { FailedCatalog } from '../../../server/operations/failed-native-provider';
import { sha } from '../../../server/store/readback-evidence';

/** Eleven synthetic receipts in the caller's isolated repository. No worker session required. */
export function failedNativeFilesFixture(repo: string, run: MaintenanceRun, point: DailyCheckpoint, worker: WorkTime,
    issue = 41): FailedCatalog {
    const id = run.nativeRunId!, publicationRunId = '2251b0de-d9fb-4807-a639-da05a9b518c6';
    const at = (second: number) => new Date(Date.parse(worker.startedAt) + second * 1000).toISOString();
    const save = (name: string, value: unknown) => {
        const file = join(repo, '.state', name);
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, typeof value === 'string' ? value : JSON.stringify(value));
    };
    const dir = 'nightly/office-' + worker.id.slice(0, 8) + '/';
    const reason = 'pinned-pnpm-install-failed', trigger = 'scheduled-agent';
    save('nightly.json', { schemaVersion: 1, completed: {}, attempts: { [point.date]: 1 },
        lastFailure: { id, at: at(7), reason } });
    save('nightly/runs/' + id + '.json', { id, publicationRunId, authorId: worker.sessionId, slotDate: point.date,
        phase: 'failed', reason, trigger, protocolVersion: 2, startedAt: at(2), completedAt: at(7) });
    save('publication.json', { lastAttempt: at(1), trigger, lastOutcome: 'failed', lastCompletedAt: at(6),
        lastRun: { id: publicationRunId, trigger, startedAt: at(1), completedAt: at(6), outcome: 'failed' } });
    const branch = 'codex/' + issue + '-refresh-official-catalogs', baseSha = 'a'.repeat(40);
    const worktree = join(repo, '.state/nightly/worktrees', id + '-' + issue);
    const checkout = { runId: id, worktree, issue, branch, baseSha, kind: 'catalog', createdAt: at(3) };
    save('nightly/branches/' + sha(branch) + '.json', checkout);
    save(dir + 'catalog-checkout.json', checkout);
    save(dir + 'install-failure.json', { observedAt: at(5), runId: id, worktree, exitCode: 1,
        command: 'pnpm install --frozen-lockfile && pnpm --dir web/brain install --frozen-lockfile && git status --short',
        output: 'pnpm ENOEXEC', diagnosis: 'Install failed before refresh.',
        stagesNotReached: ['refresh', 'links', 'curation', 'content-review', 'prepare', 'push', 'pull-request', 'merge', 'verify', 'complete'] });
    const url = 'https://github.com/JFusco/brain/issues/' + issue, card = 'PVTI_fixture';
    const title = '[Chore] Refresh official catalogs for ' + point.date, body = 'Update the catalog for this slot.';
    const author = { login: 'JFusco' }, common = { number: issue, state: 'OPEN', assignees: [author], url };
    const comments = ['Starting catalog work.', id + ' stopped with ' + reason].map((value, index) =>
        ({ url: url + '#issuecomment-' + (100 + index), body: value }));
    save(dir + 'issue-' + issue + '.json', { ...common, title, body, comments: [], labels: [{ name: 'documentation' }] });
    save(dir + 'issue-' + issue + '-final.json', { ...common, comments: comments.map((item, index) => ({
        ...item, author, createdAt: at(index ? 8 : 4), authorAssociation: 'OWNER', viewerDidAuthor: true,
        isMinimized: false, includesCreatedEdit: false,
    })), projectItems: [{ title: 'Brain', status: { name: 'In progress' } }] });
    save(dir + 'catalog-card.json', { id: card, url, title, body, type: 'Issue' });
    save(dir + 'catalog-start.md', comments[0].body);
    save(dir + 'catalog-blocked.md', comments[1].body);
    return { issue, baseSha, branch, worktree, card, title, body, comments };
}
