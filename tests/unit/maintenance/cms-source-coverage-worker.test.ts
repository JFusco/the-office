import { afterEach, expect, test, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { GitHubMaintenance } from '../../../server/maintenance/maintenance';
import { publicMaintenance } from '../../../server/maintenance/public-maintenance';
import { Agents } from '../../../server/workers/agents';
import type { command } from '../../../server/workers/process';
import { CMS_COVERAGE_SOURCE } from '../../../src/contracts/cms-source-coverage';
import type { MaintenanceResult } from '../../../src/shared';
import { vendorFixture } from '../../fixtures/cms-vendor';
import { cleanupFakes } from '../delivery/support/fake-github';
import { nativeResult } from '../workers/bound-writer/fixtures';

afterEach(cleanupFakes);
const observationTime = new Date('2026-11-30T21:00:00.000Z');
const followUp: MaintenanceResult = { outcome: 'passed', approach: null, checks: [], summary: 'Prior follow-up', ledger: '', blocker: '', receipts: [], candidates: [] };
const blocked = { ...followUp, outcome: 'blocked', summary: 'A vendor observation remains open.', blocker: 'Missing release scan coverage.', findings: [] };

async function runVendor(response: Record<string, unknown>, prospective: boolean) {
    const fixture = vendorFixture();
    const { store } = fixture;
    const execute = vi.fn<typeof command>(async (program, args, options) => {
        if (program !== 'codex' || args[0] !== 'exec') throw new Error('Expected an isolated Codex worker');
        return nativeResult(response, options);
    });
    const writes = vi.fn<typeof command>(async () => { throw new Error('Unexpected provider access'); });
    const maintenance = new GitHubMaintenance(store, new Agents(store, execute), writes);
    const state = store.state.maintenance!;
    state.runs = [];
    const run = maintenance.request(true, observationTime);
    if (!prospective) delete run.cmsSourceCoverageMode;
    run.steps.push({ role: 'pm', stage: 'follow-up', result: followUp, at: observationTime.toISOString() });
    state.ledger = 'Prior follow-up';
    await maintenance.pump(run.id);
    expect(execute).toHaveBeenCalledTimes(1);
    expect(writes).not.toHaveBeenCalled();
    const [, args, options] = execute.mock.calls[0];
    const schema = JSON.parse(readFileSync(args[args.indexOf('--output-schema') + 1], 'utf8'));
    return { store, run, state, schema, prompt: String(options?.input) };
}

test('the marked weekly stage emits a strict nullable advisory code and saves the same ordinary blocked review', async () => {
    const { store, run, state, schema, prompt } = await runVendor({ ...blocked, sourceCoverageReport: CMS_COVERAGE_SOURCE.report }, true);
    expect(schema.$schema).toBe('http://json-schema.org/draft-07/schema#');
    expect(schema.required).toContain('sourceCoverageReport');
    expect(schema.additionalProperties).toBe(false);
    expect(schema.properties.sourceCoverageReport).toEqual({
        anyOf: [{ type: 'string', enum: [CMS_COVERAGE_SOURCE.report] }, { type: 'null' }],
    });
    expect(prompt).toContain('Advisory sourceCoverageReport');
    expect(prompt).toContain(CMS_COVERAGE_SOURCE.id);
    expect(prompt).toContain(CMS_COVERAGE_SOURCE.url);
    expect(prompt).toContain('flags gi and identityCapture 1');
    expect(prompt).toContain('direct HTTP 200 at that exact URL with no redirects');
    expect(prompt).toContain('Return null when any of this is unavailable, when redirect history is unknown, when the extractor differs');
    expect(prompt).toContain('Use only evidence already acquired in the ordinary vendor review. Do not fetch again');
    expect(run).toMatchObject({ status: 'blocked', stage: 'vendor-review', error: 'Error: Missing release scan coverage.', issueHandoff: { next: 0 } });
    expect(state).toMatchObject({ ledger: 'Prior follow-up', lastDaily: '', lastWeekly: '' });
    expect(run.steps[1].result).toEqual({ ...blocked, sourceCoverageReport: CMS_COVERAGE_SOURCE.report });
    const saved = publicMaintenance(store.project, store.state)!.cmsSourceCoverage;
    expect(saved?.contributions).toEqual([{ runId: run.id, observedAt: run.steps[1].at }]);
});

test('historical weekly dispatch still accepts its old schema, while a marked review can decline the report', async () => {
    const historical = await runVendor(blocked, false);
    expect(historical.schema.properties).not.toHaveProperty('sourceCoverageReport');
    expect(historical.prompt).not.toContain('Advisory sourceCoverageReport');
    expect(historical.run.steps[1].result).toEqual(blocked);

    const current = await runVendor({ ...blocked, sourceCoverageReport: null }, true);
    expect(current.run.steps[1].result).toEqual({ ...blocked, sourceCoverageReport: null });
    expect(publicMaintenance(current.store.project, current.store.state)?.cmsSourceCoverage).toBeUndefined();
});

test.each([{}, { sourceCoverageReport: 'other-source' }, { sourceCoverageReport: { owner: 'claim' } }])(
    'marked worker rejects a missing or unsupported advisory result (%j)', async report => {
        const { run, schema } = await runVendor({ ...blocked, ...report }, true);
        expect(schema.required).toContain('sourceCoverageReport');
        expect(run.status).toBe('blocked');
        expect(run.error).toContain('sourceCoverageReport');
        expect(run.steps).toHaveLength(1);
    },
);
