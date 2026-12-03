import { lstatSync, realpathSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, sep } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { Role, WorkClaim } from '../../src/shared';
import { sourceGap } from '../maintenance/source-comparison';
import { savedSourceEvidence } from '../maintenance/source-review-evidence';
import { canonical, coverage, sha256, sourceMarker } from '../maintenance/source-observation';
import { accessibilitySources } from '../office/daily-checkpoint-route';
import { readBoundedNoFollowSync } from '../store/owned-artifact';
import type { Store } from '../store/store';
import type { ModelRoute } from '../telemetry/model-routes';

const identity = z.object({ issue: z.number().int().positive(), marker: z.string().regex(sourceMarker), id: sha256 });
const projection = z.object({
    repository: z.string(), board: z.string(), path: z.string(), latest: z.unknown(),
    observations: identity.extend({ source: z.url(), locators: coverage, scan: z.unknown(),
        originalRun: z.unknown(), originalScan: z.unknown(), originalCoverage: z.unknown().optional(), gaps: sourceGap.array(),
        retrievalFailure: z.boolean(), ineligible: z.string().nullable(), baselineIneligible: z.string().nullable(),
    }).array(),
});
const positive = z.number().int().positive();
const inventory = z.object({
    repository: z.string(), requestId: z.string(), board: z.string(),
    issues: identity.extend({
        registered: coverage, destinations: z.url().array(), expectedManifestEntries: z.string().min(1).array(),
        duplicates: positive.array(), assignees: z.string().min(1).array(), activeCandidate: z.string().min(1).nullable(),
        hold: z.string().min(1).nullable(), closingPR: positive.nullable(),
        card: z.object({ id: z.string().min(1), lane: z.string().min(1) }).strict().nullable(),
    }).strict().array(),
}).strict();

export type OpenSourceReview = {
    requestId: string;
    protectedDirectory: string;
    wiki: string;
    inventory: string;
    expectedSchema: unknown;
};

type LaunchContext = {
    requestId?: string;
    cwd?: string;
    artifactsRoot?: string;
    readOnly?: boolean;
    ticket?: string;
    resumeSession?: string;
    slackSend?: boolean;
    technicalReview?: unknown;
    technicalReviewWriter?: boolean;
    featureContext?: unknown;
    crossProjectRead?: boolean;
};

const refuse = (reason: string): never => { throw new Error(`Accessibility source review launch refused: ${reason}`); };
const contains = (root: string, path: string) => {
    const suffix = relative(root, path);
    return !isAbsolute(suffix) && suffix !== '..' && !suffix.startsWith(`..${sep}`);
};
const overlaps = (a: string, b: string) => contains(a, b) || contains(b, a);

function physicalDirectory(path: string) {
    try {
        if (isAbsolute(path) && realpathSync(path) === path && lstatSync(path).isDirectory()) return path;
    } catch { /* Refuse missing directories with the same scoped diagnostic. */ }
    return refuse('expected an existing canonical directory');
}

function readInput(path: string, owner: string, denied: string) {
    try {
        if (path === owner || !isAbsolute(path) || !contains(owner, path) || contains(denied, path)
            || realpathSync(path) !== path) return refuse('input is outside its permitted location');
    } catch { return refuse('input is missing or outside its permitted location'); }
    const file = readBoundedNoFollowSync(path, 8 * 1024 * 1024, { singleLink: true });
    return 'text' in file ? file.text : refuse('required input is unreadable');
}

function parseInput<T>(schema: z.ZodType<T>, text: string, label: string): T {
    let value: unknown;
    try { value = JSON.parse(text); } catch { return refuse(`${label} is not valid JSON`); }
    const parsed = schema.safeParse(value);
    return parsed.success ? parsed.data : refuse(`${label} is incomplete or invalid`);
}

export function isSourceReviewTarget(store: Pick<Store, 'project'>, role: Role, stage?: string) {
    return role === 'pm' && stage === 'source-review' && accessibilitySources(store.project);
}

