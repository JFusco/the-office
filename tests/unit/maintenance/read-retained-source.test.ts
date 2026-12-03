import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { readRetainedSource } from '../../../server/maintenance/read-retained-source';
import { observationMarker, type ManifestRow } from '../../../server/maintenance/source-observation';
import { prepareSourceEvidence, savedSourceEvidence } from '../../../server/maintenance/source-review-evidence';
import { ExpiredSourceArchive, SourceScanArchive } from '../../../server/maintenance/source-scan-archive';
import { sha } from '../../../server/store/readback-evidence';
import { Store } from '../../../server/store/store';
import type { command } from '../../../server/workers/process';
import type { MaintenanceRun } from '../../../src/shared';

test('only the privately verified receipt, root mapping and exact saved bytes can supply the historical side', async () => {
    const root = mkdtempSync(join(tmpdir(), 'retained-root-'));
    try {
        const directory = join(root, 'retained-sources'); mkdirSync(directory);
        const source = 'https://html.spec.whatwg.org/', text = 'Hidden \uFFFD', html = `<p>${text}</p>`;
        const scope = { '': ['semantics.hidden-inert'] }, passage = { ids: scope[''], start: 0, end: text.length, sha256: sha(text) };
        const projection = { sha256: sha(text), representation: sha(html), passages: { '': passage }, links: [], linkAssociations: [] };
        const binding = { origin: { run: 12, attempt: 1, revision: 'a'.repeat(40) }, locators: scope, document: { ...projection, edition: null } };
        const receipt = JSON.stringify({ kind: 'retained-root-observation', source, binding });
        const selected = { ...binding, retainedCopy: sha(receipt) };
        const execute = vi.fn(async () => JSON.stringify({ document: projection, text }));
        const read = () => readRetainedSource(root, source, selected, scope, root, execute);
        const receiptPath = join(directory, selected.retainedCopy + '.json');
        const htmlPath = join(directory, projection.representation + '.html');
        writeFileSync(receiptPath, receipt);
        await expect(read()).rejects.toThrow();
        writeFileSync(htmlPath, html);
        expect(await read()).toEqual({ method: 'private-run-copy', passages: { '': text } });
        await expect(readRetainedSource(root, source, selected, { other: ['x'] }, root, execute)).rejects.toThrow();
        const mismatch = 'Historical receipt does not cover this source and observation';
        await expect(readRetainedSource(root, 'https://www.w3.org/TR/html/', selected, scope, root, execute)).rejects.toThrow(mismatch);
        await expect(readRetainedSource(root, source, { ...selected, origin: { ...selected.origin, run: 13 } },
            scope, root, execute)).rejects.toThrow(mismatch);
        await expect(readRetainedSource(root, source, { ...selected, document: { ...selected.document, edition: source } },
            scope, root, execute)).rejects.toThrow('Retained evidence requires the original complete text-only root scope');

        writeFileSync(receiptPath, receipt + '\n');
        await expect(read()).rejects.toThrow('Historical source receipt digest mismatch');
        writeFileSync(receiptPath, receipt);

        const invalidUtf8 = Buffer.from(html.replace('\uFFFD', '\xFF'), 'latin1');
        expect(invalidUtf8.toString('utf8')).toBe(html);
        writeFileSync(htmlPath, invalidUtf8);
        await expect(read()).rejects.toThrow('Historical source representation digest mismatch');
        expect(execute).toHaveBeenCalledTimes(1);
    } finally { rmSync(root, { recursive: true, force: true }); }
});

