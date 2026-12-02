import { afterEach, expect, test, vi } from 'vitest';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { Store } from '../../../server/store/store';
import { GitHubMaintenance } from '../../../server/maintenance/maintenance';
import { projectById } from '../../../server/office/projects';
import { Agents } from '../../../server/workers/agents';
import type { command } from '../../../server/workers/process';
import { nativeResult } from '../workers/bound-writer/fixtures';

const cleanup: (() => void)[] = [];
afterEach(() => cleanup.splice(0).forEach(fn => fn()));
const passed = { outcome: 'passed', approach: null, checks: [], summary: 'Follow-up read back.', ledger: 'Retained follow-up ledger.', blocker: '', receipts: [], candidates: [] };
const finding = { issue: 0, sourceId: 'vendor', sourceUrl: 'https://example.org/docs', profile: 'blocks', locator: 'fields', passage: 'New type', change: 'Document new type', checks: ['Verify'], lockDecision: 'Review lock', title: '[Task] Document blocks', labels: ['documentation'] };

function weeklyRun(vendorReview: Record<string, unknown>, execute?: typeof command) {
    const root = mkdtempSync(resolve(tmpdir(), 'office-vendor-partial-'));
    const store = new Store(':memory:', { ...projectById('cms-field-vocabulary'), repo: root }, root);
    cleanup.push(() => { store.close(); rmSync(root, { recursive: true, force: true }); });
    store.state.paused = false;
    mkdirSync(resolve(store.dataRoot, 'handover'), { recursive: true });
    writeFileSync(resolve(store.dataRoot, 'handover', 'policies.json'), JSON.stringify([{ id: 'synthetic', prompt: 'Synthetic policy', memory: '' }]));
    const run = { id: 'weekly', requestedAt: '2026-11-06T20:00:00Z', startedAt: '', endedAt: '', status: 'queued', weekly: true, stage: 'follow-up', error: '', steps: [{ role: 'pm', stage: 'follow-up', at: '2026-11-06T20:01:00Z', result: passed }] } as any;
    store.state.maintenance = { runs: [run], lastDaily: '', lastWeekly: '', ledger: 'Retained follow-up ledger.' };
    const stages: string[] = [];
    const agents: any = { active: new Set(), run: async (_role: string, _task: string, _schema: unknown, opts: { stage: string }) => {
        stages.push(opts.stage);
        if (opts.stage === 'vendor-review') return { findings: [], ...structuredClone(vendorReview) };
        throw new Error(`synthetic stop at ${opts.stage}`);
    } };
    const handoff = vi.fn<typeof command>(async () => { throw new Error('Synthetic issue inventory unavailable'); });
    const maintenance = new GitHubMaintenance(store, execute ? new Agents(store, execute) : agents, handoff);
    return { store, run, stages, maintenance, handoff };
}

async function workerReview(candidate: Record<string, unknown>) {
    const response = { ...passed, findings: [candidate] };
    const execute = vi.fn<typeof command>(async (program, args, opts) => {
        if (program !== 'codex' || args[0] !== 'exec') throw new Error(`Unexpected command: ${program} ${args[0]}`);
        return nativeResult(response, opts);
    });
    const { store, run, maintenance, handoff } = weeklyRun(response, execute);
    await maintenance.pump(run.id);

    expect(execute).toHaveBeenCalledExactlyOnceWith('codex', expect.arrayContaining(['exec', '--output-schema']), expect.anything());
    expect(handoff).not.toHaveBeenCalled();
    const [, args] = execute.mock.calls[0];
    const schema = JSON.parse(readFileSync(args[args.indexOf('--output-schema') + 1], 'utf8'));
    const result = execute.mock.results[0];
    if (result.type !== 'return') throw new Error('Expected the Codex mock to return output');
    const events = (await result.value).split('\n').map(line => JSON.parse(line));
    const message = events.find(event => event.type === 'item.completed' && event.item.type === 'agent_message');
    expect(JSON.parse(message.item.text)).toEqual(response);
    return { run, itemSchema: schema.properties.findings.items, resultPath: resolve(store.dataRoot, 'runs', run.id, '2-vendor-review.json') };
}

