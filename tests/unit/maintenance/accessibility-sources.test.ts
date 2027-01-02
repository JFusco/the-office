import { writeComparisonPacket } from '../../../server/maintenance/source-comparison-packet';
import { afterEach, expect, test, vi } from 'vitest';
import { z } from 'zod';
import { assertStrictOutputSchema } from '../../../server/workers/structured-output';
import { execFileSync } from 'node:child_process';
import { constants, createCipheriv, createHash, generateKeyPairSync, publicEncrypt, randomBytes, randomUUID } from 'node:crypto';
import { gzipSync } from 'node:zlib';
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { backup } from 'node:sqlite';
import { savePickup } from '../../../server/delivery/intake/pickup';
import { Store } from '../../../server/store/store';
import { projectById } from '../../../server/office/projects';
import { projectPolicy } from '../../../server/office/project-policy';
import * as projectHolds from '../../../server/office/project-holds';
import { GitHubMaintenance } from '../../../server/maintenance/maintenance';
import { coordination } from '../../../server/scheduling/coordination';
import { saveUnblockBrief, unblockBrief } from '../../../server/knowledge/unblock-brief';
import type { MaintenanceResult, WorkTime } from '../../../src/shared';
import { projectOutbox } from '../../../server/conversations/outbox';
import { CommandFailure, type command } from '../../../server/workers/process';
import { observationMarker, type ManifestRow, type ScanOrigin } from '../../../server/maintenance/source-observation';
import { sha } from '../../../server/store/readback-evidence';
import { reconcileSourceEffects, sourceHandoff, sourceReviewFindings } from '../../../server/maintenance/accessibility-sources';
import { savedState } from '../store/saved-state-fixture';
import { captureSourceReview, QualifiedSourceReviewAgents, sourceReviewOpenInputs, type SourceReviewCapture } from '../workers/source-review-fixture';

const project = {
    ...projectById('cms-field-vocabulary'), id: 'accessibility-standards', name: 'Accessibility Standards',
    repository: 'JFusco/accessibility-standards', target: 'main',
    githubProject: { owner: 'JFusco', number: 11, url: 'https://github.com/users/JFusco/projects/11' },
};
const source = 'https://www.w3.org/TR/WCAG22/';
const wcagSource = source;
const issueUrl = `https://github.com/${project.repository}/issues/7`;
const roots: { store: Store; path: string }[] = [];
afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    roots.splice(0).forEach(({ store, path }) => { store.close(); rmSync(path, { recursive: true, force: true }); });
});

