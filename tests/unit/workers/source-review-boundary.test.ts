import { mkdirSync, symlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, expect, test, vi } from 'vitest';
import { z } from 'zod';
import { assignmentKnowledge } from '../../../server/knowledge/assignment-view';
import { digest } from '../../../server/knowledge/digest';
import { checkedProjectKey } from '../../../server/knowledge/lesson-for-project';
import { dispatchExposure } from '../../../server/knowledge/lesson-exposure';
import { SourceReviewSchema } from '../../../server/maintenance/maintenance';
import { Agents } from '../../../server/workers/agents';
import * as codex from '../../../server/workers/codex';
import * as codexNotify from '../../../server/workers/codex-notify';
import { assertSourceReviewCommand, qualifySourceReview } from '../../../server/workers/source-review-boundary';
import { learningLesson } from '../knowledge/knowledge-fixture';
import { captureSourceReview, createSourceReviewFixture, QualifiedSourceReviewAgents, type SourceReviewCapture } from './source-review-fixture';

const guard = vi.hoisted(() => vi.fn(() => { throw new Error('Unexpected command outside the injected executor'); }));
vi.mock('../../../server/workers/process', async importOriginal => ({
    ...await importOriginal<typeof import('../../../server/workers/process')>(), command: guard,
}));
vi.mock('../../../server/telemetry/model-routes', async importOriginal => ({
    ...await importOriginal<typeof import('../../../server/telemetry/model-routes')>(),
    resolveModelRoute: async () => ({ provider: 'codex', model: 'fixture-model', effort: 'high', source: 'default' }),
}));
const cleanup: (() => void)[] = [];
afterEach(() => {
    vi.restoreAllMocks();
    for (const close of cleanup.splice(0)) close();
    expect(guard).not.toHaveBeenCalled();
    guard.mockClear();
});
function fixture(issueCount?: number) {
    const f = createSourceReviewFixture(issueCount);
    cleanup.push(f.close);
    const captures: SourceReviewCapture[] = [];
    const agents = new QualifiedSourceReviewAgents(f.store, captureSourceReview(captures));
    agents.qualification = f.decision;
    return { ...f, captures, agents, runSelected: () => agents.run('pm', f.task(), SourceReviewSchema, f.options) };
}

test('selected launch uses the named read-only profile and local evidence', async () => {
    const f = fixture();
    const lesson = learningLesson('checked', {
        checkedStage: 'source-review', checkedProject: checkedProjectKey(f.store.project), stages: ['maintenance'],
    });
    f.store.state.knowledge!.lessons.push(lesson);
    const brain = vi.fn(async (): Promise<never> => { throw new Error('Source review cannot look up knowledge'); });
    const context = { stores: new Map([[f.store.project.id, f.store]]), brain: { snapshot: brain, search: brain, read: brain } };
    f.agents.knowledgeContext = context;
    await f.runSelected();
    expect(f.captures).toHaveLength(1);
    const capture = f.captures[0];
    expect(capture).toMatchObject({ program: 'codex', cwd: f.options.cwd, readOnly: true });
    const schemaPath = capture.args[capture.args.indexOf('--output-schema') + 1];
    expect(capture.args).toEqual([
        'exec', '--json', '--skip-git-repo-check', '--color', 'never', '--output-schema', schemaPath, '--cd', f.options.cwd,
        '--model', 'fixture-model', '-c', 'model_reasoning_effort="high"', '--ignore-user-config', '--ignore-rules',
        '-c', 'default_permissions="office_source_review"',
        '-c', `permissions.office_source_review={extends=":read-only",filesystem={${JSON.stringify(f.decision.protectedDirectory)}="deny"}}`,
        '-c', 'approval_policy="never"', '-c', 'web_search="disabled"', '-c', 'agents.enabled=false',
        '-c', 'features.multi_agent=false', '-c', 'features.multi_agent_v2=false', '-c', 'notify=[]', '-',
    ]);
    expect(capture.input).toContain(f.task());
    expect(capture.input).toContain(`Use the supplied issue owners and active candidates in ${f.decision.inventory}`);
    expect(capture.input).toContain('inventory replaces the project context instruction to re-read them');
    expect(capture.input).toContain('Writes and escalation are unavailable');
    expect(capture.input).not.toMatch(/\/api\/sessions|Missing\/expired coverage blocks|normal per-command approval request/);
    expect(brain).not.toHaveBeenCalled();
    expect(capture.input).not.toContain('/api/knowledge/lookup');
    const [exposure] = f.store.state.knowledge!.exposures!;
    dispatchExposure(f.store, exposure.id);
    const supplied = assignmentKnowledge(context, f.store.project.id, exposure.id)?.supplied;
    expect(supplied?.lessonText).toContain(lesson.statement);
    expect(capture.input).toContain(supplied!.lessonText);
    expect(exposure.evidenceDigest).toBe(digest(''));
    expect(exposure.suppliedTextSha256).toBe(digest(supplied!.lessonText));

    const boundary = { cwd: capture.cwd, denied: f.decision.protectedDirectory, schema: f.decision.expectedSchema };
    const route = { provider: 'codex', model: 'fixture-model', effort: 'high', source: 'default' } as const;
    for (const changed of [
        [...capture.args, '--sandbox', 'read-only'], [...capture.args, '-c', 'default_permissions="extra"'],
        [...capture.args, '-c', 'approval_policy="on-request"'], capture.args.slice(0, -1),
        capture.args.map(value => value === 'web_search="disabled"' ? 'web_search="live"' : value),
    ]) {
        expect(() => assertSourceReviewCommand('codex', changed, capture, boundary, schemaPath, route))
            .toThrow('differs from the qualified command');
    }
    writeFileSync(schemaPath, '{}');
    expect(() => assertSourceReviewCommand('codex', capture.args, capture, boundary, schemaPath, route))
        .toThrow('emitted source-review schema differs');
});