export function qualifySourceReview(store: Store, decision: OpenSourceReview, opts: LaunchContext,
    task: string, schema: unknown, claim?: Pick<WorkClaim, 'work'>) {
    const { requestId, protectedDirectory } = decision;
    if (!/^[a-zA-Z0-9-]+$/.test(requestId) || opts.requestId !== requestId || opts.readOnly !== true
        || opts.cwd !== store.project.repo || opts.ticket || opts.resumeSession || opts.slackSend
        || opts.technicalReview || opts.technicalReviewWriter || opts.featureContext || opts.crossProjectRead
        || claim && (claim.work.projectId !== store.project.id || claim.work.kind !== 'maintenance' || claim.work.id !== requestId))
        return refuse('assignment does not match its original read-only maintenance request');

    const run = store.state.maintenance?.runs.find(run => run.id === requestId);
    if (run?.status !== 'working' || run.stage !== 'source-review' || run.steps.length)
        return refuse('the original source-review run is not ready for a fresh assessment');
    if (!isDeepStrictEqual(schema, decision.expectedSchema)) return refuse('source-review output schema differs');

    const data = physicalDirectory(store.dataRoot);
    const cwd = physicalDirectory(store.project.repo);
    const runRoot = join(data, 'runs', requestId);
    if (opts.artifactsRoot !== runRoot || physicalDirectory(runRoot) !== runRoot)
        return refuse('comparison does not belong to the original run');
    const denied = physicalDirectory(protectedDirectory);
    if (!contains(data, denied) || overlaps(denied, cwd) || overlaps(denied, runRoot)
        || overlaps(denied, join(data, 'sessions'))) return refuse('protected directory overlaps worker inputs or is outside the project data');

    const projected = parseInput(projection, task.trimEnd().split('\n').at(-1) ?? '', 'comparison projection');
    const comparison = join(runRoot, 'source-comparisons.json');
    const { repository, githubProject } = store.project;
    if (!githubProject || projected.repository !== repository || projected.board !== githubProject.url || projected.path !== comparison)
        return refuse('comparison projection does not identify the project and owning run');
    // savedSourceEvidence pins the same bounded single-link packet to the run digest.
    if (realpathSync(comparison) !== comparison) return refuse('comparison is not at its physical path');
    const packet = savedSourceEvidence(store, run);
    if (!packet || canonical(packet.latest) !== canonical(projected.latest)
        || packet.issues.length !== projected.observations.length)
        return refuse('comparison projection differs from the saved packet');
    for (const item of packet.issues) {
        const matches = projected.observations.filter(row => row.issue === item.issue);
        const [row] = matches;
        if (matches.length !== 1 || row.id !== item.id || row.marker !== item.marker || row.source !== item.source
            || canonical(row.locators) !== canonical(item.locators) || canonical(row.scan) !== canonical(item.scan)
            || canonical(row.originalScan) !== canonical(item.originalScan) || row.originalRun !== item.originalRun
            || canonical(row.originalCoverage) !== canonical(item.originalCoverage)
            || row.retrievalFailure !== item.retrievalFailure || row.ineligible !== item.ineligible
            || row.baselineIneligible !== item.baselineIneligible
            || canonical(row.gaps) !== canonical(item.comparison.gaps))
            return refuse('comparison projection does not match the issue and original observation');
    }

    const facts = parseInput(inventory, readInput(decision.inventory, runRoot, denied), 'work-state inventory');
    if (facts.repository !== repository || facts.requestId !== requestId || facts.board !== githubProject.url
        || facts.issues.length !== packet.issues.length)
        return refuse('work-state inventory does not cover the verified issue set');
    for (const item of packet.issues) {
        const matches = facts.issues.filter(row => row.issue === item.issue);
        const [row] = matches;
        const manifest = item.observation?.row;
        const destinations = manifest?.observed?.links ?? item.comparison.links?.observed;
        const expected = manifest?.expectedLinks ?? item.comparison.links?.expected;
        if (matches.length !== 1 || row.marker !== item.marker || row.id !== item.id
            || canonical(row.registered) !== canonical(item.locators) || row.duplicates.includes(item.issue)
            || (destinations !== undefined && !isDeepStrictEqual(row.destinations, destinations))
            || (expected !== undefined && !isDeepStrictEqual(row.expectedManifestEntries, expected)))
            return refuse('work-state inventory does not match the verified issue and registered scope');
    }
    const agents = join(cwd, 'AGENTS.md');
    readInput(agents, cwd, denied);
    readInput(decision.wiki, cwd, denied);
    return {
        denied, cwd, schema,
        ownership: `Use the supplied issue owners and active candidates in ${decision.inventory}. Office rechecks ownership, holds, closing PRs and board state before any eligible Effect.`,
        execution: `READ-ONLY EXECUTION: Read the supplied guidance (${agents}, ${decision.wiki}), comparison (${comparison}) and registered scope and work-state inventory (${decision.inventory}). For this assessment, the supplied issue, PR and board inventory replaces the project context instruction to re-read them. The Office re-reads live state before any eligible Effect. Writes and escalation are unavailable. Stop if required evidence needs an external read or escalation.`,
    };
}

export function assertSourceReviewCommand(program: string, args: string[], options: { cwd: string; readOnly: boolean },
    boundary: { cwd: string; denied: string; schema: unknown }, schemaPath: string, route: Pick<ModelRoute, 'provider' | 'model' | 'effort'> | null) {
    if (route?.provider !== 'codex' || program !== 'codex' || options.cwd !== boundary.cwd || !options.readOnly)
        return refuse('final native reader launch differs from the qualified command');

    // Keep the approved argv independent of the runtime's argument builders.
    const expected = [
        'exec', '--json', '--skip-git-repo-check', '--color', 'never', '--output-schema', schemaPath, '--cd', boundary.cwd,
        '--model', route.model, '-c', `model_reasoning_effort="${route.effort}"`, '--ignore-user-config', '--ignore-rules',
        '-c', 'default_permissions="office_source_review"',
        '-c', `permissions.office_source_review={extends=":read-only",filesystem={${JSON.stringify(boundary.denied)}="deny"}}`,
        '-c', 'approval_policy="never"', '-c', 'web_search="disabled"', '-c', 'agents.enabled=false',
        '-c', 'features.multi_agent=false', '-c', 'features.multi_agent_v2=false', '-c', 'notify=[]', '-',
    ];
    if (!isDeepStrictEqual(args, expected)) refuse('final native reader launch differs from the qualified command');
    if (readInput(schemaPath, dirname(schemaPath), boundary.denied) !== JSON.stringify(boundary.schema))
        refuse('the emitted source-review schema differs from the qualified schema');
}