test.each([false, true])('each packet rechecks the retained side (scan archive expired=%s)', async expireArchive => {
    const root = mkdtempSync(join(tmpdir(), 'retained-comparison-'));
    const repository = 'JFusco/accessibility-standards';
    const store = new Store(':memory:', {
        id: 'accessibility-standards', name: 'Accessibility Standards', provider: 'github', repository, repo: root, target: 'main',
    }, root);
    try {
        const directory = join(root, 'retained-sources');
        mkdirSync(directory);
        const source = 'https://html.spec.whatwg.org/';
        const locators = { '': ['semantics.hidden-inert'] };
        const sample = (text: string) => {
            const html = `<p>${text}</p>`;
            return { html, text, document: {
                sha256: sha(text), representation: sha(html), links: [], linkAssociations: [],
                passages: { '': { ids: locators[''], sha256: sha(text), start: 0, end: text.length } },
            } };
        };
        const before = sample('Before');
        const after = sample('After');
        const origin = { run: 17, attempt: 2, revision: 'a'.repeat(40) };
        const scan = { ...origin, artifact: 44, sha256: 'b'.repeat(64) };
        const binding = { origin: { ...origin, run: 16 }, locators, document: { ...before.document, edition: null } };
        const receipt = JSON.stringify({ kind: 'retained-root-observation', source, binding });
        const retainedCopy = sha(receipt);
        const receiptPath = join(directory, retainedCopy + '.json');
        const htmlPath = join(directory, before.document.representation + '.html');
        writeFileSync(receiptPath, receipt);
        writeFileSync(htmlPath, before.html);

        const row: ManifestRow = {
            observation: { url: source, status: 'changed', locators, baseline: before.document.sha256, sha256: after.document.sha256 },
            reviewed: { ...binding, retainedCopy }, observed: { ...after.document, edition: null }, expectedLinks: null,
        };
        const issue = { number: 7, node_id: 'issue-7', state: 'open', user: { login: 'github-actions[bot]', id: 41898282 },
            body: [
                `changed observation for ${source}.`, `Reviewed digest: ${before.document.sha256}`, `Observed digest: ${after.document.sha256}`,
                'Retrieval error: none', 'Missing anchors: none recorded', `- ${source} — ${locators[''].join(', ')}`,
                `[Scan evidence](https://github.com/${repository}/actions/runs/${scan.run}).`,
                `<!-- source-evidence:${JSON.stringify(scan)} -->`, observationMarker(row.observation),
            ].join('\n'),
        };
        let expired = false;
        const latest = { ...origin, run: 18 };
        const timestamp = new Date().toISOString();
        vi.spyOn(SourceScanArchive.prototype, 'latest').mockResolvedValue({ databaseId: latest.run, attempt: latest.attempt,
            headSha: latest.revision, event: 'schedule', status: 'completed', conclusion: 'success', createdAt: timestamp, updatedAt: timestamp });
        vi.spyOn(SourceScanArchive.prototype, 'lookup').mockResolvedValue({ ...scan, ...latest, artifact: 45 });
        vi.spyOn(SourceScanArchive.prototype, 'read').mockImplementation(async ({ run }) => {
            if (run === scan.run && expired) throw new ExpiredSourceArchive();
            return { version: 1, origin: run === latest.run ? latest : origin, mode: 'full', documents: [row] };
        });
        vi.spyOn(SourceScanArchive.prototype, 'intervening').mockResolvedValue([]);
        const execute = vi.fn<typeof command>(async (name, args, options) => {
            if (name === 'gh' && args[1]?.includes('/issues?')) return JSON.stringify([[issue]]);
            if (name === 'curl' && args.at(-1) === source) {
                writeFileSync(options!.stdoutPath!, after.html);
                return '';
            }
            if (name === 'python3') {
                const html = readFileSync(JSON.parse(options!.input!).path, 'utf8');
                const { document, text } = html === before.html ? before : after;
                return JSON.stringify({ document, text });
            }
            throw Error(`Unexpected command: ${name}`);
        });
        const runs: MaintenanceRun[] = [];
        store.state.maintenance = { runs, lastDaily: '', lastWeekly: '', ledger: '' };
        const compare = async () => {
            const run: MaintenanceRun = { id: `compare-${runs.length}`, requestedAt: timestamp, startedAt: timestamp,
                endedAt: '', error: '', status: 'working', weekly: false, stage: 'source-scan', steps: [] };
            const path = join(root, 'runs', run.id);
            mkdirSync(path, { recursive: true });
            await prepareSourceEvidence(store, run, path, execute);
            runs.push(run);
            return savedSourceEvidence(store, run)!.issues[0].comparison;
        };
        expect((await compare()).scopes[0]).toMatchObject({ reviewed: before.text, observed: after.text, changed: true });
        expired = expireArchive;
        expect((await compare()).scopes[0]).toMatchObject({ reviewed: before.text, observed: after.text, changed: true });

        const expectReviewedGap = async () => {
            const comparison = await compare();
            expect(comparison.scopes[0]).toMatchObject({ reviewed: null, observed: after.text, changed: false });
            expect(comparison.gaps).toEqual([expect.objectContaining({ side: 'reviewed', fragment: '',
                reason: 'The bound private historical source or receipt could not be verified' })]);
        };
        rmSync(receiptPath);
        await expectReviewedGap();
        writeFileSync(receiptPath, receipt + '\n');
        await expectReviewedGap();
        writeFileSync(receiptPath, receipt);
        rmSync(htmlPath);
        await expectReviewedGap();
    } finally {
        vi.restoreAllMocks();
        store.close();
        rmSync(root, { recursive: true, force: true });
    }
});