test.each([0, 1])('launches with an explicitly complete inventory for %s issues', async issueCount => {
    const f = fixture(issueCount);
    for (const issue of f.workState.issues) {
        expect(issue).toMatchObject({ destinations: [], expectedManifestEntries: [] });
    }
    await f.runSelected();
    expect(f.captures).toHaveLength(1);
});

test.each([
    ['destinations', 'missing'],
    ['destinations', 'substituted'],
    ['expectedManifestEntries', 'missing'],
    ['expectedManifestEntries', 'substituted'],
] as const)('refuses index inventory with %s %s and zero executes', async (field, change) => {
    const f = fixture();
    const row = f.workState.issues[1];
    const [first, ...rest] = row[field];
    expect(first).toBeDefined();
    row[field] = change === 'missing' ? rest : ['https://example.invalid/substituted/', ...rest];
    writeFileSync(f.decision.inventory, JSON.stringify(f.workState));
    await expect(f.runSelected()).rejects.toThrow('registered scope');
    expect(f.captures).toEqual([]);
});

test.each([
    ['retrievalFailure', true],
    ['ineligible', 'Synthetic supersession'],
    ['baselineIneligible', 'Synthetic baseline mismatch'],
] as const)('refuses changed or omitted %s with zero executes', async (field, changed) => {
    const f = fixture();
    const row = f.input.observations[0];
    Object.assign(row, { [field]: changed });
    await expect(f.runSelected()).rejects.toThrow('does not match the issue and original observation');
    Object.assign(row, { [field]: undefined });
    await expect(f.runSelected()).rejects.toThrow('comparison projection is incomplete or invalid');
    expect(f.captures).toEqual([]);
});

test('refuses a changed approval setting from the Codex argument builder', async () => {
    const f = fixture();
    const build = codex.codexArguments;
    vi.spyOn(codex, 'codexArguments').mockImplementation((...args) =>
        build(...args).map(arg => arg === 'approval_policy="never"' ? 'approval_policy="on-request"' : arg));
    await expect(f.runSelected()).rejects.toThrow('final native reader launch differs');
    expect(f.captures).toEqual([]);
});

test('refuses an extra option from the Codex notify argument builder', async () => {
    const f = fixture();
    const build = codexNotify.codexNotifyArguments;
    vi.spyOn(codexNotify, 'codexNotifyArguments').mockImplementation(program => [...build(program), '-c', 'sandbox_mode="read-only"']);
    await expect(f.runSelected()).rejects.toThrow('final native reader launch differs');
    expect(f.captures).toEqual([]);
});

