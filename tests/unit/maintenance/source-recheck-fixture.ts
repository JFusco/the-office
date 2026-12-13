import { mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { onTestFinished, vi } from 'vitest';
import type { MaintenanceRun } from '../../../src/shared';
import { observationMarker } from '../../../server/maintenance/source-observation';
import { projectOutbox } from '../../../server/conversations/outbox';
import { coordination } from '../../../server/scheduling/coordination';
import { sha } from '../../../server/store/readback-evidence';
import { Store } from '../../../server/store/store';
import type { command } from '../../../server/workers/process';

/** One successful workflow with one open scanner issue. No subprocess or real provider. */
export function sourceRecheckFixture() {
    const repo = realpathSync(mkdtempSync(join(tmpdir(), 'source-recheck-')));
    const repository = 'JFusco/accessibility-standards';
    const store = new Store(':memory:', {
        provider: 'github', repo, repository, id: 'accessibility-standards', name: 'Accessibility Standards', target: 'main',
    }, repo);
    onTestFinished(() => { store.close(); rmSync(repo, { recursive: true, force: true }); });
    const clock = new Date(Date.now() - 5000).toISOString();
    const runs = [1, 2, 3].map((n): MaintenanceRun => {
        const at = new Date(Date.now() - (4 - n) * 86400000).toISOString();
        return { id: 'scan-' + n, stage: 'source-scan-failed', status: 'blocked', weekly: false,
            checkpointId: 'point-' + n, requestedAt: at, startedAt: at, endedAt: at, steps: [],
            error: n === 2 ? 'Read timeout' : 'Size limit', supersedes: n === 1 ? [] : ['scan-' + (n - 1)] };
    });
    const checkpoints = runs.map(run => ({ id: run.checkpointId!, date: run.requestedAt.slice(0, 10), dueAt: run.requestedAt,
        requestedAt: run.requestedAt, startedAt: run.startedAt, endedAt: run.endedAt, runId: run.id,
        detail: run.error, status: 'blocked' as const }));
    store.state.coordination = { ...coordination(), enabled: true, checkpoints };
    store.state.maintenance = { runs, lastDaily: '', lastWeekly: '', ledger: 'Prior ledger' };
    store.state.outbox = projectOutbox(store.state);
    store.save();

    const source = 'https://www.w3.org/TR/WCAG22/', locators = { '': ['focus'] };
    const document = (text: string) => ({
        sha256: sha(text), representation: sha(text), links: [], linkAssociations: [],
        passages: { '': { ids: locators[''], start: 0, end: text.length, sha256: sha(text) } },
    });
    const latest = { run: 17, attempt: 2, revision: 'a'.repeat(40) };
    const zip = 'synthetic archive';
    const binding = { ...latest, artifact: 45, sha256: sha(zip) };
    const artifact = { id: binding.artifact, name: 'standards-evidence-2', expired: false,
        digest: 'sha256:' + binding.sha256, size_in_bytes: zip.length,
        workflow_run: { id: latest.run, head_sha: latest.revision, head_branch: 'main' } };
    const observation = { url: source, status: 'changed' as const, locators, baseline: sha('prior'), sha256: sha('next') };
    const issue = { number: 7, node_id: 'source-7', state: 'open', user: { login: 'github-actions[bot]', id: 41898282 },
        body: [`changed observation for ${source}.`, 'Reviewed digest: ' + observation.baseline, 'Observed digest: ' + observation.sha256,
            'Retrieval error: none', 'Missing anchors: none recorded', '- ' + source + ' — focus',
            `[Scan evidence](https://github.com/${repository}/actions/runs/17).`,
            `<!-- source-evidence:${JSON.stringify(binding)} -->`, observationMarker(observation)].join('\n') };
    const provider = { gap: false, missing: false, onLatest: () => {}, reads: 0 };
    const execute = vi.fn<typeof command>(async (name, args, options) => {
        if (!options?.readOnly) throw new Error('Forbidden dispatch');
        if (name === 'gh' && args[0] === 'run' && args[1] === 'list') {
            if (args.includes('1') && ++provider.reads === 2) provider.onLatest();
            return JSON.stringify([{ databaseId: latest.run, attempt: latest.attempt, headSha: latest.revision,
                event: 'schedule', status: 'completed', conclusion: 'success', createdAt: clock, updatedAt: clock }]);
        }
        if (name === 'gh' && args[0] === 'api') {
            const path = args[1];
            if (path.includes('/artifacts?name=')) return JSON.stringify({ total_count: 1, artifacts: [artifact] });
            if (path.endsWith('/attempts/2')) return JSON.stringify({ id: latest.run, path: '.github/workflows/standards-freshness.yml',
                status: 'completed', conclusion: 'success', event: 'schedule', run_attempt: latest.attempt, run_started_at: clock,
                head_sha: latest.revision, head_branch: 'main', head_repository: { full_name: repository } });
            if (path.endsWith('/artifacts/45')) return JSON.stringify(artifact);
            if (path.endsWith('/artifacts/45/zip')) { writeFileSync(options.stdoutPath!, zip); return ''; }
            if (path.includes('/issues?')) return JSON.stringify(provider.missing && path.includes('state=open') ? [[]] : [[issue]]);
        }
        if (name === 'unzip') return JSON.stringify({ version: 1, origin: latest, mode: 'full', documents: [{ observation,
            reviewed: provider.gap ? null : { origin: { ...latest, run: 16 }, locators,
                document: { ...document('prior'), edition: 'https://www.w3.org/TR/2025/REC-WCAG22-20250505/' } },
            observed: { ...document('next'), edition: null }, expectedLinks: null }] });
        if (name === 'curl') { writeFileSync(options.stdoutPath!, args.at(-1) === source ? 'next' : 'prior'); return ''; }
        if (name === 'python3') {
            const text = readFileSync(JSON.parse(options.input!).path, 'utf8');
            return JSON.stringify({ document: document(text), text });
        }
        throw Error('Unexpected command');
    });
    return { store, repo, latest, runs, checkpoints, execute, ids: runs.map(r => r.id), provider };
}
