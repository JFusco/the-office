import { fakeGitHub } from '../unit/delivery/support/fake-github';
import { GitHubMaintenance } from '../../server/maintenance/maintenance';
import type { command } from '../../server/workers/process';
import type { MaintenanceRun } from '../../src/shared';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

export const finding = { issue: 0, sourceId: 'vendor.fields', sourceUrl: 'https://example.org/fields', locator: 'Validation',
    passage: 'Fields support length limits.', profile: 'sources/profiles/cms.json', change: 'Describe field length limits.',
    checks: ['pnpm run verify:ci'], lockDecision: 'Review the observation against the cited passage.', title: '[Task] Describe field limits', labels: ['documentation'] };

export function vendorFixture(options?: Parameters<typeof fakeGitHub>[1]) {
    const f = fakeGitHub(5, options);
    const dir = resolve(f.store.dataRoot, 'handover');
    mkdirSync(dir, { recursive: true });
    writeFileSync(resolve(dir, 'policies.json'), '[]');
    let posts = 0;
    const hooks = { afterPost() {} };
    const execute: typeof command = async (program, args, opts) => {
        if (args[1]?.includes('/labels/')) return JSON.stringify({ name: 'documentation' });
        if (args[1]?.endsWith('/issues') && args.includes('POST')) {
            ++posts;
            const data = JSON.parse(String(opts?.input));
            Object.assign(f.state.issue, data, { labels: data.labels.map((name: string) => ({ name })), node_id: 'issue-node-5', user: { login: 'JFusco' } });
            hooks.afterPost();
            return JSON.stringify(f.state.issue);
        }
        return f.execute(program, args, opts);
    };
    const run: MaintenanceRun = { id: 'cms-week', status: 'working', stage: 'issue-handoff', weekly: true,
        requestedAt: '2026-12-01', startedAt: '2026-12-01', endedAt: '', error: '', steps: [], issueHandoff: { next: 0 } };
    const review = { outcome: 'passed' as const, summary: 'Vendor review', ledger: '', receipts: [], candidates: [], blocker: '', findings: [finding] };
    const empty = { ...review, findings: [] };
    run.steps.push({ role: 'pm', stage: 'follow-up', at: '', result: empty }, { role: 'pm', stage: 'vendor-review', at: '', result: review });
    f.store.state.maintenance = { lastDaily: '', lastWeekly: '', ledger: '', runs: [run] };
    const maintenance = new GitHubMaintenance(f.store, f.engine.agents, execute);
    return { ...f, execute, hooks, run, review, maintenance, posts: () => posts };
}