function setup({ status = 'completed', retrieval = false, wrongAssignee = false, boardDrift = false, absentReviewed = false,
    equalPassage = false, legacy = false, rolling = false, captured = false, repeated = false, wireProducer = '', apg = false, extraReviewedLocator = false } = {}) {
    const path = realpathSync(mkdtempSync(join(tmpdir(), 'office-accessibility-')));
    const store = new Store(':memory:', { ...project, repo: path }, path);
    roots.push({ store, path });
    store.state.paused = false;
    const createdAt = new Date(Date.now() - 60_000).toISOString();
    const source = apg ? 'https://www.w3.org/WAI/ARIA/apg/patterns/' : wcagSource;
    const locators: Record<string, string[]> = { focus: ['pattern.dialog'] };
    if (apg) locators.second = ['pattern.tabs'];
    const evidenceText = { reviewed: 'Before focus', observed: equalPassage ? 'Before focus then new notes' : repeated ? 'After focus After focus' : 'After focus' };
    const capturedHTML = wireProducer
        ? '<p>😀 lead</p><h2 id="focus">Target</h2><p>Before</p><h3>Nested</h3><p>Kept</p><h2>Peer</h2><p>Tail</p>'
        : '<p id="focus">After focus</p>';
    if (apg) evidenceText.reviewed = evidenceText.observed = 'First link Second link';
    const origin = { run: 17, attempt: wireProducer ? 2 : 1, revision: 'b'.repeat(40) };
    const producerEvidence = wireProducer ? JSON.parse(execFileSync('python3', ['-B', '-c', `
import json, runpy, sys
from pathlib import Path
sys.path.insert(0, sys.argv[1])
observe = runpy.run_path(str(Path(sys.argv[1]) / 'source-scan.py'))['observe']
url, locators, html = json.load(sys.stdin)
observe.__globals__['fetch_html'] = lambda url: (html, url)
first = observe((url, locators), True, True)
observe.__globals__['fetch_html'] = lambda url: (html.replace('Before', 'Later'), url)
later = observe((url, locators), True, True)
assert first[0]['sha256'] != later[0]['sha256']
print(json.dumps(first))
`, join(wireProducer, 'scripts')], { encoding: 'utf8', input: JSON.stringify([source, locators, capturedHTML]) })) : null;
    const version = (side: 'reviewed' | 'observed') => {
        const text = evidenceText[side];
        const passage = apg ? 'First link' : side === 'observed' ? equalPassage ? 'Before focus' : 'After focus' : text;
        const links = apg ? [source + (side === 'reviewed' ? 'before/' : 'after/'), source + 'second/'] : [];
        return { edition: rolling && side === 'observed' ? null
            : `https://www.w3.org/TR/2024/REC-${apg ? 'patterns' : 'WCAG22'}-${side === 'reviewed' ? '20240101' : '20241212'}/`,
            sha256: sha(text), representation: sha(captured && side === 'observed' ? capturedHTML : `synthetic ${side}`), links,
            linkAssociations: apg ? [[sha('First link'), links[0]], [sha('Second link'), links[1]]] : [],
            passages: { focus: { ids: locators.focus, start: 0, end: passage.length, sha256: sha(passage) },
                ...(apg ? { second: { ids: locators.second, start: 11, end: text.length, sha256: sha('Second link') } } : {}),
                ...(extraReviewedLocator && side === 'reviewed'
                    ? { extra: { ids: ['example.extra'], start: 0, end: text.length, sha256: sha(text) } } : {}) } };
    };
    const observedVersion: ReturnType<typeof version> = producerEvidence?.[1] ?? version('observed');
    const baseline = version('reviewed').sha256;
    const sha256 = observedVersion.sha256;
    const reviewed = { origin: { ...origin, run: 16 },
        locators: extraReviewedLocator ? { ...locators, extra: ['example.extra'] } : locators, document: version('reviewed') };
    let sealed: string | undefined;
    const row: ManifestRow['observation'] = { url: source, status: retrieval ? 'unavailable' : apg ? 'current' : 'changed', baseline, locators,
        ...(retrieval ? { error: 'HTTP 503' } : { sha256, missing_anchors: [] }),
        ...(apg ? { structural_change: sha('synthetic link destination changed') } : {}) };
    let wireZip: Buffer | undefined;
    if (wireProducer) {
        const { publicKey, privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
        const capture = join(path, 'standards-capture.private.json');
        const recipient = join(path, 'recipient.pem');
        writeFileSync(join(path, 'accessibility-source-evidence.pem'), privateKey.export({ type: 'pkcs8', format: 'pem' }), { mode: 0o600 });
        writeFileSync(recipient, publicKey.export({ type: 'spki', format: 'pem' }));
        writeFileSync(capture, JSON.stringify({ origin, documents: [producerEvidence[2]] }));
        execFileSync(process.execPath, [join(wireProducer, 'scripts/seal-source-capture.mjs'), capture, recipient, join(path, 'standards-capture.sealed')], {
            env: { ...process.env, GITHUB_RUN_ID: String(origin.run), GITHUB_RUN_ATTEMPT: String(origin.attempt), GITHUB_SHA: origin.revision },
        });
        writeFileSync(join(path, 'standards-evidence.json'), JSON.stringify({ version: 1, origin, mode: 'full', sealedCapture: true,
            documents: [{ observation: row, observed: observedVersion, reviewed: null, expectedLinks: null }] }));
        writeFileSync(join(path, 'standards-scan.json'), JSON.stringify({ mode: 'full', documents: [row] }));
        const zipFile = join(path, 'producer.zip');
        execFileSync('zip', ['-q', zipFile, 'standards-capture.sealed', 'standards-evidence.json', 'standards-scan.json'], { cwd: path });
        wireZip = readFileSync(zipFile);
    } else if (captured) {
        const { publicKey, privateKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });
        writeFileSync(join(path, 'accessibility-source-evidence.pem'), privateKey.export({ type: 'pkcs8', format: 'pem' }), { mode: 0o600 });
        const key = randomBytes(32);
        const nonce = randomBytes(12);
        const cipher = createCipheriv('aes-256-gcm', key, nonce);
        cipher.setAAD(Buffer.from(JSON.stringify([origin.run, origin.attempt, origin.revision])));
        const bytes = gzipSync(JSON.stringify({ origin, documents: [{ url: source, representation: sha(capturedHTML), html: capturedHTML }] }));
        const ciphertext = Buffer.concat([cipher.update(bytes), cipher.final()]);
        sealed = JSON.stringify({
            version: 1, key: publicEncrypt({ key: publicKey, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' }, key).toString('base64'),
            nonce: nonce.toString('base64'), tag: cipher.getAuthTag().toString('base64'), ciphertext: ciphertext.toString('base64'),
        });
    }
    const zip = wireZip ?? Buffer.from('synthetic evidence ZIP output');
    const binding = { ...origin, artifact: 44, sha256: createHash('sha256').update(zip).digest('hex') };
    const artifact = { id: 44, name: `standards-evidence-${origin.attempt}`, expired: false, digest: 'sha256:' + binding.sha256,
        workflow_run: { id: 17, head_sha: origin.revision, head_branch: 'main' }, size_in_bytes: zip.length };
    const marker = observationMarker(row);
    const issue = {
        number: 7, node_id: 'source-issue-7', state: 'open', html_url: issueUrl, title: 'Review official source',
        body: [
            `${row.status === 'current' ? 'changed' : row.status} observation for ${source}.`, `Reviewed digest: ${baseline}`,
            `Observed digest: ${retrieval ? 'unavailable' : sha256}`, `Retrieval error: ${'error' in row ? row.error : 'none'}`,
            'Missing anchors: none recorded',
            ...(row.structural_change ? [`Structural observation: ${row.structural_change}`] : []),
            ...Object.entries(locators).map(([fragment, ids]) => `- ${source}#${fragment} — ${ids.join(', ')}`),
            '[Scan evidence](https://github.com/JFusco/accessibility-standards/actions/runs/17).',
            ...legacy ? [] : [`<!-- source-evidence:${JSON.stringify(binding)} -->`], marker,
        ].join('\n'),
        user: { login: 'github-actions[bot]', id: 41898282 },
        labels: [], assignees: [] as { login: string }[],
    };
    const issues = [issue];
    const pulls: { number: number; body: string; base: { ref: string; repo: { full_name: string } } }[] = [];
    const closingIssuesReferences: { url: string }[] = [];
    const provider = {
        scanStatus: status, card: '', lane: '', writes: [] as string[], laneReadsSinceWrite: 0,
        accepted: !absentReviewed, tamperArchive: false, liveRun: 17, scanMode: 'full', liveTextChanged: false, publisherReads: 0,
        targetRevision: origin.revision, removedRegistration: false, expired: new Set<number>(),
        afterAssignment: () => {}, beforeDownload: (): void | Promise<void> => {}, beforePullList: () => {}, beforeBoardRead: () => {},
    };
    const time = (order: number) => new Date(Date.parse(createdAt) + order * 1000).toISOString();
    const baseRow = { observation: row, observed: retrieval ? null : observedVersion, reviewed: provider.accepted ? reviewed : null,
        expectedLinks: apg ? observedVersion.links : null } as ManifestRow;
    type ScanFixture = { id: number; scan: ScanOrigin; mode: 'index' | 'full'; rows: ManifestRow[]; order: number; started: number };
    const history = new Map<number, ScanFixture>();
    const addScan = (run: number, mode: 'index' | 'full', rows: ManifestRow[], order: number, {
        attempt = 1, started = order, revision = origin.revision,
    } = {}) => {
        const id = run * 10 + attempt;
        const scan = { run, attempt, revision };
        const entry = { id, scan, mode, rows, order, started };
        history.set(id, entry);
        return { ...scan, artifact: id, sha256: sha(JSON.stringify(entry)) };
    };
    const archiveFile = new Map<string, ScanFixture>();
    const downloads: string[] = [];
    const execute = vi.fn<typeof command>(async (name, args, options) => {
        if (name === 'curl') {
            if (args.at(-1) !== source && !args.at(-1)?.startsWith(`https://www.w3.org/TR/2024/REC-${apg ? 'patterns' : 'WCAG22'}-`))
                throw new Error('Unexpected publisher fetch');
            provider.publisherReads++;
            const observed = args.at(-1) === source && provider.liveTextChanged ? 'changed-live' : 'observed';
            writeFileSync(options!.stdoutPath!, args.at(-1)!.endsWith('20240101/') ? 'reviewed' : observed);
            return '';
        }
        if (name === 'python3') {
            const read = readFileSync(JSON.parse(options!.input!).path, 'utf8');
            if (read.startsWith('<')) return execFileSync(name, ['-I', '-S', '-B', resolve('server/maintenance/read-accessibility-document.py')], {
                input: options!.input!, encoding: 'utf8',
            });
            const side = read === 'reviewed' ? 'reviewed' : 'observed';
            const { edition: _edition, ...document } = version(side);
            if (read === 'changed-live') return JSON.stringify({ document, text: 'New live version' });
            return JSON.stringify({ document, text: evidenceText[side] });
        }
        if (name === 'unzip') {
            if (wireZip) {
                const output = execFileSync(name, args);
                if (options?.stdoutPath) { writeFileSync(options.stdoutPath, output); return ''; }
                return output.toString();
            }
            const historical = archiveFile.get(args[1]);
            if (historical) return JSON.stringify({ version: 1, origin: historical.scan, mode: historical.mode, documents: historical.rows });
            if (args.at(-1) === 'standards-scan.json') return JSON.stringify({ mode: provider.scanMode, documents: [row] });
            if (args.at(-1) === 'standards-capture.sealed') {
                writeFileSync(options!.stdoutPath!, sealed!);
                return '';
            }
            return JSON.stringify({ version: 1, origin, mode: 'full', ...(captured ? { sealedCapture: true } : {}), documents: [
                { ...baseRow, reviewed: provider.accepted ? reviewed : null },
            ] });
        }
        expect(name).toBe('gh');
        if (args[0] === 'run' && args[1] === 'list') {
            expect(args.slice(2, 9)).toEqual(['--repo', project.repository, '--workflow', 'standards-freshness.yml', '--branch', 'main', '--limit']);
            const entries = [{ status: provider.scanStatus, conclusion: 'success', event: 'schedule', databaseId: 17,
                attempt: origin.attempt, headSha: origin.revision, createdAt, updatedAt: createdAt }];
            for (const { scan, order, started } of history.values()) {
                const sameRun = entries.findIndex(item => item.databaseId === scan.run);
                if (sameRun >= 0 && entries[sameRun].attempt >= scan.attempt) continue;
                if (sameRun >= 0) entries.splice(sameRun, 1);
                entries.push({ status: 'completed', conclusion: 'success', event: 'schedule', databaseId: scan.run,
                    attempt: scan.attempt, headSha: scan.revision, createdAt: time(order), updatedAt: time(started) });
            }
            entries.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
            return JSON.stringify(args.includes('1') ? entries.filter(item => item.databaseId === provider.liveRun) : entries);
        }
        if (args[0] === 'run' && args[1] === 'download') {
            downloads.push(args[2]);
            expect(args).toEqual(['run', 'download', String(provider.liveRun), '--repo', project.repository, '--name', 'standards-observations', '--dir', expect.any(String)]);
            await provider.beforeDownload();
            const entry = [...history.values()].find(item => item.scan.run === provider.liveRun);
            const report = entry ? { mode: entry.mode, documents: entry.rows.map(item => item.observation) }
                : { mode: provider.scanMode, documents: [row] };
            writeFileSync(join(args.at(-1)!, 'standards-scan.json'), JSON.stringify(report));
            return '';
        }
        const endpoint = args[1];
        const attemptEndpoint = /\/actions\/runs\/(\d+)\/attempts\/(\d+)$/.exec(endpoint);
        const lookupEndpoint = /\/actions\/runs\/(\d+)\/artifacts\?name=standards-evidence-(\d+)&/.exec(endpoint);
        const artifactEndpoint = /\/actions\/artifacts\/(\d+)(\/zip)?$/.exec(endpoint);
        if (attemptEndpoint) {
            const [, id, attempt] = attemptEndpoint.map(Number);
            const entry = [...history.values()].find(item => item.scan.run === id && item.scan.attempt === attempt);
            return JSON.stringify({ id, path: '.github/workflows/standards-freshness.yml', event: 'schedule', status: 'completed',
                conclusion: 'success', head_branch: 'main', head_sha: entry?.scan.revision ?? origin.revision, run_attempt: attempt,
                run_started_at: time(entry?.started ?? 0), head_repository: { full_name: project.repository } });
        }
        if (lookupEndpoint || artifactEndpoint) {
            const entry = lookupEndpoint
                ? [...history.values()].find(item => item.scan.run === Number(lookupEndpoint[1]) && item.scan.attempt === Number(lookupEndpoint[2]))
                : history.get(Number(artifactEndpoint![1]));
            const bytes = entry ? Buffer.from(JSON.stringify(entry)) : zip;
            const metadata = entry ? { id: entry.id, name: `standards-evidence-${entry.scan.attempt}`,
                digest: 'sha256:' + createHash('sha256').update(bytes).digest('hex'), size_in_bytes: bytes.length,
                workflow_run: { id: entry.scan.run, head_sha: entry.scan.revision, head_branch: 'main' } } : artifact;
            const current = { ...metadata, expired: provider.expired.has(metadata.id) };
            if (lookupEndpoint) return JSON.stringify({ total_count: legacy ? 0 : 1, artifacts: legacy ? [] : [current] });
            if (!artifactEndpoint![2]) return JSON.stringify(current);
            writeFileSync(options!.stdoutPath!, provider.tamperArchive ? Buffer.concat([bytes, Buffer.from(' extra')]) : bytes);
            if (entry) archiveFile.set(options!.stdoutPath!, entry);
            return '';
        }
        if (endpoint === `repos/${project.repository}/git/ref/heads/main`)
            return JSON.stringify({ object: { sha: provider.targetRevision } });
        if (endpoint.includes('/compare/')) return JSON.stringify({ status: 'ahead', files: provider.removedRegistration
            ? [{ filename: 'src/contracts/removed.ts' }] : [] });
        if (args[1].startsWith(`repos/${project.repository}/contents/sources/`)) {
            const value = args[1].includes('reviewed-evidence.json') ? provider.accepted ? { [source]: reviewed } : {} : { [source]: baseline };
            return JSON.stringify({ encoding: 'base64', content: Buffer.from(JSON.stringify(value)).toString('base64') });
        }
        if (args[1] === `repos/${project.repository}/issues?state=all&per_page=100`) {
            expect(args.slice(2)).toEqual(['--paginate', '--slurp']);
            return JSON.stringify(issues.map(listed => [listed]));
        }
        if (args[1] === `repos/${project.repository}/pulls?state=open&per_page=100`) {
            expect(args.slice(2)).toEqual(['--paginate', '--slurp']);
            provider.beforePullList();
            return JSON.stringify([pulls]);
        }
        if (args[0] === 'pr') {
            expect(args).toEqual(['pr', 'view', '12', '--repo', project.repository, '--json', 'closingIssuesReferences']);
            return JSON.stringify({ closingIssuesReferences });
        }
        if (args[1] === `repos/${project.repository}/issues/7` || args[1] === `repos/${project.repository}/issues/7/assignees`) {
            if (args[1].endsWith('/assignees')) {
                expect(args[3]).toBe('POST');
                provider.writes.push('assign');
                const { assignees } = JSON.parse(options!.input as string);
                if (!wrongAssignee) issue.assignees.push(...assignees.filter((login: string) => !issue.assignees.some(a => a.login === login)).map((login: string) => ({ login })));
                provider.afterAssignment();
            }
            return JSON.stringify(issue);
        }
        expect(args).toEqual(['api', 'graphql', '--input', '-']);
        const { query, variables } = JSON.parse(options!.input as string);
        let data;
        if (query.includes('projectV2(number:')) {
            provider.beforeBoardRead();
            expect(variables).toEqual({ owner: project.githubProject.owner, number: project.githubProject.number });
            data = { user: { projectV2: { id: 'board', fields: {
                nodes: [{ id: 'status', name: 'Status', options: [{ id: 'ready', name: 'Ready' }, { id: 'backlog', name: 'Backlog' }] }],
                pageInfo: { hasNextPage: false },
            } } } };
        } else if (query.includes('items(first:')) {
            expect(variables).toEqual({ project: 'board' });
            data = { node: { items: {
                nodes: provider.card ? [{ id: provider.card, content: { __typename: 'Issue', number: 7, repository: { nameWithOwner: project.repository } } }] : [],
                pageInfo: { hasNextPage: false },
            } } };
        } else if (query.includes('fieldValues(first:')) {
            expect(variables).toEqual({ item: provider.card });
            if (provider.lane === 'ready' && boardDrift && ++provider.laneReadsSinceWrite > 1) provider.lane = 'backlog';
            data = { node: { id: provider.card, fieldValues: {
                nodes: [{ optionId: provider.lane, field: { id: 'status' } }], pageInfo: { hasNextPage: false },
            } } };
        } else if (query.includes('addProjectV2ItemById')) {
            expect(variables).toEqual({ project: 'board', content: issue.node_id });
            provider.writes.push('add-card');
            provider.card = 'card-7';
            provider.lane = 'backlog';
            data = { addProjectV2ItemById: { item: { id: provider.card } } };
        } else if (query.includes('updateProjectV2ItemFieldValue')) {
            expect(variables).toEqual({ project: 'board', item: provider.card, field: 'status', option: 'ready' });
            provider.writes.push('move-card');
            provider.lane = variables.option;
            data = { updateProjectV2ItemFieldValue: { projectV2Item: { id: provider.card } } };
        } else {
            throw new Error('Unexpected board query');
        }
        return JSON.stringify({ data });
    });
    const assessment = {
        outcome: 'passed', checks: [], receipts: [], candidates: [], ledger: 'Matched the existing scanner issue.',
        approach: null, summary: '', blocker: '',
        findings: [{ issue: 7, source, marker, disposition: retrieval ? 'retain-baseline' : absentReviewed || legacy ? 'leave-unchanged' : equalPassage ? 'baseline-update' : 'contract-change',
            evidenceId: '' as string | undefined, affected: locators,
            noImpact: equalPassage ? { reviewedDigest: baseline, observedDigest: sha256,
                rationale: 'The focus passage is identical. The new text is an unrelated note.' } : undefined,
            evidence: retrieval ? 'HTTP 503. Retain the reviewed baseline.' : equalPassage ? 'Only the appendix changed.' : 'WCAG 2.2 focus changes pattern.dialog.' }],
    };
    const runAgent = vi.fn(async (_role: string, prompt: string, schema: z.ZodType) => {
        assertStrictOutputSchema(z.toJSONSchema(schema, { target: 'draft-7' }));
        const input = JSON.parse(prompt.split('\n').at(-1)!);
        const result = structuredClone(assessment);
        for (const finding of result.findings) {
            if (finding.evidenceId === '')
                finding.evidenceId = input.observations.find((item: { issue: number }) => item.issue === finding.issue)?.id ?? 'f'.repeat(64);
        }
        return schema.parse({ ...result, findings: result.findings.map(finding => ({ ...finding,
            affected: Object.entries(finding.affected).map(([fragment, ids]) => ({ fragment, ids })),
            noImpact: finding.noImpact ?? null,
        })) });
    });
    const maintenance = new GitHubMaintenance(store, { active: new Set(), run: runAgent } as any, execute);
    return { store, execute, runAgent, maintenance, issue, issues, pulls, closingIssuesReferences, provider, downloads, assessment, baseline,
        baseRow, addScan, binding };
}

test('the reported registration resolves to a daily hands-off 4 p.m. checkpoint and harness merge', () => {
    const inputs = new Map([[project.id, { merge: 'harness' as const, handsOff: true, checkpoint: { hour: 16, weekends: true } }]]);
    expect(projectPolicy(project, inputs)).toMatchObject({
        handsOff: true, merge: 'harness', checkpoint: { hour: 16, weekends: true },
    });
});

test.each(['clear', 'duplicate', 'hold', 'APG index', 'full observation wait'] as const)('the selected reader preserves its saved assessment at handoff (%s)', async scenario => {
    const apg = scenario === 'APG index';
    const waiting = scenario === 'full observation wait';
    const f = setup({ apg, equalPassage: waiting });
    if (apg || waiting) f.assessment.findings[0].disposition = 'leave-unchanged';
    if (waiting) {
        bindIndex(f);
        f.assessment.findings[0].affected = {};
        f.assessment.findings[0].noImpact = undefined;
    }
    const run = f.maintenance.request(true);
    const captured: SourceReviewCapture[] = [], findings: unknown[] = [];
    const repo = join(f.store.dataRoot, 'fixture-repo');
    mkdirSync(repo);
    f.store.project.repo = repo;
    class Reader extends QualifiedSourceReviewAgents {
        override async run<T>(role: Parameters<QualifiedSourceReviewAgents['run']>[0], task: string, schema: z.ZodType<T>,
            opts: Parameters<QualifiedSourceReviewAgents['run']>[3] = {}) {
            const projection = JSON.parse(task.split('\n').at(-1)!) as {
                observations: Pick<Parameters<typeof sourceReviewOpenInputs>[4][number], 'id' | 'issue' | 'marker' | 'locators'>[];
            };
            if (waiting) {
                expect(projection.observations[0]).not.toHaveProperty('wait');
                expect(readPacket(f.store, run.id).issues[0].wait).toBe('full-observation');
            }
            const observations = projection.observations.map(item => ({
                ...item, destinations: f.baseRow.observed?.links ?? [], expectedManifestEntries: f.baseRow.expectedLinks ?? [],
            }));
            this.qualification = sourceReviewOpenInputs(f.store, run.id, repo, opts.artifactsRoot!, observations).decision;
            const result = await f.runAgent(role, task, schema) as { findings: unknown[] };
            findings.push(...result.findings);
            return super.run(role, task, schema, opts);
        }
    }
    f.maintenance.agents = new Reader(f.store, captureSourceReview(captured, findings));
    await f.maintenance.pump(run.id);
    expect(run.error).toBe('');
    expect(run.status).toBe('queued');
    expect(run.steps.map(step => step.stage)).toEqual(['source-review']);
    const [savedReview] = savedState(f.store).maintenance!.runs[0].steps;
    expect(savedReview.result).toMatchObject({ findings: [{ issue: 7, disposition: f.assessment.findings[0].disposition }] });
    expect(captured).toHaveLength(1);
    expect(captured[0].args).toContain('default_permissions="office_source_review"');
    expect(captured[0].input).toContain('Use the supplied issue owners and active candidates');
    expect(f.provider.writes).toEqual([]);
    const originalIssue = structuredClone(f.issue);
    if (scenario === 'duplicate') {
        f.issues.push({ ...f.issue, number: 8, node_id: 'source-issue-8', html_url: issueUrl.replace(/7$/, '8') });
    }
    if (scenario === 'hold') {
        const holdsFor = projectHolds.holdsFor;
        vi.spyOn(projectHolds, 'holdsFor').mockImplementation((project, inputs) =>
            ({ ...holdsFor(project, inputs), 'GH-7': 'synthetic source review hold' }));
    }
    await f.maintenance.pump(run.id);
    expect(run.steps.map(step => step.stage)).toEqual(['source-review', 'source-handoff']);
    expect(run.steps[0]).toEqual(savedReview);
    expect(captured).toHaveLength(1);
    expect(f.runAgent).toHaveBeenCalledTimes(1);
    const handoff = run.steps[1].result;
    if (scenario === 'duplicate') {
        expect(run.status).toBe('blocked');
        expect(handoff.blocker).toContain('GH-8 has an ambiguous open scanner issue marker');
    } else {
        expect(run.status).toBe('completed');
        if (scenario === 'hold') expect(handoff.ledger).toContain(`${issueUrl} left in place (GH-7 is held: synthetic source review hold)`);
        if (waiting) expect(handoff.ledger).toContain('awaiting a verified full observation matching scan 18/1');
    }
    expect(f.provider.writes).toEqual(scenario === 'clear' ? ['assign', 'add-card', 'move-card'] : []);
    if (scenario !== 'clear') {
        expect(f.issue).toEqual(originalIssue);
        expect(handoff.receipts).toEqual([]);
        expect(f.store.db.prepare('SELECT id FROM effects').all()).toEqual([]);
    }
});

test('triage receives only the exact actionable scanner release after Backlog read-back', async () => {
    const { maintenance, store, issue, provider } = setup();
    (store.state.coordination ??= coordination()).triage = { enabled: true, generation: 1, assignee: 'SelectedHuman' };
    const run = maintenance.request(true);
    await maintenance.pump(run.id);
    expect(run.sourceTriageReleases).toBeUndefined();
    await maintenance.pump(run.id);
    expect(run.status).toBe('completed');
    expect(provider).toMatchObject({ card: 'card-7', lane: 'backlog', writes: ['add-card'] });
    expect(issue.assignees).toEqual([]);
    expect(run.sourceTriageReleases?.['GH-7']).toMatchObject({ card: 'card-7', node: issue.node_id });
    expect(savedState(store).maintenance?.runs[0].sourceTriageReleases).toEqual(run.sourceTriageReleases);
});

function readTimeout() {
    const failure = new CommandFailure('gh read timed out', 'transient-read', true);
    failure.timedOut = true;
    return failure;
}

test.each(['issues?state=all&per_page=100', 'issues/7'])('a single timeout on %s retries only that GET and keeps the saved review', async path => {
    const { maintenance, execute, provider, runAgent } = setup();
    const run = maintenance.request(true);
    await maintenance.pump(run.id);
    const saved = structuredClone(run.steps[0]);
    const get = execute.getMockImplementation()!;
    const endpoint = `repos/${project.repository}/${path}`;
    let failed = false;
    execute.mockClear().mockImplementation(async (name, args, options) => {
        if (!failed && args[1] === endpoint) {
            failed = true;
            expect(options?.readOnly).toBe(true);
            throw readTimeout();
        }
        return get(name, args, options);
    });
    await maintenance.pump(run.id);
    expect(run.status).toBe('completed');
    expect(run.steps[0]).toEqual(saved);
    expect(runAgent).toHaveBeenCalledTimes(1);
    expect(run.steps[1].result.summary).toContain(`GET ${endpoint} (attempt 1): gh read timed out. Retrying this read once. Retry succeeded.`);
    const calls = execute.mock.calls;
    const index = calls.findIndex(([, args]) => args[1] === endpoint);
    expect(calls[index + 1]).toEqual(calls[index]);
    expect(provider.writes).toEqual(['assign', 'add-card', 'move-card']);
});

test.each(['inventory', 'exact issue', 'shared budget', 'pause', 'drain', 'cancelled', 'survivors', 'ordinary failure', 'malformed'] as const)(
    'handoff stops on %s without dispatching a write', async scenario => {
        const { maintenance, execute, provider, store } = setup();
        const run = maintenance.request(true);
        await maintenance.pump(run.id);
        const get = execute.getMockImplementation()!;
        let attempts = 0;
        const inventory = 'issues?state=all&per_page=100';
        const path = ['exact issue', 'shared budget'].includes(scenario) ? 'issues/7' : inventory;
        execute.mockImplementation(async (name, args, options) => {
            if (scenario === 'shared budget' && args[1]?.endsWith(inventory) && !attempts) {
                attempts++;
                throw readTimeout();
            }
            if (args[1] === `repos/${project.repository}/${path}`) {
                attempts++;
                if (scenario === 'pause') store.state.paused = true;
                if (scenario === 'drain') store.state.draining = true;
                if (scenario === 'ordinary failure') throw new Error('gh read timed out');
                if (scenario === 'malformed') return '{}';
                const error = readTimeout();
                if (scenario === 'cancelled') error.interrupted = true;
                if (scenario === 'survivors') error.code = 'surviving-subprocesses';
                throw error;
            }
            return get(name, args, options);
        });
        await maintenance.pump(run.id);
        expect(run.status).toBe(scenario === 'pause' ? 'interrupted' : 'blocked');
        expect(run.error).toContain(`GET repos/${project.repository}/${path} (attempt ${['inventory', 'exact issue'].includes(scenario) ? 2 : 1})`);
        expect(attempts).toBe(['inventory', 'exact issue', 'shared budget'].includes(scenario) ? 2 : 1);
        expect(provider.writes).toEqual([]);
        expect(run.steps[1].result.receipts).toEqual([]);
    });

test('an inventory retry with an unclassifiable scanner issue blocks the handoff', async () => {
    const { maintenance, execute, issue, provider, store } = setup();
    const run = maintenance.request();
    await maintenance.pump(run.id);
    const get = execute.getMockImplementation()!;
    const endpoint = `repos/${project.repository}/issues?state=all&per_page=100`;
    let attempts = 0;
    execute.mockImplementation(async (name, args, options) => {
        if (args[1] !== endpoint) return get(name, args, options);
        if (++attempts === 1) throw readTimeout();
        return JSON.stringify([[issue], [{ ...issue, number: 8, node_id: 'source-issue-8', state: undefined }]]);
    });
    await maintenance.pump(run.id);

    const saved = savedState(store).maintenance!.runs[0];
    const handoff = saved.steps[1].result;
    expect(saved.status).toBe('blocked');
    expect(saved.error).toBe(handoff.blocker);
    expect(handoff.blocker).toContain(`GET ${endpoint} (attempt 2): Error: Invalid GitHub issue inventory row`);
    expect(handoff.summary).toContain(`GET ${endpoint} (attempt 1): gh read timed out`);
    expect(handoff.summary).not.toContain('Retry succeeded');
    expect(attempts).toBe(2);
    expect(handoff.receipts).toEqual([]);
    expect(provider.writes).toEqual([]);
});

test('the checkpoint saves a read-only assessment and verifies the issue, assignee and Ready card through Effects', async () => {
    const { maintenance, store, runAgent, issue, provider, downloads } = setup();
    const run = maintenance.request(true);
    expect(run.weekly).toBe(false);
    await maintenance.pump(run.id);
    expect(run.error).toBe('');
    expect(run.status).toBe('queued');
    expect(run.steps.map(step => step.stage)).toEqual(['source-review']);
    expect(runAgent).toHaveBeenCalledWith('pm', expect.stringContaining('pattern.dialog'), expect.anything(), expect.objectContaining({ readOnly: true }));
    expect(JSON.stringify(runAgent.mock.calls)).not.toContain('CMS maintenance');
    expect(provider.writes).toEqual([]);

    await maintenance.pump(run.id);
    expect(run.error).toBe('');
    expect(run.status).toBe('completed');
    expect(issue.assignees).toEqual([{ login: 'JFusco' }]);
    expect(provider).toMatchObject({ card: 'card-7', lane: 'ready', writes: ['assign', 'add-card', 'move-card'] });
    const handoff = run.steps.at(-1)!;
    expect(handoff.stage).toBe('source-handoff');
    expect(handoff.result.ledger).toContain(`${issueUrl} verified in Ready and assigned to JFusco`);
    expect(handoff.result.receipts.map(r => r.action).sort()).toEqual(['github-issue-assign', 'github-project-add', 'github-project-status']);
    for (const receipt of handoff.result.receipts) {
        expect(receipt).toMatchObject({ verified: true, uncertain: false });
        expect(store.getEffect(receipt.id)).toMatchObject({ attemptId: run.id, status: 'verified' });
    }
    expect(downloads).toEqual(['17']);
    expect(runAgent).toHaveBeenCalledTimes(1);
    expect(maintenance.request(true).id).toBe(run.id);

    // Recover the boundary where Effects were saved but the handoff step was not.
    run.steps.pop();
    run.status = 'queued';
    await maintenance.pump(run.id);
    expect(run.status).toBe('completed');
    expect(run.steps.at(-1)?.result.receipts).toEqual(handoff.result.receipts);
    expect(provider.writes).toEqual(['assign', 'add-card', 'move-card']);
    expect(downloads).toEqual(['17']);
    expect(runAgent).toHaveBeenCalledTimes(1);
});

test.each([
    { login: 'outside-contributor', id: 41898282 },
    { login: 'github-actions[bot]', id: 42 },
])('a matching issue with the wrong scanner author ($login, $id) creates no Effects', async user => {
    const { maintenance, store, issue, provider } = setup();
    issue.user = user;
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    expect(run).toMatchObject({ status: 'blocked', error: expect.stringContaining('trusted scanner') });
    expect(provider.writes).toEqual([]);
    expect(store.db.prepare('SELECT id FROM effects').all()).toEqual([]);
    expect(store.state.maintenance?.lastDaily).toBe('');
});

test('a lookalike from another author does not count as a duplicate scanner issue', async () => {
    const { maintenance, issue, issues, provider } = setup();
    issues.push({ ...issue, number: 8, node_id: 'outside-issue-8', user: { login: 'contributor', id: 42 } });
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    expect(run.status).toBe('completed');
    expect(provider.writes).toEqual(['assign', 'add-card', 'move-card']);
});

test('the Effect guard checks scanner authorship on the fresh issue read', async () => {
    const { maintenance, issue, provider } = setup();
    provider.beforePullList = () => { issue.user = { login: 'contributor', id: 42 }; };
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    expect(run).toMatchObject({ status: 'blocked', error: expect.stringContaining('trusted scanner author') });
    expect(provider.writes).toEqual([]);
});

test.each(['open', 'closed', 'empty'])('an empty assessment checks the %s inventory', async state => {
    const { maintenance, store, issue, issues, provider, assessment } = setup();
    if (state === 'empty') issues.length = 0;
    else issue.state = state;
    assessment.findings = [];
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    expect(provider.writes).toEqual([]);
    if (state === 'open') {
        expect(run).toMatchObject({ status: 'blocked', error: expect.stringContaining('open scanner issue GH-7') });
        expect(store.state.maintenance?.lastDaily).toBe('');
    } else {
        expect(run.status).toBe('completed');
        expect(store.state.maintenance?.lastDaily).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
});

test('an omitted prior scanner issue with the same source blocks a partial assessment before writes', async () => {
    const { maintenance, store, issue, issues, provider, assessment } = setup();
    const priorMarker = `<!-- official-source:${'d'.repeat(64)} -->`;
    issues.push({ ...issue, number: 8, node_id: 'source-issue-8', body: issue.body.replace(assessment.findings[0].marker, priorMarker) });
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    expect(run).toMatchObject({ status: 'blocked', error: expect.stringContaining('open scanner issue GH-8') });
    expect(store.state.maintenance?.lastDaily).toBe('');
    expect(provider.writes).toEqual([]);
});

test.each([
    { enabled: false, status: 'Ready' },
    { enabled: true, status: 'Backlog' },
])('changing pickup during PR discovery ($enabled, $status) stops stale writes', async pickup => {
    const { maintenance, store, provider } = setup();
    store.state.coordination = coordination();
    savePickup(store, { enabled: true, status: 'Ready' });
    provider.beforePullList = () => savePickup(store, pickup);
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    expect(run).toMatchObject({ status: 'blocked', error: expect.stringContaining('pickup setting changed') });
    expect(provider.writes).toEqual([]);
    expect(store.state.maintenance?.lastDaily).toBe('');
});

test('losing the verified assignment before adding the card blocks board writes', async () => {
    const { maintenance, store, issue, provider } = setup();
    provider.beforeBoardRead = () => {
        if (provider.writes.includes('assign')) issue.assignees = [];
    };
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    expect(run).toMatchObject({ status: 'blocked', error: expect.stringContaining('changed owners') });
    expect(provider.writes).toEqual(['assign']);
    expect(run.steps.at(-1)?.result.receipts).toEqual([expect.objectContaining({ action: 'github-issue-assign', verified: true })]);
    expect(store.state.maintenance?.lastDaily).toBe('');
});

test.each([
    { ref: 'main', link: '', ownsIssue: false },
    { ref: 'main', link: 'https://github.com/another/repo/issues/7', ownsIssue: false },
    { ref: 'main', link: issueUrl, ownsIssue: true },
    { ref: 'stack-parent', link: '', ownsIssue: true },
])('pull request ownership follows closing references and the stacked exception ($ref, $link)', async ({ ref, link, ownsIssue }) => {
    const { maintenance, store, pulls, closingIssuesReferences, provider } = setup();
    pulls.push({ number: 12, body: ref === project.target ? '> Closes #7' : 'Closes #7', base: { ref, repo: { full_name: project.repository } } });
    if (link) closingIssuesReferences.push({ url: link });
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    expect(run.status).toBe('completed');
    expect(store.state.maintenance?.ledger).toContain(ownsIssue ? 'left to pull request #12' : 'verified in Ready');
    expect(provider.writes).toEqual(ownsIssue ? [] : ['assign', 'add-card', 'move-card']);
});

test.each([true, false])('a prepared accessibility assignment verifies the original owner contract (additive %s)', async additive => {
    const { store, maintenance, provider, issue, assessment } = setup();
    const run = maintenance.request();
    await maintenance.pump(run.id);
    const id = `accessibility-assignment:${run.id}:7`;
    store.putEffect({ id, work: { projectId: store.project.id, kind: 'maintenance', id: run.id }, attemptId: run.id,
        operation: 'github-issue-assign', target: issueUrl, authorization: 'office-harness', payload: { assignees: ['JFusco'] },
        expectedState: { nodeId: issue.node_id, marker: assessment.findings[0].marker, ...(additive ? { additive: true } : {}) },
        status: 'prepared', createdAt: new Date().toISOString(), dispatchedAt: '', verifiedAt: '', error: '', receipt: null, elapsedMs: null });
    provider.afterAssignment = () => { issue.assignees.push({ login: 'bob' }); };
    await maintenance.pump(run.id);
    expect(provider.writes.filter(action => action === 'assign')).toHaveLength(1);
    expect(store.getEffect(id)?.status).toBe(additive ? 'verified' : 'uncertain');
    expect(run.status).toBe(additive ? 'completed' : 'blocked');
});

test('a mismatched assignment readback blocks completion and keeps the write uncertain', async () => {
    const { maintenance, store, provider, issue, execute } = setup({ wrongAssignee: true });
    const run = maintenance.request();
    await maintenance.pump(run.id);
    const [review] = savedState(store).maintenance!.runs[0].steps;
    await maintenance.pump(run.id);
    expect(run.status).toBe('blocked');
    expect(run.error).toContain('Independent read-back did not verify');
    expect(provider.writes).toEqual(['assign']);
    const [assignment] = run.steps.at(-1)!.result.receipts;
    expect(assignment).toMatchObject({ action: 'github-issue-assign', verified: false, uncertain: true });
    expect(store.state.maintenance?.lastDaily).toBe('');

    // The provider catches up after the failed read. Recover from the saved
    // assessment and Effect at the interrupted handoff boundary.
    issue.assignees = [{ login: 'JFusco' }, { login: 'bob' }];
    const get = execute.getMockImplementation()!;
    const endpoint = `repos/${project.repository}/issues/7`;
    execute.mockClear().mockImplementation(async (name, args, options) => {
        if (args[1] === endpoint) {
            expect(options?.readOnly).toBe(true);
            throw readTimeout();
        }
        return get(name, args, options);
    });
    run.steps.pop();
    run.status = 'queued';
    await maintenance.pump(run.id);
    const saved = savedState(store).maintenance!.runs[0];
    const blocker = saved.steps.at(-1)!.result.blocker;
    expect(saved.status).toBe('blocked');
    expect(saved.error).toBe(blocker);
    expect(blocker).toContain(`GET ${endpoint}: gh read timed out`);
    expect(saved.steps[0]).toEqual(review);
    expect(store.getEffect(assignment.id)?.status).toBe('uncertain');
    expect(execute.mock.calls.filter(([, args]) => args[1] === endpoint)).toHaveLength(1);
    expect(provider.writes).toEqual(['assign']);

    execute.mockImplementation(get);
    run.steps.pop();
    run.status = 'queued';
    await maintenance.pump(run.id);
    expect(run.status).toBe('completed');
    expect(store.getEffect(assignment.id)?.status).toBe('verified');
    expect(provider.writes).toEqual(['assign', 'add-card', 'move-card']);
});

test('a card moved away after the Ready write blocks the final handoff check', async () => {
    const { maintenance, provider } = setup({ boardDrift: true });
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    expect(provider.lane).toBe('backlog');
    expect(run.status).toBe('blocked');
    expect(run.error).toContain('did not read back as assigned to JFusco in Ready');
});

test('a recorded retrieval failure retains its baseline with zero writes', async () => {
    const { maintenance, store, issue, provider, downloads } = setup({ retrieval: true });
    const originalIssue = structuredClone(issue);
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    expect(run.status).toBe('completed');
    expect(issue).toEqual(originalIssue);
    expect(provider.writes).toEqual([]);
    expect(downloads).toEqual(['17']);
    expect(run.steps.at(-1)?.result.receipts).toEqual([]);
    expect(store.state.maintenance?.ledger).toContain('retain-baseline · HTTP 503');
});

test('a changed observation cannot be classified as a retrieval failure', async () => {
    const { maintenance, store, provider, assessment } = setup();
    assessment.findings[0].disposition = 'retain-baseline';
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    expect(run).toMatchObject({ status: 'blocked', error: expect.stringContaining('classification mismatch') });
    expect(provider.writes).toEqual([]);
    expect(store.state.maintenance?.lastDaily).toBe('');
});

test('startup recovery can settle an interrupted scan captured during download', async () => {
    const { maintenance, store, runAgent, provider, execute } = setup();
    const path = join(store.dataRoot, 'interrupted-scan.sqlite');
    provider.beforeDownload = async () => {
        await backup(store.db, path);
        throw new Error('Stopped during download');
    };
    const run = maintenance.request();
    const claim = store.claimWork({ projectId: project.id, kind: 'maintenance', id: run.id }, 'scheduler', run.stage)!;
    await maintenance.pump(run.id);

    const recovered = new Store(path, store.project, store.dataRoot);
    try {
        expect(recovered.state.maintenance?.runs[0]).toMatchObject({ status: 'working', stage: 'source-scan', steps: [] });
        expect(recovered.activeClaims().map(active => active.id)).toEqual([claim.id]);
        recovered.recover();
        const interrupted = recovered.state.maintenance!.runs[0];
        expect(interrupted.status).toBe('interrupted');
        expect(recovered.activeClaims()).toEqual([]);
        const error = interrupted.error;
        expect(error).toContain('Interrupted assignment');
        const restarted = new GitHubMaintenance(recovered, maintenance.agents, execute);
        await restarted.reconcile(run.id);
        expect(interrupted).toMatchObject({ status: 'reconciled', error, steps: [] });
        expect(recovered.state.maintenance?.lastDaily).toBe('');
        expect(restarted.request().id).not.toBe(run.id);
        expect(runAgent).not.toHaveBeenCalled();
        expect(provider.writes).toEqual([]);
    } finally {
        recovered.close();
    }
});

test('an unfinished scan is reconciled as unfinished before a deliberate new request', async () => {
    const { maintenance, runAgent, provider, downloads } = setup({ status: 'in_progress' });
    const run = maintenance.request();
    await maintenance.pump(run.id);
    expect(run.status).toBe('blocked');
    expect(run.error).toContain('successful current Accessibility Standards scan');
    expect(downloads).toEqual([]);
    expect(runAgent).not.toHaveBeenCalled();
    const error = run.error;
    expect(() => maintenance.request()).toThrow('Prior project maintenance');
    await maintenance.reconcile(run.id);
    expect(run).toMatchObject({ status: 'reconciled', error, steps: [] });
    expect(runAgent).not.toHaveBeenCalled();
    expect(provider.writes).toEqual([]);

    provider.scanStatus = 'completed';
    const next = maintenance.request();
    expect(next.id).not.toBe(run.id);
    await maintenance.pump(next.id);
    await maintenance.pump(next.id);
    expect(next.status).toBe('completed');
    expect(run.error).toBe(error);
    expect(downloads).toEqual(['17']);
});

test('a worker failure before a step was saved still requires original worker readback', async () => {
    const { maintenance, store, runAgent } = setup();
    runAgent.mockImplementationOnce(async () => {
        expect(savedState(store).maintenance?.runs[0]).toMatchObject({ status: 'working', stage: 'source-review', steps: [] });
        throw new Error('worker failed after dispatch');
    });
    const run = maintenance.request();
    await maintenance.pump(run.id);
    expect(run).toMatchObject({ status: 'blocked', stage: 'source-review', steps: [], error: 'Error: worker failed after dispatch' });
    await expect(maintenance.reconcile(run.id)).rejects.toThrow('Terminated original maintenance and scheduler-owned reader required');
    expect(() => maintenance.request()).toThrow('Prior project maintenance');
    expect(runAgent).toHaveBeenCalledTimes(1);
});

test('a verified document difference outside the exact passage can route a no-impact baseline review', async () => {
    const { maintenance, provider, store } = setup({ equalPassage: true });
    const run = maintenance.request();
    await maintenance.pump(run.id);
    const packet = JSON.parse(readFileSync(join(store.dataRoot, 'runs', run.id, 'source-comparisons.json'), 'utf8'));
    expect(packet.issues[0].comparison.scopes).toEqual([
        { fragment: 'focus', ids: ['pattern.dialog'], reviewed: 'Before focus', observed: 'Before focus', changed: false },
    ]);
    await maintenance.pump(run.id);
    expect(run.status).toBe('completed');
    expect(provider.writes).toEqual(['assign', 'add-card', 'move-card']);
    expect(run.steps.at(-1)?.result.ledger).toContain('baseline-update');
});

test('an unchanged scoped passage cannot route a contract change', async () => {
    const { maintenance, provider, assessment } = setup({ equalPassage: true });
    assessment.findings[0].disposition = 'contract-change';
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    expect(run.error).toContain('no eligible verified source comparison');
    expect(provider.writes).toEqual([]);
});

test('repeat observations keep their original Office records and preserve the surviving observed passage', async () => {
    const { maintenance, provider, store, issue, runAgent, baseline } = setup({ absentReviewed: true });
    const body = issue.body;
    const first = maintenance.request();
    await maintenance.pump(first.id);
    await maintenance.pump(first.id);
    const firstPath = join(store.dataRoot, 'runs', first.id, 'source-comparisons.json');
    const saved = readFileSync(firstPath, 'utf8');
    const firstPacket = JSON.parse(saved);
    expect(firstPacket.issues[0].comparison).toMatchObject({
        reviewed: null, scopes: [{ reviewed: null, observed: 'After focus', changed: false }],
        gaps: [{ side: 'reviewed', fragment: 'focus' }],
    });
    const second = maintenance.request();
    await maintenance.pump(second.id);
    const input = JSON.parse(runAgent.mock.calls.at(-1)![1].split('\n').at(-1)!);
    await maintenance.pump(second.id);
    expect(second.status).toBe('completed');
    expect(second.id).not.toBe(first.id);
    expect(second.sourceComparison?.sha256).not.toBe(first.sourceComparison?.sha256);
    expect(second.sourceComparison?.gaps).toEqual(first.sourceComparison?.gaps);
    expect(input.observations[0].gaps).toEqual([
        expect.objectContaining({ previousOfficeRun: first.id, key: first.sourceComparison?.gaps[0] }),
    ]);
    expect(readFileSync(firstPath, 'utf8')).toBe(saved);
    expect(issue.body).toBe(body);
    expect(issue.body).toContain(baseline);
    expect(provider.writes).toEqual([]);
});

test('a legacy digest-only issue retains its scan identity and authorizes no new source action', async () => {
    const { maintenance, provider, store } = setup({ legacy: true });
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    const packet = JSON.parse(readFileSync(join(store.dataRoot, 'runs', run.id, 'source-comparisons.json'), 'utf8'));
    expect(packet.issues[0]).toMatchObject({ scan: null, originalRun: 17, comparison: { reviewed: null, observed: null } });
    expect(run.status).toBe('completed');
    expect(provider.writes).toEqual([]);
});

test.each(['archive', 'private packet'])('tampered %s cannot authorize new Effects', async target => {
    const { maintenance, provider, store, runAgent } = setup();
    provider.tamperArchive = target === 'archive';
    const run = maintenance.request();
    await maintenance.pump(run.id);
    if (target === 'private packet') {
        const path = join(store.dataRoot, 'runs', run.id, 'source-comparisons.json');
        writeFileSync(path, readFileSync(path, 'utf8') + '\n');
        await maintenance.pump(run.id);
        expect(run.error).toContain('saved private accessibility comparison cannot be verified');
    } else {
        expect(run.error).toContain('ZIP digest did not match');
        expect(runAgent).not.toHaveBeenCalled();
        expect(readdirSync(join(store.dataRoot, 'runs', run.id))).toEqual([]);
    }
    expect(provider.writes).toEqual([]);
});

test('a superseded reviewed binding stops before assignment', async () => {
    const { maintenance, provider } = setup();
    const run = maintenance.request();
    await maintenance.pump(run.id);
    provider.accepted = false;
    await maintenance.pump(run.id);
    expect(run.error).toContain('accepted source baseline or locator coverage changed');
    expect(provider.writes).toEqual([]);
});

test('an issue scope edit after verified assignment preserves the receipt and stops remaining writes', async () => {
    const { maintenance, provider, issue } = setup();
    provider.afterAssignment = () => { issue.body = issue.body.replace('pattern.dialog', 'pattern.other'); };
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    expect(run.error).toContain('source issue evidence changed before handoff');
    expect(provider.writes).toEqual(['assign']);
    expect(run.steps.at(-1)?.result.receipts).toEqual([expect.objectContaining({ action: 'github-issue-assign', verified: true })]);
});

test.each([false, true])('status Effect readback accepts literal legacy and revised findings (revised=%s)', async revised => {
    const { maintenance, store, execute, provider, assessment } = setup();
    const run = maintenance.request();
    const oldAssessment = {
        outcome: 'passed' as const, summary: '', ledger: '', blocker: '', receipts: [], candidates: [],
        findings: [{ issue: 7, source, marker: assessment.findings[0].marker, disposition: 'contract-change',
            evidence: 'Historical review prose', ...(revised ? { evidenceId: 'd'.repeat(64), affected: { focus: ['pattern.dialog'] } } : {}) }],
    };
    run.steps.push({ role: 'pm', stage: 'source-review', at: run.requestedAt, result: oldAssessment });
    const id = 'saved-accessibility-card-status';
    store.putEffect({ id, work: { projectId: store.project.id, kind: 'delivery', id: run.id }, attemptId: run.id,
        operation: 'github-project-status', target: 'card-7', authorization: 'office-harness', payload: { lane: 'Ready' },
        expectedState: {}, status: 'uncertain', createdAt: run.requestedAt, dispatchedAt: run.requestedAt,
        verifiedAt: '', error: '', receipt: null, elapsedMs: null });
    provider.card = 'card-7';
    provider.lane = 'ready';
    await reconcileSourceEffects(store, run, execute);
    expect(store.getEffect(id)?.status).toBe('verified');
    await expect(sourceHandoff(store, run, oldAssessment, execute)).rejects.toThrow('no eligible verified source comparison');
    expect(provider.writes).toEqual([]);
});

test('an exact privately retained rolling observation survives a different live response', async () => {
    const { maintenance, provider, store } = setup({ absentReviewed: true, rolling: true });
    const first = maintenance.request();
    await maintenance.pump(first.id);
    await maintenance.pump(first.id);
    expect(first.status).toBe('completed');
    expect(provider.publisherReads).toBe(1);
    provider.liveTextChanged = true;
    const second = maintenance.request();
    await maintenance.pump(second.id);
    await maintenance.pump(second.id);
    const packet = JSON.parse(readFileSync(join(store.dataRoot, 'runs', second.id, 'source-comparisons.json'), 'utf8'));
    expect(packet.issues[0].comparison.scopes[0]).toMatchObject({ reviewed: null, observed: 'After focus' });
    expect(provider.publisherReads).toBe(1);
    expect(second.sourceComparison?.gaps).toEqual(first.sourceComparison?.gaps);
    expect(provider.writes).toEqual([]);
});

test('a different live response cannot stand in for an observation that was never privately retained', async () => {
    const { maintenance, provider, store } = setup({ absentReviewed: true, rolling: true });
    provider.liveTextChanged = true;
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    const packet = JSON.parse(readFileSync(join(store.dataRoot, 'runs', run.id, 'source-comparisons.json'), 'utf8'));
    expect(packet.issues[0].comparison.gaps).toEqual(expect.arrayContaining([
        expect.objectContaining({ side: 'observed', reason: 'The live publisher response did not reproduce the observed version' }),
    ]));
    expect(provider.writes).toEqual([]);
});

test('scan A verifies through its sealed archive when the rolling publisher already serves scan B', async () => {
    const { maintenance, provider, store } = setup({ absentReviewed: true, rolling: true, captured: true });
    provider.liveTextChanged = true;
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    const packet = JSON.parse(readFileSync(join(store.dataRoot, 'runs', run.id, 'source-comparisons.json'), 'utf8'));
    expect(packet.issues[0]).toMatchObject({
        scan: { run: 17, attempt: 1, artifact: 44 },
        comparison: { scopes: [{ reviewed: null, observed: 'After focus' }], observed: { proof: 'sealed-capture' }, gaps: [{ side: 'reviewed' }] },
    });
    expect(provider.publisherReads).toBe(0);
    expect(provider.writes).toEqual([]);
    expect(run.status).toBe('completed');
});

test('prose without a review-version no-impact decision cannot route a baseline update', async () => {
    const { maintenance, provider, assessment } = setup({ equalPassage: true });
    assessment.findings[0].noImpact = undefined;
    assessment.findings[0].evidence = 'The focus contract changed.';
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    expect(run.error).toContain('no eligible verified source comparison');
    expect(provider.writes).toEqual([]);
});

test('a legacy report and its bound manifest must agree before a claimed coverage omission can authorize work', async () => {
    const { maintenance, provider, runAgent } = setup();
    provider.scanMode = 'index';
    const run = maintenance.request();
    await maintenance.pump(run.id);
    expect(run.error).toContain('report and manifest disagree');
    expect(runAgent).not.toHaveBeenCalled();
    expect(provider.writes).toEqual([]);
});

const wireProducer = process.env.OFFICE_SOURCE_WIRE_PRODUCER || '';
test.skipIf(!wireProducer)('the producer ZIP goes through maintenance with the exact scan-A passage and historical gap', async () => {
    const { maintenance, provider, store } = setup({ absentReviewed: true, rolling: true, wireProducer });
    provider.liveTextChanged = true;
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    const root = join(store.dataRoot, 'runs', run.id);
    const packet = JSON.parse(readFileSync(join(root, 'source-comparisons.json'), 'utf8'));
    expect(packet.issues[0]).toMatchObject({
        scan: { run: 17, attempt: 2, artifact: 44 },
        comparison: { scopes: [{ reviewed: null, observed: 'Target Before Nested Kept' }],
            observed: { proof: 'sealed-capture' }, gaps: [{ side: 'reviewed' }] },
    });
    expect(readdirSync(root).sort()).toEqual(['1-source-review.json', 'source-comparisons.json']);
    expect(provider.publisherReads).toBe(0);
    expect(provider.writes).toEqual([]);
    expect(run.status).toBe('completed');
});

function rebind(body: string, binding: ReturnType<ReturnType<typeof setup>['addScan']>) {
    return body.replace(/\/actions\/runs\/\d+\)/, `/actions/runs/${binding.run})`)
        .replace(/<!-- source-evidence:.* -->/, `<!-- source-evidence:${JSON.stringify(binding)} -->`);
}

const unrelatedIndex = (row: ManifestRow): ManifestRow => ({
    ...row, observation: { ...row.observation, url: 'https://www.w3.org/TR/unrelated/' },
});

const reversion = (row: ManifestRow): ManifestRow => ({
    ...row, observed: row.reviewed!.document,
    observation: { ...row.observation, status: 'current', sha256: row.reviewed!.document.sha256 },
});

function readPacket(store: Store, id: string) {
    return JSON.parse(readFileSync(join(store.dataRoot, 'runs', id, 'source-comparisons.json'), 'utf8'));
}

test.each(['single', 'multipart'])('document-wide baseline failures remain read-only with a %s packet', async format => {
    const { maintenance, store, execute, provider, runAgent } = setup({ equalPassage: true });
    const run = maintenance.request();
    await maintenance.pump(run.id);
    const prompt = runAgent.mock.calls[0][1];
    expect(prompt).toContain('An empty array never covers the document');
    expect(prompt).toContain('An unchanged meaning does not make a changed passage eligible');
    const assessment = run.steps[0].result as MaintenanceResult & { findings: z.output<typeof sourceReviewFindings> };
    const finding = assessment.findings[0];
    const packet = readPacket(store, run.id), [entry] = packet.issues;
    const scope = entry.comparison.scopes[0];
    scope.fragment = '';
    scope.observed = 'private changed text';
    scope.changed = true;
    entry.locators = entry.accepted.locators = { '': scope.ids };
    entry.baselineIneligible = 'private detail';
    const root = join(store.dataRoot, 'runs', run.id);
    rmSync(join(root, 'source-comparisons.json'));
    if (format === 'multipart') packet.padding = 'x'.repeat(32 * 1024 * 1024);
    run.sourceComparison!.sha256 = writeComparisonPacket(root, packet).sha256;
    expect(readPacket(store, run.id).version).toBe(format === 'multipart' ? 2 : 1);
    // Two reviews named changed root passages. Two more omitted the registered root entirely.
    for (const [affected, reason] of [
        [[{ fragment: '', ids: scope.ids }], 'changed passage'],
        [[], 'empty affected scope'],
    ] as const) {
        finding.affected = [...affected];
        await expect(sourceHandoff(store, run, assessment, execute)).rejects.toThrow(reason);
        const result = run.steps.at(-1)!.result;
        expect(result.blocker).toContain('evidence=' + entry.id);
        expect(result.blocker).toMatch(/comparison=[a-f0-9]{64}/);
        expect(result.blocker).not.toContain('private');
        expect(result.receipts).toEqual([]);
    }
    if (format === 'multipart') {
        rmSync(join(root, 'source-comparisons.2.part'));
        await expect(sourceHandoff(store, run, assessment, execute)).rejects.toThrow('unreadable part 2');
    }
    expect(provider.writes).toEqual([]);
});

test.each([
    { sibling: 'unknown', reverse: false }, { sibling: 'unknown', reverse: true },
    { sibling: 'confirmed', reverse: false }, { sibling: 'confirmed', reverse: true },
])('a blocked handoff retains both bound checks (sibling=$sibling, reversed=$reverse)', async ({ sibling, reverse }) => {
    const { maintenance, provider, store, issue, issues, execute } = setup({ equalPassage: true });
    const run = maintenance.request();
    await maintenance.pump(run.id);
    const k = store.state.knowledge!;
    k.enabled = true;
    const assessment = run.steps[0].result as MaintenanceResult & { findings: z.output<typeof sourceReviewFindings> };
    const [first] = assessment.findings;
    const packet = readPacket(store, run.id), [entry] = packet.issues;
    const marker = `<!-- official-source:${sha('second fixture issue')} -->`, evidenceId = sha('second fixture evidence');
    const secondIssue = { ...issue, number: 8, node_id: 'source-issue-8', html_url: issueUrl.replace(/7$/, '8'),
        body: issue.body.replace(first.marker, marker) };
    issues.push(secondIssue);
    packet.issues.push({ ...entry, issue: secondIssue.number, node: secondIssue.node_id, marker, id: evidenceId, bodyHash: sha(secondIssue.body) });
    const bytes = JSON.stringify(packet);
    writeFileSync(join(store.dataRoot, 'runs', run.id, 'source-comparisons.json'), bytes);
    run.sourceComparison!.sha256 = sha(bytes);
    const second = { ...first, issue: secondIssue.number, marker, evidenceId, noImpact: sibling === 'unknown' ? null : first.noImpact };
    const contradicted = { ...first, noImpact: { ...first.noImpact!, observedDigest: sha('wrong observed version') } };
    assessment.findings = reverse ? [second, contradicted] : [contradicted, second];
    const id = randomUUID(), session = randomUUID(), stage = 'source-review', role = 'pm', workerProvider = 'synthetic';
    const dir = join(store.dataRoot, 'sessions', id);
    mkdirSync(dir, { recursive: true });
    const saved = JSON.stringify({ result: assessment, session, provider: workerProvider });
    writeFileSync(join(dir, 'result.json'), saved);
    writeFileSync(join(dir, 'execution-completion.json'), JSON.stringify({ workerId: id, session, provider: workerProvider, resultSha256: sha(saved) }));
    writeFileSync(join(dir, 'assignment.json'), JSON.stringify({ id, stage, role, claimId: null,
        work: { kind: 'maintenance', id: run.id, projectId: store.project.id }, scope: { repository: store.project.repository } }));
    store.state.workLog!.push({ id, stage, role, requestId: run.id, sessionId: session, provider: workerProvider,
        status: 'completed', executionStatus: 'completed', endedAt: store.clock.now().toISOString() } as WorkTime);
    const subject = { kind: 'maintenance', id: run.id } as const;
    saveUnblockBrief(k, subject, { known: 'Source change', decision: 'Review the proof', next: 'Await owner', at: '', retrospectiveId: 'fixture' });

    const handoff = async () => {
        await expect(sourceHandoff(store, run, assessment, execute)).rejects.toThrow('no eligible verified source comparison');
        expect(run.steps.at(-1)?.result).toMatchObject({ outcome: 'blocked', receipts: [] });
        expect(k.observedActions?.map(row => row.result)).toEqual(reverse ? [sibling, 'contradicted'] : ['contradicted', sibling]);
    };
    await handoff();
    await handoff();
    const observations = k.observedActions!;
    expect(observations.map(row => row.lesson.revision)).toEqual([1, 1]);
    const [lesson] = k.lessons.filter(row => row.checkedStage === stage);
    expect(lesson).toMatchObject({ id: observations[0].lesson.id, revision: 1, status: 'active', tier: 'hypothesis' });
    expect(k.lessonHistory ?? []).toEqual([]);
    expect(new Set(observations.map(row => row.eventId)).size).toBe(1);
    expect(new Set(observations.map(row => row.inputSha256)).size).toBe(2);
    expect(observations.map(row => row.source).sort()).toEqual([entry.id, evidenceId].map(value => 'source-comparison:' + value).sort());
    if (sibling === 'confirmed') {
        const failure = observations.find(row => row.result === 'contradicted')!;
        expect(unblockBrief(k, subject)).toContain(`Independent check contradicted: ${failure.reason}`);
    }
    expect(provider.writes).toEqual([]);
    expect(store.db.prepare('SELECT id FROM effects').all()).toEqual([]);
});

test.each([false, true])('an index omission rechecks the historical scan inventory (registration removed=%s)', async removed => {
    const { maintenance, provider, execute, baseRow, addScan, binding } = setup();
    const revision = 'c'.repeat(40);
    addScan(18, 'index', [unrelatedIndex(baseRow)], 10, { revision });
    provider.liveRun = 18;
    provider.targetRevision = revision;
    provider.removedRegistration = removed;
    const run = maintenance.request();
    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    expect(execute.mock.calls.some(([, args]) => args[1]?.endsWith(`compare/${binding.revision}...${revision}`))).toBe(true);
    if (removed) expect(run.error).toContain('contract inventory changed');
    else expect(run.status).toBe('completed');
    expect(provider.writes).toEqual(removed ? [] : ['assign', 'add-card', 'move-card']);
});

test('an older-created run rerun after the bound observation can establish a reversion', async () => {
    const { maintenance, provider, store, baseRow, addScan, execute } = setup();
    addScan(16, 'full', [baseRow], -10);
    const rerun = addScan(16, 'full', [reversion(baseRow)], -10, { attempt: 2, started: 5 });
    addScan(18, 'index', [unrelatedIndex(baseRow)], 10);
    provider.liveRun = 18;
    const run = maintenance.request();
    await maintenance.pump(run.id);
    expect(readPacket(store, run.id).issues[0].ineligible).toContain('reported a reversion');
    await maintenance.pump(run.id);
    expect(provider.writes).toEqual([]);
    expect(execute.mock.calls.some(([, args]) => args[1]?.endsWith(`actions/artifacts/${rerun.artifact}/zip`))).toBe(true);
});

test.each(['same', 'superseded', 'reverted'])('an expired historical archive can use its private packet (current state %s)', async state => {
    const { maintenance, provider, store, assessment, baseRow, addScan, binding } = setup();
    assessment.findings[0].disposition = 'leave-unchanged';
    const first = maintenance.request();
    await maintenance.pump(first.id);
    await maintenance.pump(first.id);
    expect(first.status).toBe('completed');
    provider.expired.add(binding.artifact);
    if (state === 'reverted') addScan(18, 'full', [reversion(baseRow)], 5);
    addScan(19, 'index', [unrelatedIndex(baseRow)], 10);
    provider.liveRun = 19;
    if (state === 'superseded') provider.accepted = false;
    assessment.findings[0].disposition = 'contract-change';
    const second = maintenance.request();
    await maintenance.pump(second.id);
    const saved = readPacket(store, second.id).issues[0];
    expect(saved.comparison.scopes[0]).toMatchObject({ reviewed: 'Before focus', observed: 'After focus' });
    expect(saved.scan).toEqual(binding);
    expect(readdirSync(join(store.dataRoot, 'runs', second.id)).sort()).toEqual(['1-source-review.json', 'source-comparisons.json']);
    await maintenance.pump(second.id);
    if (state === 'same') expect(second.status).toBe('completed');
    if (state === 'superseded') expect(second.error).toContain('accepted source baseline or locator coverage changed');
    if (state === 'reverted') expect(saved.ineligible).toContain('reported a reversion');
    expect(provider.writes).toEqual(state === 'same' ? ['assign', 'add-card', 'move-card'] : []);
});

test.each(['legacy', 'edited'])('retain-baseline requires a matching verified failure and its issue body (%s)', async scenario => {
    const { maintenance, provider, store, issue, execute, assessment } = setup({ retrieval: true });
    const run = maintenance.request();
    if (scenario === 'legacy') {
        const { issue, source, marker, evidence } = assessment.findings[0];
        const previousAssessment = { ...assessment, outcome: 'passed' as const,
            findings: [{ issue, source, marker, disposition: 'retain-baseline', evidence }] };
        await expect(sourceHandoff(store, run, previousAssessment, execute))
            .rejects.toThrow('no verified retrieval-failure observation');
    } else {
        await maintenance.pump(run.id);
        issue.body = issue.body.replace('HTTP 503', 'HTTP 504');
        await maintenance.pump(run.id);
        expect(run.error).toContain('source issue evidence changed before handoff');
    }
    expect(provider.writes).toEqual([]);
    expect(store.state.maintenance?.ledger).not.toContain('retain-baseline');
});

test('an omitted scope stays eligible after the review, but a covering reversion stops the next write', async () => {
    const { maintenance, provider, baseRow, addScan } = setup();
    const run = maintenance.request();
    await maintenance.pump(run.id);
    addScan(18, 'index', [unrelatedIndex(baseRow)], 5);
    provider.liveRun = 18;
    provider.afterAssignment = () => {
        addScan(19, 'full', [reversion(baseRow)], 10);
        provider.liveRun = 19;
    };
    await maintenance.pump(run.id);
    expect(run.error).toContain('reported a reversion');
    expect(provider.writes).toEqual(['assign']);
    expect(run.steps.at(-1)?.result.receipts).toEqual([expect.objectContaining({ action: 'github-issue-assign', verified: true })]);
});

test.each([false, true])('an enriched issue preserves the separately verified original archive scope (expired=%s)', async expired => {
    const { maintenance, provider, store, issue, baseRow, addScan } = setup();
    const originalRow = { ...baseRow, observation: { ...baseRow.observation, locators: { '': ['example.index'] } } };
    const original = addScan(16, 'index', [originalRow], -5);
    if (expired) provider.expired.add(original.artifact);
    issue.body += `\n[Original scan evidence](https://github.com/${project.repository}/actions/runs/16).`
        + `\n<!-- original-source-evidence:${JSON.stringify(original)} -->`;
    const run = maintenance.request();
    await maintenance.pump(run.id);
    expect(readPacket(store, run.id).issues[0]).toMatchObject({
        originalRun: 16, originalScan: original, locators: { focus: ['pattern.dialog'] },
        originalCoverage: expired ? { row: null, reason: expect.stringContaining('archive expired') }
            : { row: { locators: { '': ['example.index'] } }, reason: null },
    });
});

test.each([false, true])('document-wide coverage requires the same independently verified representation pair (match=%s)', async match => {
    const { maintenance, provider, issue, store, baseRow, addScan } = setup({ equalPassage: true });
    const bound = addScan(18, 'index', [baseRow], 5);
    addScan(19, 'full', [baseRow], 10);
    if (!match) {
        const observed = { ...baseRow.observed!, representation: 'f'.repeat(64) };
        addScan(20, 'full', [{ ...baseRow, observed }], 15);
    }
    issue.body = rebind(issue.body, bound);
    provider.liveRun = match ? 19 : 20;
    const run = maintenance.request();
    await maintenance.pump(run.id);
    const evidence = readPacket(store, run.id).issues[0];
    expect(evidence.wait).toBeUndefined();
    expect(evidence.baselineIneligible).toBe(match ? null : 'The recorded observation does not cover a coherent document-wide representation pair');
    await maintenance.pump(run.id);
    expect(provider.writes).toEqual(match ? ['assign', 'add-card', 'move-card'] : []);
});

function bindIndex({ addScan, baseRow, issue, provider }: ReturnType<typeof setup>) {
    issue.body = rebind(issue.body, addScan(18, 'index', [baseRow], 5));
    provider.liveRun = 18;
}

const fullObservationWaitLine = 'awaiting a verified full observation matching scan 18/1';

test.each([false, true])('scheduled source reviews renew and clear the full observation wait (ownership drift=%s)', async drift => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-04T21:00:00Z') });
    const f = setup({ equalPassage: true });
    const { store, maintenance, provider, assessment, issue, baseRow, addScan } = f;
    bindIndex(f);
    const action = structuredClone(assessment.findings[0]);
    Object.assign(assessment.findings[0], { disposition: 'leave-unchanged', affected: {}, noImpact: undefined });
    const earlier: { path: string; content: Buffer; run: ReturnType<typeof maintenance.request>; steps: unknown }[] = [];
    for (const day of [0, 1]) {
        if (day === 1) {
            vi.setSystemTime(new Date('2026-12-05T21:00:00Z'));
            addScan(19, 'index', [unrelatedIndex(baseRow)], 86405);
            provider.liveRun = 19;
        }
        const run = maintenance.request(true, new Date(), 'checkpoint');
        await maintenance.pump(run.id);
        const packet = readPacket(store, run.id);
        const evidence = packet.issues[0];
        expect(packet.latest.run).toBe(provider.liveRun);
        expect(evidence.wait).toBe('full-observation');
        await maintenance.pump(run.id);
        const handoff = run.steps.at(-1)!.result;
        expect(run.status).toBe('completed');
        expect(handoff).toMatchObject({ receipts: [], candidates: [] });
        expect(handoff.ledger).toContain(fullObservationWaitLine);
        expect(handoff.ledger).toContain(evidence.id);
        expect(provider.writes).toEqual([]);
        expect(store.db.prepare('SELECT id FROM effects').all()).toEqual([]);
        expect(projectOutbox(store.state).some(item => item.id === `maintenance:${run.id}`)).toBe(false);
        const path = join(store.dataRoot, 'runs', run.id, 'source-comparisons.json');
        earlier.push({ path, content: readFileSync(path), run, steps: structuredClone(run.steps) });
    }

    expect(earlier[1].run.id).not.toBe(earlier[0].run.id);
    expect(earlier[1].run.sourceComparison?.sha256).not.toBe(earlier[0].run.sourceComparison?.sha256);
    expect(readPacket(store, earlier[1].run.id).issues[0].id).not.toBe(readPacket(store, earlier[0].run.id).issues[0].id);

    vi.setSystemTime(new Date('2026-12-06T21:00:00Z'));
    addScan(20, 'full', [baseRow], 172805);
    provider.liveRun = 20;
    assessment.findings[0] = action;
    if (drift) provider.beforeBoardRead = () => {
        if (provider.writes.includes('assign')) issue.assignees = [];
    };
    const run = maintenance.request(true, new Date(), 'checkpoint');
    await maintenance.pump(run.id);
    expect(earlier.map(record => record.run.id)).not.toContain(run.id);
    const evidence = readPacket(store, run.id).issues[0];
    expect(evidence.wait).toBeUndefined();
    expect(evidence.baselineIneligible).toBeNull();
    await maintenance.pump(run.id);
    expect(run.status).toBe(drift ? 'blocked' : 'completed');
    if (drift) expect(run.error).toContain('changed owners');
    expect(provider.writes).toEqual(drift ? ['assign'] : ['assign', 'add-card', 'move-card']);
    const handoff = run.steps.at(-1)!.result;
    expect(handoff.ledger).not.toContain(fullObservationWaitLine);
    expect(handoff.receipts).toHaveLength(drift ? 1 : 3);
    for (const receipt of handoff.receipts)
        expect(store.getEffect(receipt.id)).toMatchObject({ attemptId: run.id, status: 'verified' });
    for (const record of earlier) {
        expect(readFileSync(record.path)).toEqual(record.content);
        expect(record.run.steps).toEqual(record.steps);
    }
});

test('the existing outbox can supersede a blocked run after a completed wait while retaining its history', async () => {
    const f = setup({ equalPassage: true });
    const { maintenance, store, assessment } = f;
    bindIndex(f);
    Object.assign(assessment.findings[0], { disposition: 'leave-unchanged', affected: {}, noImpact: undefined });
    const run = maintenance.request();
    const prior = {
        ...structuredClone(run), id: 'previous-source-review', requestedAt: new Date(Date.parse(run.requestedAt) - 86400000).toISOString(),
        status: 'blocked' as const, stage: 'source-review', error: 'Earlier worker refused the review.',
    };
    store.state.maintenance!.runs.unshift(prior);
    store.state.outbox = projectOutbox(store.state);
    const previousItem = `maintenance:${prior.id}`;
    expect(store.state.outbox.find(item => item.id === previousItem)?.status).toBe('open');
    const original = structuredClone(prior);

    await maintenance.pump(run.id);
    await maintenance.pump(run.id);
    expect(run.status).toBe('completed');
    expect(store.state.maintenance?.ledger).toContain(fullObservationWaitLine);
    expect(projectOutbox(store.state).find(item => item.id === previousItem)?.status).toBe('resolved');
    expect(prior).toEqual(original);
    expect(f.provider.writes).toEqual([]);
});

test('a changed passage in an index scan still routes contract work', async () => {
    const f = setup();
    bindIndex(f);
    const run = f.maintenance.request();
    await f.maintenance.pump(run.id);
    expect(readPacket(f.store, run.id).issues[0]).toMatchObject({
        comparison: { scopes: [expect.objectContaining({ changed: true })] }, baselineIneligible: expect.any(String),
    });
    expect(readPacket(f.store, run.id).issues[0].wait).toBeUndefined();
    await f.maintenance.pump(run.id);
    expect(run.status).toBe('completed');
    expect(f.provider.writes).toEqual(['assign', 'add-card', 'move-card']);
});

test.each(['unavailable text', 'unverified history', 'missing registered scope', 'APG links'] as const)(
    'a missing full scan does not turn %s into a routine wait', async scenario => {
        const f = setup({ equalPassage: true, rolling: scenario === 'unavailable text',
            extraReviewedLocator: scenario === 'missing registered scope', apg: scenario === 'APG links' });
        bindIndex(f);
        if (scenario === 'unavailable text') f.provider.liveTextChanged = true;
        if (scenario === 'unverified history') {
            f.provider.expired.add(f.addScan(19, 'index', [unrelatedIndex(f.baseRow)], 10).artifact);
            f.addScan(20, 'index', [unrelatedIndex(f.baseRow)], 15);
            f.provider.liveRun = 20;
        }
        const run = f.maintenance.request();
        await f.maintenance.pump(run.id);
        const evidence = readPacket(f.store, run.id).issues[0];
        expect(evidence.wait).toBeUndefined();
        if (scenario === 'unavailable text') expect(evidence.comparison.gaps).not.toHaveLength(0);
        if (scenario === 'unverified history') expect(evidence.ineligible).toContain('evidence archive expired');
        if (scenario === 'missing registered scope') {
            expect(evidence.accepted.locators.extra).toEqual(['example.extra']);
            expect(evidence.comparison.gaps).toHaveLength(0);
        }
        if (scenario === 'APG links') expect(evidence.comparison.links.associationsChanged).toBe(true);
        expect(f.provider.writes).toEqual([]);
    },
);

test.each(['body edit', 'wrong evidence ID', 'packet tamper', 'worker block'] as const)(
    'the full observation wait cannot clear a %s', async scenario => {
        const f = setup({ equalPassage: true });
        bindIndex(f);
        const { maintenance, assessment, store, provider, issue } = f;
        Object.assign(assessment.findings[0], { disposition: 'leave-unchanged', affected: {}, noImpact: undefined });
        if (scenario === 'wrong evidence ID') assessment.findings[0].evidenceId = 'f'.repeat(64);
        if (scenario === 'worker block') Object.assign(assessment, { outcome: 'blocked', blocker: 'Independent review blocker' });
        const run = maintenance.request();
        await maintenance.pump(run.id);
        expect(readPacket(store, run.id).issues[0].wait).toBe('full-observation');
        if (scenario === 'body edit') issue.body += '\nAn extra scanner note.';
        if (scenario === 'packet tamper')
            writeFileSync(join(store.dataRoot, 'runs', run.id, 'source-comparisons.json'), '{}');
        if (run.status === 'queued') await maintenance.pump(run.id);
        const reason = {
            'body edit': 'source issue evidence changed before handoff',
            'wrong evidence ID': 'did not cite its verified source comparison',
            'packet tamper': 'saved private accessibility comparison cannot be verified',
            'worker block': 'Independent review blocker',
        }[scenario];
        expect(run).toMatchObject({ status: 'blocked', error: expect.stringContaining(reason) });
        expect(store.state.maintenance?.ledger).not.toContain(fullObservationWaitLine);
        expect(provider.writes).toEqual([]);
        expect(store.db.prepare('SELECT id FROM effects').all()).toEqual([]);
        expect(projectOutbox(store.state)).toEqual(expect.arrayContaining([
            expect.objectContaining({ id: `maintenance:${run.id}`, status: 'open' }),
        ]));
    },
);

test('a repeated passage cannot be reused at unverified bounds', async () => {
    const { maintenance, provider, issue, store, baseRow, addScan, assessment } = setup({ repeated: true, rolling: true });
    assessment.findings[0].disposition = 'leave-unchanged';
    const first = maintenance.request();
    await maintenance.pump(first.id);
    await maintenance.pump(first.id);
    expect(readPacket(store, first.id).issues[0].comparison.scopes[0].observed).toBe('After focus');
    const shifted = structuredClone(baseRow);
    shifted.observed!.passages.focus.start += 'After focus '.length;
    shifted.observed!.passages.focus.end += 'After focus '.length;
    issue.body = rebind(issue.body, addScan(18, 'full', [shifted], 5));
    provider.liveRun = 18;
    provider.liveTextChanged = true;
    assessment.findings[0].disposition = 'contract-change';
    const second = maintenance.request();
    await maintenance.pump(second.id);
    await maintenance.pump(second.id);
    expect(readPacket(store, second.id).issues[0].comparison.scopes[0].observed).toBeNull();
    expect(provider.writes).toEqual([]);
});

test.each([false, true])('passage recovery searches past 30 unrelated retained packets (valid digest=%s)', async valid => {
    const { maintenance, provider, store } = setup({ absentReviewed: true, rolling: true });
    const first = maintenance.request();
    await maintenance.pump(first.id);
    await maintenance.pump(first.id);
    const original = readPacket(store, first.id);
    expect(original.issues[0].comparison.scopes[0].observed).toBe('After focus');
    for (let index = 0; index < 30; index++) {
        const officeRun = `unrelated-${index}`;
        const path = join(store.dataRoot, 'runs', officeRun);
        mkdirSync(path);
        const content = JSON.stringify({ ...original, officeRun, issues: [{ ...original.issues[0], source: `https://www.w3.org/TR/unrelated-${index}/` }] });
        writeFileSync(join(path, 'source-comparisons.json'), content);
        store.state.maintenance!.runs.push({ ...first, id: officeRun, sourceComparison: { sha256: sha(content), gaps: [] } });
    }
    if (!valid) writeFileSync(join(store.dataRoot, 'runs', first.id, 'source-comparisons.json'), JSON.stringify(original) + '\n');
    provider.liveTextChanged = true;
    const second = maintenance.request();
    await maintenance.pump(second.id);
    const { observed, scopes } = readPacket(store, second.id).issues[0].comparison;
    expect(scopes[0].observed).toBe(valid ? 'After focus' : null);
    expect(observed.proof).toBe(valid ? 'private-run-copy' : undefined);
});

test('a changed APG link elsewhere cannot route a contract change for an unchanged fragment', async () => {
    const { maintenance, provider, store, assessment } = setup({ apg: true });
    assessment.findings[0].affected = { second: ['pattern.tabs'] };
    const run = maintenance.request();
    await maintenance.pump(run.id);
    const comparison = readPacket(store, run.id).issues[0].comparison;
    expect(comparison.links.associationsChanged).toBe(true);
    expect(comparison.scopes).toContainEqual({ fragment: 'second', ids: ['pattern.tabs'], reviewed: 'Second link', observed: 'Second link', changed: false });
    await maintenance.pump(run.id);
    expect(run.error).toContain('no eligible verified source comparison');
    expect(provider.writes).toEqual([]);
});
