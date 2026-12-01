import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { projectById } from '../../../server/office/projects';
import { SourceScanArchive } from '../../../server/maintenance/source-scan-archive';
import { sha } from '../../../server/store/readback-evidence';
import type { command } from '../../../server/workers/process';

test('historical fallback reads an earlier successful full attempt hidden by a failed rerun and latest index', async () => {
    const root = mkdtempSync(join(tmpdir(), 'office-source-archive-'));
    try {
        const repository = 'JFusco/accessibility-standards';
        const project = { ...projectById('cms-field-vocabulary'), repo: root, repository, target: 'main' };
        const revision = 'b'.repeat(40);
        const time = (order: number) => new Date(Date.now() - 10_000 + order * 1000).toISOString();
        const runs = [33, 32, 31].map(databaseId => ({ databaseId, attempt: databaseId === 32 ? 2 : 1, headSha: revision,
            createdAt: time(databaseId - 31), updatedAt: time(databaseId - 30), event: 'schedule', status: 'completed', conclusion: databaseId === 32 ? 'failure' : 'success' }));
        const issueSource = 'https://www.w3.org/TR/example/';
        const indexSource = 'https://www.w3.org/TR/index/';
        const archive = (id: number) => {
            const manifest = { version: 1, origin: { run: id, attempt: 1, revision }, mode: id === 33 ? 'index' : 'full',
                documents: [{ observation: { url: id === 33 ? indexSource : issueSource, status: 'current',
                    locators: id === 33 ? { '': ['example'] } : { scope: ['example'] }, baseline: 'a'.repeat(64), sha256: 'a'.repeat(64) },
                    observed: null, reviewed: null, expectedLinks: null }] };
            const bytes = JSON.stringify(manifest);
            return { bytes, metadata: { id: id + 100, name: 'standards-evidence-1', expired: false, digest: 'sha256:' + sha(bytes),
                size_in_bytes: bytes.length, workflow_run: { id, head_sha: revision, head_branch: 'main' } } };
        };
        const files = new Map<string, string>();
        const execute = vi.fn<typeof command>(async (program, args, options) => {
            if (program === 'unzip') return files.get(args[1])!;
            if (args[0] === 'run') return JSON.stringify(args.includes('1000') ? runs : [runs[0]]);
            const endpoint = args[1];
            const match = /\/actions\/runs\/(\d+)\/(attempts\/[12]|artifacts\?)/.exec(endpoint);
            if (match) {
                const id = Number(match[1]);
                return JSON.stringify(match[2].startsWith('attempts/') ? {
                    id, path: '.github/workflows/standards-freshness.yml', event: 'schedule', status: 'completed',
                    conclusion: match[2].endsWith('2') ? 'failure' : 'success', run_started_at: time(id - 31),
                    head_branch: 'main', head_sha: revision, run_attempt: Number(match[2].at(-1)), head_repository: { full_name: repository },
                } : { total_count: 1, artifacts: [archive(id).metadata] });
            }
            const artifact = /\/actions\/artifacts\/(\d+)(\/zip)?$/.exec(endpoint);
            if (!artifact) throw new Error('Unexpected read');
            const record = archive(Number(artifact[1]) - 100);
            if (!artifact[2]) return JSON.stringify(record.metadata);
            writeFileSync(options!.stdoutPath!, record.bytes);
            files.set(options!.stdoutPath!, record.bytes);
            return '';
        });
        const reader = new SourceScanArchive(project, root, execute);
        const latest = await reader.latest();
        const newer = await reader.intervening(latest, { run: 31, attempt: 1, revision });
        expect(newer.map(result => [result.origin.run, result.mode, result.documents[0].observation.url])).toEqual([
            [33, 'index', indexSource], [32, 'full', issueSource],
        ]);
        const first = await reader.lookup({ run: 33, attempt: 1, revision });
        await expect(reader.read({ ...first!, sha256: '0'.repeat(64) })).rejects.toThrow('archive metadata does not match');
        reader.dispose();
    } finally {
        rmSync(root, { recursive: true, force: true });
    }
});
