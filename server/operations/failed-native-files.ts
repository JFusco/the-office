import { ok as requireProof } from 'node:assert/strict';
import { lstatSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { DailyCheckpoint, MaintenanceRun, WorkTime } from '../../src/shared';
import { OPERATOR_LOGIN } from '../github/identity/office-authors';
import { readBoundedBytesNoFollowSync } from '../store/owned-artifact';
import { digest, ownedPath, sha } from '../store/readback-evidence';
import type { FailedCatalog } from './failed-native-provider';

const uuid = z.uuid(), time = z.iso.datetime({ offset: true }), text = z.string().min(1);
const commit = z.string().regex(/^[a-f0-9]{40}$/), issueNumber = z.int().positive();
const trigger = z.literal('scheduled-agent'), reason = z.literal('pinned-pnpm-install-failed');
const native = z.strictObject({
    id: uuid, slotDate: z.iso.date(), startedAt: time, trigger, publicationRunId: uuid, phase: z.literal('failed'),
    protocolVersion: z.literal(2), authorId: uuid, reason, completedAt: time,
    vocabulary: z.unknown().optional(), uiPatterns: z.unknown().optional(),
});
const ledger = z.strictObject({
    schemaVersion: z.literal(1), active: z.null().optional(), completed: z.record(z.string(), z.unknown()),
    attempts: z.record(z.string(), z.unknown()), manual: z.record(z.string(), z.unknown()).optional(), retryAfter: time.optional(),
    lastFailure: z.strictObject({ id: uuid, at: time, reason }),
});
const publication = z.strictObject({
    active: z.null().optional(), lastAttempt: time, trigger, lastOutcome: z.literal('failed'), lastCompletedAt: time,
    lastRun: z.strictObject({ id: uuid, startedAt: time, trigger, outcome: z.literal('failed'), completedAt: time }),
    lastSuccess: time.optional(), lastPr: issueNumber.optional(), lastMergeCommit: commit.optional(),
});
const checkout = z.strictObject({
    kind: z.literal('catalog'), runId: uuid, issue: issueNumber, branch: text, worktree: text, baseSha: commit, createdAt: time,
});
const failure = z.strictObject({
    runId: uuid, worktree: text, observedAt: time, exitCode: z.literal(1), diagnosis: text,
    command: z.literal('pnpm install --frozen-lockfile && pnpm --dir web/brain install --frozen-lockfile && git status --short'),
    output: text.includes('pnpm').includes('ENOEXEC'), stagesNotReached: z.array(text),
});
const author = z.object({ login: z.literal(OPERATOR_LOGIN) });
const issue = z.object({ number: issueNumber, state: z.literal('OPEN'), url: text, assignees: z.tuple([author]) });
const initial = issue.extend({ title: text, body: text, comments: z.tuple([]), labels: z.tuple([z.object({ name: z.literal('documentation') })]) });
const card = z.object({ title: text, body: text, type: z.literal('Issue'), url: text, id: z.string().regex(/^PVTI_[a-zA-Z0-9_-]+$/) });
const comment = z.object({ url: text, body: text, author, createdAt: time, isMinimized: z.literal(false),
    includesCreatedEdit: z.literal(false), viewerDidAuthor: z.literal(true), authorAssociation: z.literal('OWNER') });
const final = issue.extend({ comments: z.tuple([comment, comment]), projectItems: z.tuple([
    z.object({ title: z.literal('Brain'), status: z.object({ name: z.literal('In progress') }) }),
]) });

/** Only fixed receipts under the trusted root. Recheck every component after assembling the proof. */
function receipts(repo: string) {
    requireProof(realpathSync(repo) === repo);
    const root = { dataRoot: repo };
    const files: { path: string; owner: ReturnType<typeof ownedPath>; sha256: string; ctime: number }[] = [];
    const read = (name: string) => {
        const path = join(repo, '.state', name), owner = ownedPath(root, path);
        const file = readBoundedBytesNoFollowSync(path, name === 'nightly.json' ? 8 * 1024 ** 2 : 256 * 1024, process.getuid?.());
        requireProof('bytes' in file && file.identity.ino === owner.at(-1)?.ino && file.identity.dev === owner.at(-1)?.dev);
        files.push({ path, owner, sha256: file.sha256, ctime: file.identity.ctimeMs });
        return new TextDecoder('utf-8', { fatal: true }).decode(file.bytes);
    };
    return { read, json: (name: string): unknown => JSON.parse(read(name)), proof() {
        for (const file of files)
            requireProof(isDeepStrictEqual(file.owner, ownedPath(root, file.path)) && file.ctime === lstatSync(file.path).ctimeMs);
        return digest(files);
    } };
}

/** Establish this failed attempt's local facts only. No worker session or provider lookup. */
export function failedNativeFiles(repo: string, run: MaintenanceRun, point: DailyCheckpoint, worker: WorkTime):
    { catalog: FailedCatalog; proof: string } {
    try {
        const id = uuid.parse(run.nativeRunId);
        requireProof([worker.id, worker.sessionId, run.id, point.id].every(value => uuid.safeParse(value).success) &&
            point.runId === run.id && run.checkpointId === point.id && worker.requestId === run.id);
        const files = receipts(repo), dir = 'nightly/office-' + worker.id.slice(0, 8) + '/';
        const last = ledger.parse(files.json('nightly.json')), failed = native.parse(files.json('nightly/runs/' + id + '.json'));
        const published = publication.parse(files.json('publication.json')), attempt = published.lastRun;
        requireProof(failed.id === id && failed.slotDate === point.date && failed.authorId === worker.sessionId &&
            last.lastFailure.id === id && last.lastFailure.at === failed.completedAt && !Object.hasOwn(last.completed, point.date) &&
            last.attempts[point.date] === 1 && !Object.hasOwn(last.manual ?? {}, point.date) &&
            !Object.values(last.completed).some(item => item && typeof item === 'object' &&
                ('id' in item && item.id === id || 'publicationRunId' in item && item.publicationRunId === attempt.id)) &&
            attempt.id !== id && attempt.id === failed.publicationRunId && attempt.startedAt === published.lastAttempt &&
            attempt.completedAt === published.lastCompletedAt && (published.lastSuccess
                ? Date.parse(published.lastSuccess) < Date.parse(attempt.startedAt)
                : published.lastPr === undefined && published.lastMergeCommit === undefined));
        const registration = checkout.parse(files.json(dir + 'catalog-checkout.json'));
        const { issue, baseSha } = registration, branch = 'codex/' + issue + '-refresh-official-catalogs';
        const worktree = join(repo, '.state/nightly/worktrees', id + '-' + issue);
        requireProof(registration.runId === id && registration.branch === branch && registration.worktree === worktree &&
            isDeepStrictEqual(registration, files.json('nightly/branches/' + sha(branch) + '.json')));
        const stop = failure.parse(files.json(dir + 'install-failure.json'));
        requireProof(stop.runId === id && stop.worktree === worktree && isDeepStrictEqual(stop.stagesNotReached,
            ['refresh', 'links', 'curation', 'content-review', 'prepare', 'push', 'pull-request', 'merge', 'verify', 'complete']));
        const before = initial.parse(files.json(dir + 'issue-' + issue + '.json'));
        const after = final.parse(files.json(dir + 'issue-' + issue + '-final.json'));
        const saved = card.parse(files.json(dir + 'catalog-card.json'));
        const url = 'https://github.com/' + OPERATOR_LOGIN + '/brain/issues/' + issue, prefix = url + '#issuecomment-';
        const [start, blocked] = after.comments;
        requireProof(before.number === issue && after.number === issue && before.url === url && after.url === url && saved.url === url &&
            before.title === '[Chore] Refresh official catalogs for ' + point.date && saved.title === before.title &&
            saved.body === before.body && before.body.trim() && start.url !== blocked.url &&
            after.comments.every(c => c.url.startsWith(prefix) && /^[1-9]\d*$/.test(c.url.slice(prefix.length))) &&
            start.body === files.read(dir + 'catalog-start.md') && blocked.body === files.read(dir + 'catalog-blocked.md') &&
            blocked.body.includes(id) && blocked.body.includes(failed.reason));
        const times = [time.parse(worker.startedAt), attempt.startedAt, failed.startedAt, registration.createdAt, start.createdAt,
            stop.observedAt, attempt.completedAt, failed.completedAt, blocked.createdAt, time.parse(worker.endedAt)].map(Date.parse);
        requireProof(times.every((value, index) => Number.isFinite(value) && (!index || value >= times[index - 1])));
        return { catalog: { issue, baseSha, worktree, branch, title: before.title, body: before.body, card: saved.id,
            comments: after.comments.map(({ url, body }) => ({ url, body })) },
            proof: digest([run.id, point.id, worker.id, worker.sessionId, worker.startedAt, worker.endedAt, files.proof()]) };
    } catch { throw Error('Failed native receipt set is incomplete or changed'); }
}