test.each([
    ['clean', finding.sourceUrl],
    ['with surrounding whitespace and an embedded tab', '  https://exa\tmple.org/docs  '],
])('Codex receives a required plain string and Office saves a URL %s', async (_label, sourceUrl) => {
    const { run, itemSchema, resultPath } = await workerReview({ ...finding, sourceUrl });
    expect(itemSchema.properties.sourceUrl).toEqual({ type: 'string' });
    expect(itemSchema.required).toContain('sourceUrl');
    expect(run.status, run.error).toBe('queued');
    expect(run.error).toBe('');
    expect(run.steps.map((step: { stage: string }) => step.stage)).toEqual(['follow-up', 'vendor-review']);
    expect(run.steps[1].result.findings).toEqual([finding]);
    expect(JSON.parse(readFileSync(resultPath, 'utf8')).findings).toEqual([finding]);
});

const { sourceUrl: _sourceUrl, ...findingWithoutUrl } = finding;
test.each([
    ['malformed', { ...finding, sourceUrl: 'not a URL' }, 'invalid_format'],
    ['missing', findingWithoutUrl, 'invalid_type'],
])('Office blocks a %s source URL before saving the vendor review', async (_label, candidate, code) => {
    const { run, resultPath } = await workerReview(candidate);
    expect(run.status).toBe('blocked');
    expect(run.stage).toBe('vendor-review');
    expect(JSON.parse(run.error)).toEqual([
        expect.objectContaining({ path: ['findings', 0, 'sourceUrl'], code }),
    ]);
    expect(run.steps.map((step: { stage: string }) => step.stage)).toEqual(['follow-up']);
    expect(existsSync(resultPath)).toBe(false);
});

test('a blocked vendor review with candidates persists, yields to the scheduler, then hands the saved finding to the Office', async () => {
    const { store, run, stages, maintenance } = weeklyRun({ ...passed, outcome: 'blocked', ledger: '', blocker: 'Retrieve the November 4 description.', findings: [finding] });
    await maintenance.pump(run.id);
    expect(run.status).toBe('queued');
    expect(run.error).toBe('');
    expect(run.steps.map((s: any) => s.stage)).toEqual(['follow-up', 'vendor-review']);
    expect(store.state.maintenance!.ledger).toMatch(/^Retained follow-up ledger\.\nOPEN OBSERVATION \(vendor-review \d{4}-\d{2}-\d{2}, retained, not blocking\): Retrieve the November 4 description\.$/);
    await maintenance.pump(run.id);
    expect(stages).toEqual(['vendor-review']);
    expect(run.status).toBe('blocked');
    expect(run.error).toContain('Synthetic issue inventory unavailable');
    expect(store.state.maintenance!.lastWeekly).toBe('');
});

test('a blocked vendor review without candidates still stops the run', async () => {
    const { store, run, stages, maintenance } = weeklyRun({ ...passed, outcome: 'blocked', blocker: 'Missing scan evidence.', candidates: [] });
    await maintenance.pump(run.id);
    expect(stages).toEqual(['vendor-review']);
    expect(run.status).toBe('blocked');
    expect(run.error).toContain('Missing scan evidence.');
    expect(store.state.maintenance!.ledger).toBe('Retained follow-up ledger.');
});

test('a blocked vendor review that reports a write receipt is never treated as partial', async () => {
    const { run, stages, maintenance } = weeklyRun({ ...passed, outcome: 'blocked', blocker: 'Unexpected write.', findings: [finding], receipts: [{ id: 'w', action: 'issue-comment', target: 'x', verified: true, uncertain: false, detail: '' }] });
    await maintenance.pump(run.id);
    expect(stages).toEqual(['vendor-review']);
    expect(run.status).toBe('blocked');
});

test('a passed vendor review with zero candidates that records a rotated entry completes the weekly run', async () => {
    const ledger = 'Retained follow-up ledger.\nRotated upstream (unverifiable, no profile impact claimed): November 4 "Manage entries directly from the Visual Builder form panel".';
    const { store, run, stages, maintenance } = weeklyRun({ ...passed, summary: 'No evidenced changes; one rotated entry recorded.', ledger, candidates: [] });
    await maintenance.pump(run.id);
    expect(run.status).toBe('queued');
    expect(store.state.maintenance!.ledger).toBe(ledger);
    await maintenance.pump(run.id);
    expect(stages).toEqual(['vendor-review']);
    expect(run.status).toBe('completed');
    expect(run.stage).toBe('complete');
    expect(store.state.maintenance!.lastWeekly).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(store.state.maintenance!.lastDaily).toBe(store.state.maintenance!.lastWeekly);
});