test.each(['closed', 'other project', 'other repository', 'other role', 'other stage'] as const)('%s keeps the existing worker launch', async kind => {
    const f = fixture();
    if (kind === 'other project') f.store.project.id = 'other';
    if (kind === 'other repository') f.store.project.repository = 'fixture/other';
    const role = kind === 'other role' ? 'lead' : 'pm';
    const stage = kind === 'other stage' ? 'code-review' : f.options.stage;
    const existing: SourceReviewCapture[] = [];
    const current = new Agents(f.store, captureSourceReview(existing));
    const runtime = kind === 'closed' ? new Agents(f.store, captureSourceReview(f.captures)) : f.agents;
    await current.run(role, f.task(), SourceReviewSchema, { ...f.options, stage });
    await runtime.run(role, f.task(), SourceReviewSchema, { ...f.options, stage });
    const normalize = (capture: SourceReviewCapture) => JSON.stringify(capture)
        .replace(/sessions\/[0-9a-f-]{36}\//g, 'sessions/<worker>/');
    expect(normalize(f.captures[0])).toBe(normalize(existing[0]));
    expect(f.captures[0].args).toContain('approval_policy="on-request"');
    expect(f.captures[0].input).toContain('/api/sessions');
});

test.each([
    ['wrong request', (f: ReturnType<typeof fixture>) => { f.options.requestId = 'other'; }, /original read-only/],
    ['cross-run packet', (f: ReturnType<typeof fixture>) => { f.input.path = join(f.root, 'other.json'); }, /owning run/],
    ['changed packet digest', (f: ReturnType<typeof fixture>) => { f.run.sourceComparison!.sha256 = '0'.repeat(64); }, /cannot be verified/],
    ['wrong schema', (f: ReturnType<typeof fixture>) => { f.decision.expectedSchema = {}; }, /output schema differs/],
    ['partial issue coverage', (f: ReturnType<typeof fixture>) => {
        writeFileSync(f.decision.inventory, JSON.stringify({ ...f.workState, issues: f.workState.issues.slice(1) }));
    }, /verified issue set/],
    ['missing category', (f: ReturnType<typeof fixture>) => {
        const [{ closingPR: _omit, ...first }, ...rest] = f.workState.issues;
        writeFileSync(f.decision.inventory, JSON.stringify({ ...f.workState, issues: [first, ...rest] }));
    }, /incomplete or invalid/],
    ['data root', (f: ReturnType<typeof fixture>) => { f.decision.protectedDirectory = f.store.dataRoot; }, /overlaps worker inputs/],
    ['session directory', (f: ReturnType<typeof fixture>) => {
        f.decision.protectedDirectory = join(f.store.dataRoot, 'sessions');
        mkdirSync(f.decision.protectedDirectory, { recursive: true });
    }, /overlaps worker inputs/],
    ['inside owning run', (f: ReturnType<typeof fixture>) => {
        f.decision.protectedDirectory = join(f.options.artifactsRoot, 'private');
        mkdirSync(f.decision.protectedDirectory);
    }, /overlaps worker inputs/],
    ['symlinked protected root', (f: ReturnType<typeof fixture>) => {
        const link = join(f.store.dataRoot, 'symlink-root');
        symlinkSync(f.decision.protectedDirectory, link);
        f.decision.protectedDirectory = link;
    }, /canonical directory/],
] as const)('refuses %s with zero executes', async (_name, change, error) => {
    const f = fixture();
    change(f);
    await expect(f.runSelected()).rejects.toThrow(error);
    expect(f.captures).toEqual([]);
});

test('refuses a claim belonging to a different work kind', () => {
    const f = fixture();
    expect(() => qualifySourceReview(f.store, f.decision, f.options, f.task(),
        z.toJSONSchema(SourceReviewSchema, { target: 'draft-7' }),
        { work: { projectId: f.store.project.id, id: f.run.id, kind: 'delivery' } },
    )).toThrow('does not match its original read-only maintenance request');
    expect(f.captures).toEqual([]);
});
