import { randomUUID } from 'node:crypto';
import { linkSync, mkdtempSync, readFileSync, realpathSync, renameSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, onTestFinished, test } from 'vitest';
import type { DailyCheckpoint, MaintenanceRun, WorkTime } from '../../../src/shared';
import { failedNativeFiles } from '../../../server/operations/failed-native-files';
import { sha } from '../../../server/store/readback-evidence';
import { failedNativeFilesFixture } from './failed-native-fixture';

const date = '2026-11-03';
function fixture() {
    const repo = mkdtempSync(join(realpathSync(tmpdir()), 'office-native-files-'));
    onTestFinished(() => rmSync(repo, { recursive: true, force: true }));
    const run = { id: randomUUID(), checkpointId: randomUUID(), nativeRunId: randomUUID() } as MaintenanceRun;
    const point = { id: run.checkpointId!, date, runId: run.id } as DailyCheckpoint;
    const worker = { id: randomUUID(), sessionId: randomUUID(), requestId: run.id, startedAt: date + 'T22:00:00Z',
        endedAt: date + 'T22:10:00Z' } as WorkTime;
    const catalog = failedNativeFilesFixture(repo, run, point, worker);
    const root = join(repo, '.state'), nightly = join(root, 'nightly'), dir = join(nightly, 'office-' + worker.id.slice(0, 8));
    const paths = {
        ledger: join(root, 'nightly.json'), native: join(nightly, 'runs', run.nativeRunId + '.json'),
        publication: join(root, 'publication.json'), registration: join(nightly, 'branches', sha(catalog.branch) + '.json'),
        checkout: join(dir, 'catalog-checkout.json'), install: join(dir, 'install-failure.json'),
        initial: join(dir, 'issue-41.json'), final: join(dir, 'issue-41-final.json'), card: join(dir, 'catalog-card.json'),
        start: join(dir, 'catalog-start.md'), blocked: join(dir, 'catalog-blocked.md'),
    };
    const check = () => failedNativeFiles(repo, run, point, worker);
    return { check, catalog, paths, point, worker, run, dir };
}

test('returns only exact catalog identities and a stable proof bound to all original receipts', () => {
    const { check, catalog, paths } = fixture();
    const first = check();
    expect(first).toEqual({ catalog, proof: expect.stringMatching(/^[a-f0-9]{64}$/) });
    expect(check()).toEqual(first);
    // Equivalent JSON with different bytes still requires a new approval.
    writeFileSync(paths.initial, readFileSync(paths.initial, 'utf8') + '\n');
    expect(check().proof).not.toBe(first.proof);
});

test('older successes and offset timestamps do not establish publication for this failed attempt', () => {
    const { check, catalog, paths } = fixture();
    const prior = JSON.parse(readFileSync(paths.publication, 'utf8'));
    Object.assign(prior, { lastSuccess: '2026-11-02T22:00:00Z', lastPr: 5, lastMergeCommit: 'c'.repeat(40) });
    writeFileSync(paths.publication, JSON.stringify(prior));
    const observed = JSON.parse(readFileSync(paths.install, 'utf8'));
    observed.observedAt = date + 'T22:00:05.123456+00:00';
    writeFileSync(paths.install, JSON.stringify(observed));
    expect(check().catalog).toEqual(catalog);
});

type File = keyof ReturnType<typeof fixture>['paths'];
const changes: [File, string, unknown][] = [
    ['ledger', 'active', {}], ['ledger', 'completed', { [date]: {} }], ['ledger', 'lastFailure.id', randomUUID()],
    ['ledger', 'lastFailure.reason', 'another failure'], ['ledger', 'lastFailure.at', date + 'T22:00:09Z'],
    ['native', 'phase', 'completed'], ['native', 'authorId', randomUUID()], ['native', 'slotDate', '2026-11-04'],
    ['native', 'trigger', 'manual'], ['native', 'reason', 'unknown'], ['native', 'id', randomUUID()],
    ['publication', 'active', {}], ['publication', 'lastRun.id', randomUUID()], ['publication', 'lastRun.outcome', 'published'],
    ['publication', 'lastOutcome', 'published'], ['publication', 'lastRun.trigger', 'manual'],
    ['publication', 'lastSuccess', date + 'T22:00:06Z'], ['publication', 'lastRun.pr', 9],
    ['registration', 'baseSha', 'b'.repeat(40)], ['checkout', 'branch', '../foreign'], ['checkout', 'issue', '../escape'],
    ['checkout', 'worktree', '/unrelated'], ['install', 'command', 'another command'], ['install', 'exitCode', 0],
    ['install', 'stagesNotReached', ['merge']], ['install', 'observedAt', date + 'T22:10:01Z'],
    ['install', 'worktree', '/other'], ['install', 'runId', randomUUID()], ['initial', 'number', 2],
    ['initial', 'assignees.0.login', 'other'], ['final', 'state', 'CLOSED'], ['final', 'comments.0.author.login', 'other'],
    ['final', 'comments.0.body', 'altered'], ['final', 'comments.1.url', 'https://other.invalid/'],
    ['final', 'projectItems.0.status.name', 'Done'], ['card', 'title', 'other'], ['card', 'body', 'other'],
];
test.each(changes)('refuses altered %s receipt field %s', (file, key, value) => {
    const { check, paths } = fixture();
    const stored = JSON.parse(readFileSync(paths[file], 'utf8'));
    const parts = key.split('.'), property = parts.pop()!;
    let target = stored;
    for (const part of parts) target = target[part];
    target[property] = value;
    writeFileSync(paths[file], JSON.stringify(stored));
    expect(check).toThrow('Failed native receipt set');
});

test.each(['worker', 'window', 'session', 'point', 'run', 'native'])('requires the original %s identity and window', change => {
    const { worker, point, run, check } = fixture();
    if (change === 'worker') worker.id = worker.id.slice(0, 8) + '../escape';
    if (change === 'window') worker.endedAt = date + 'T22:00:07Z';
    if (change === 'session') worker.sessionId = randomUUID();
    if (change === 'point') point.id = randomUUID();
    if (change === 'run') worker.requestId = randomUUID();
    if (change === 'native') run.nativeRunId = '../escape';
    expect(check).toThrow('Failed native receipt set');
});

test.each(['parent', 'leaf', 'alias', 'oversize', 'missing', 'altered'])('rejects %s receipt changes', change => {
    const { check, dir, paths } = fixture();
    if (change === 'parent' || change === 'leaf') {
        const path = change === 'parent' ? dir : paths.start;
        renameSync(path, path + '-other');
        symlinkSync(path + '-other', path);
    }
    if (change === 'alias') linkSync(paths.card, join(dir, 'copy'));
    if (change === 'oversize') writeFileSync(paths.install, readFileSync(paths.install, 'utf8') + ' '.repeat(256 * 1024));
    if (change === 'missing') rmSync(paths.start);
    if (change === 'altered') writeFileSync(paths.blocked, 'changed');
    expect(check).toThrow('Failed native receipt set');
});
