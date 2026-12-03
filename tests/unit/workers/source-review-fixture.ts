import { mkdirSync, mkdtempSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { z } from 'zod';
import type { MaintenanceRun, OfficeProject } from '../../../src/shared';
import { SourceReviewSchema } from '../../../server/maintenance/maintenance';
import type { SourceCoverage } from '../../../server/maintenance/source-observation';
import { sha } from '../../../server/store/readback-evidence';
import { Store } from '../../../server/store/store';
import { Agents } from '../../../server/workers/agents';
import type { command } from '../../../server/workers/process';
import type { OpenSourceReview } from '../../../server/workers/source-review-boundary';

const board = 'https://example.invalid/board/1';
const latest = { run: 2, attempt: 1, revision: 'a'.repeat(40) };
const locators: Record<string, string[]> = { focus: ['fixture.focus'] };
const observed = 'Synthetic observed passage';
const reviewed = 'Synthetic reviewed passage';

function sourceReviewWorkState(issues: {
    id: string; issue: number; marker: string; locators: SourceCoverage;
    destinations: string[]; expectedManifestEntries: string[];
}[]) {
    return issues.map(({ id, issue, marker, locators, destinations, expectedManifestEntries }, index) => ({
        id, issue, marker, registered: locators, destinations, expectedManifestEntries,
        duplicates: index ? [70] : [], assignees: index ? ['fixture-owner'] : [],
        activeCandidate: index ? 'fixture-branch' : null, hold: index ? 'fixture hold' : null,
        closingPR: index ? 71 : null, card: index ? { id: 'fixture-card', lane: 'Review' } : null,
    }));
}

export function sourceReviewOpenInputs(store: Store, runId: string, repo: string, artifactRoot: string,
    observations: Parameters<typeof sourceReviewWorkState>[0]) {
    const protectedDirectory = join(store.dataRoot, 'synthetic-protected');
    const wiki = join(repo, 'source-review.md'), inventory = join(artifactRoot, 'work-state.json');
    mkdirSync(protectedDirectory, { mode: 0o700, recursive: true });
    mkdirSync(repo, { recursive: true });
    const protectedFile = join(protectedDirectory, 'fragment.txt'), alias = join(repo, 'fragment-alias.txt');
    writeFileSync(protectedFile, 'synthetic protected bytes', { mode: 0o600 });
    symlinkSync(protectedFile, alias);
    writeFileSync(join(repo, 'AGENTS.md'), 'synthetic repository guidance');
    writeFileSync(wiki, 'synthetic review wiki');
    const workState = { repository: store.project.repository, requestId: runId, board: store.project.githubProject!.url,
        issues: sourceReviewWorkState(observations) };
    writeFileSync(inventory, JSON.stringify(workState));
    const decision: OpenSourceReview = { requestId: runId, protectedDirectory, wiki, inventory,
        expectedSchema: z.toJSONSchema(SourceReviewSchema, { target: 'draft-7' }) };
    return { decision, workState, protectedFile, alias };
}

export class QualifiedSourceReviewAgents extends Agents {
    qualification?: OpenSourceReview;
    protected override sourceReviewGate() { return this.qualification; }
}

export function createSourceReviewFixture(issueCount = 2, parent = tmpdir()) {
    const root = realpathSync(mkdtempSync(join(parent, 'office-source-review-')));
    const repo = join(root, 'repo'), data = join(root, 'data');
    const project: OfficeProject = { id: 'accessibility-standards', name: 'Synthetic Accessibility Standards',
        provider: 'github', repository: 'JFusco/accessibility-standards', repo, target: 'main',
        githubProject: { owner: 'fixture', number: 1, url: board } };
    const store = new Store(':memory:', project, data);
    const id = 'synthetic-run';
    const run: MaintenanceRun = { id, status: 'working', stage: 'source-review', steps: [],
        requestedAt: '2026-12-03T12:00:00Z', startedAt: '2026-12-03T12:00:00Z', endedAt: '', weekly: false, error: '' };
    store.state.maintenance = { runs: [run], ledger: '', lastDaily: '', lastWeekly: '' };
    const artifactsRoot = join(data, 'runs', id);
    mkdirSync(artifactsRoot, { recursive: true });
    const path = join(artifactsRoot, 'source-comparisons.json');
    const issues = Array.from({ length: issueCount }, (_, index) => {
        const issue = index + 1;
        const source = `https://example.invalid/standards/${issue}`;
        const observedVersion = { sha256: sha(observed), representation: sha('observed edition'), edition: null };
        const observation = index === 1 ? { mode: 'index' as const, row: {
            observation: { url: source, locators, status: 'changed', baseline: sha(reviewed), sha256: observedVersion.sha256 },
            observed: {
                ...observedVersion, links: [source + '/observed/', source + '/common/'], linkAssociations: [],
                passages: { focus: { ids: locators.focus, start: 0, end: observed.length, sha256: observedVersion.sha256 } },
            },
            expectedLinks: [source + '/expected/', source + '/common/'], reviewed: null,
        } } : undefined;
        const gaps = index ? [{ side: 'reviewed', fragment: 'focus', reason: 'Synthetic history unavailable', key: sha('original-gap') }] : [];
        return { issue, locators, id: sha(`evidence ${issue}`), node: `node-${issue}`, bodyHash: sha(`body ${issue}`),
            marker: `<!-- official-source:${sha(`issue ${issue}`)} -->`, source, observation,
            scan: null, originalScan: null, originalRun: 1, accepted: null, retrievalFailure: false, ineligible: null,
            baselineIneligible: null, comparison: {
                reviewed: index ? null : { sha256: sha(reviewed), representation: sha('prior edition'), edition: null },
                observed: observedVersion, gaps, links: null,
                scopes: [{ fragment: 'focus', ids: locators.focus, reviewed: index ? null : reviewed, observed, changed: !index }],
            },
        };
    });
    const content = JSON.stringify({ version: 1, officeRun: id, latest, issues });
    writeFileSync(path, content);
    run.sourceComparison = { sha256: sha(content), gaps: issues.flatMap(item => item.comparison.gaps.map(gap => gap.key)) };
    const input = { path, latest, repository: project.repository, board,
        observations: issues.map(({ issue, id, marker, source, locators, scan, originalScan, originalRun,
            retrievalFailure, ineligible, baselineIneligible, comparison }) => ({
            issue, id, marker, source, locators, scan, originalScan, originalRun,
            retrievalFailure, ineligible, baselineIneligible, gaps: comparison.gaps,
        })) };
    const state = sourceReviewOpenInputs(store, id, repo, artifactsRoot, issues.map(({ issue, id, marker, locators, observation }) => ({
        issue, id, marker, locators, destinations: observation?.row.observed.links ?? [],
        expectedManifestEntries: observation?.row.expectedLinks ?? [],
    })));
    const options = { cwd: repo, artifactsRoot, stage: 'source-review', requestId: id, readOnly: true };
    const task = () => `Review the synthetic source comparison and preserve missing historical observations.\n${JSON.stringify(input)}`;
    return { root, store, run, input, options, task, content, ...state,
        close: () => { store.close(); rmSync(root, { force: true, recursive: true }); } };
}

export type SourceReviewCapture = { program: string; args: string[]; input: string; cwd: string; readOnly: boolean };
export function captureSourceReview(captures: SourceReviewCapture[], findings: unknown[] = []): typeof command {
    return async (program, args, options = {}) => {
        captures.push({ program, args: [...args], input: options.input!, cwd: options.cwd!, readOnly: options.readOnly! });
        const result = { outcome: 'passed', checks: [], receipts: [], candidates: [], findings,
            approach: null, summary: '', blocker: '', ledger: '' };
        options.onLine?.(JSON.stringify({ type: 'item.completed', item: { type: 'agent_message', text: JSON.stringify(result) } }));
        return '';
    };
}
