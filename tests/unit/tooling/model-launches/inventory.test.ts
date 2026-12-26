import { readFileSync } from 'node:fs';
import { basename, extname } from 'node:path';
import { expect, it } from 'vitest';
import { inventory, matches, reconcile, type Entry } from '../../../../scripts/model-launches/inventory.ts';
import { compare } from '../../../../scripts/model-launches/compare.ts';
import { discover } from '../../../../scripts/model-launches/discover.ts';
import { workerProfile } from '../../../../server/workers/worker-profiles.ts';

const entries = inventory();

type ExpectedRoute = readonly [trigger: string, executable: string, profile: string];
type RouteSite = Pick<Entry, 'file' | 'kind' | 'key' | 'family'>;
const selectedWorker = ['codex|claude', 'by-stage-and-access'] as const;

// Source fingerprints select exceptions to the shared rules. None of the route
// values being checked are used to select an expectation.
const routeCases: readonly (readonly [file: string, kind: string, key: string, expectedFamily: Entry['family'], ...route: ExpectedRoute])[] = [
    ['scripts/model-launches/sources.ts', 'process', '16fb716b665fb62f', 'support', 'audit-source-scan', 'git', 'host-working-tree'],
    ['scripts/model-launches/trace.ts', 'process', '635db4ff7a84197e', 'support', 'trace-project-init', 'git', 'disposable-git-project'],
    ['scripts/model-launches/trace.ts', 'process', 'bad250a4797c7ed3', 'fixture', 'trace-sandbox-launch', 'sandbox-exec', 'offline'],
    ['scripts/qualify-source-review.py', 'foreign', 'ddaeaba9ba32c181', 'qualification', 'qualify-source-review', 'python3+codex', 'restricted-reader'],
    ['scripts/qualify-source-review.ts', 'worker', 'pm/selected/selected/7190d7c556d245eb', 'qualification-capture', 'source-review-capture', 'codex-capture', 'restricted-reader'],
    ['scripts/qualify-source-review.ts', 'process', 'ff7b6ba1775fb22c', 'support', 'qualification-revision', 'git', 'candidate-revision'],
    ['scripts/qualify-source-review.ts', 'process', 'aa6aeb2b87e5966f', 'qualification', 'qualify-source-review', 'python3+codex', 'restricted-reader'],
    ['server/delivery/attempts/quota/reconcile.ts', 'process', '6b61a70b82c77613', 'probe', 'quota-login', 'codex', 'login-status'],
    ['server/delivery/closeout/successor-publication/npm-proof.ts', 'process', '79337df4925bf2bc', 'support', 'npm-proof', 'HTTP', 'non-model'],
    ['server/delivery/pipeline/github-delivery.ts', 'worker', 'selected/selected/selected/af77a269c771a7a0/2d09d492b97dc127', 'worker', 'github-delivery/ordinary', ...selectedWorker],
    ['server/delivery/recovery/implementation/activation-recovery.ts', 'worker', 'selected/selected/read/b50c56fbb68ce45f/559ecb74b1c6c162', 'worker', 'activation-recovery/ordinary', 'codex|claude', 'reader'],
    ['server/delivery/recovery/qa-case/reconcile.ts', 'worker', 'qa/selected/read/6cae6eb846838486', 'worker', 'reconcile/ordinary', 'codex', 'reader'],
    ['server/delivery/recovery/repair-diagnosis/reconcile-diagnosis.ts', 'worker', 'lead/selected/read/665a8605784cdb45', 'worker', 'reconcile-diagnosis/ordinary', 'codex', 'reader'],
    ['server/delivery/repairs/queue-repairs.ts', 'worker', 'pm/ci-recovery/selected/a57ac096b047d710', 'worker', 'ci-recovery/ordinary', 'codex', 'reader|github-native'],
    ['server/delivery/repairs/workflow-log/executable-acl.ts', 'process', '7824ef530febbcd6', 'support', 'executable-acl', 'ruby', 'non-model'],
    ['server/features/review-evidence.ts', 'process', '708eb7dd36fcf9e3', 'support', 'review-evidence', 'python3', 'non-model'],
    ['server/features/review-run.ts', 'process', 'cdeb1f670774a9d7', 'review', 'start-plan', 'python+review_cli', 'external-review'],
    ['server/features/review-run.ts', 'process', '714a8333ce4ea7d2', 'review', 'review-action', 'python+review_cli', 'external-review'],
    ['server/features/review-run.ts', 'process', '8a2171a2109337fb', 'review', 'review-step', 'python+review_cli', 'external-review'],
    ['server/features/workflow.ts', 'worker', 'developer/selected/selected/45a6cd2fc45ba888/daec9995102da5c5', 'worker', 'feature-plan/ordinary', 'claude', 'reader'],
    ['server/features/workflow.ts', 'worker', 'analyst/selected/selected/19372d4540e9c017/daec9995102da5c5', 'worker', 'feature-discovery/ordinary', 'codex', 'reader'],
    ['server/github/metered-runner.ts', 'policy', '196cb5750950f822', 'dispatch', 'metered-runner', 'caller-selected', 'forwarded'],
    ['server/initiative/schedule.ts', 'worker', 'selected/selected/selected/b2051d0e15ac1223', 'discussion', 'initiative-turn', 'codex|claude', 'reader'],
    ['server/jira-azure/qa/continue-access-only-plan.ts', 'process', 'e7a77e8fe419cb5b', 'batch', 'qa-run-next', 'python3+qa_harness', 'external-qa'],
    ['server/knowledge/brain/harper-transport.ts', 'process', '3057baacf1033886', 'brain', 'harper-inbox', 'node+brain', 'submit-or-status'],
    ['server/maintenance/maintenance.ts', 'worker', 'selected/selected/selected/2a02edbb33740f4c', 'worker', 'maintenance/ordinary', ...selectedWorker],
    ['server/maintenance/pre-tool-command-inventory.ts', 'process', 'a237e0226ec33c5f', 'support', 'pre-tool-command-inventory', 'python3', 'non-model'],
    ['server/office/http/project-code-graph.ts', 'process', '3201b5e0de29e3a6', 'support', 'project-code-graph', 'git', 'local-or-service-operation'],
    ['server/office/provider-status.ts', 'process', '0041074af4118ef2', 'probe', 'service-status', 'curl', 'public-status'],
    ['server/office/service-health.ts', 'process', 'a951e3e2ad1ab968', 'probe', 'health', 'codex|claude|service-cli', 'status'],
    ['server/scheduling/scheduled-work.ts', 'worker', 'it/selected/selected/9585552f312490f0', 'worker', 'IT-investigation/ordinary', 'codex', 'by-stage-and-access'],
    ['server/scheduling/scheduled-work.ts', 'worker', 'knowledge/selected/selected/089f7caca62b50d5', 'worker', 'retrospective-or-rollup/ordinary', 'codex', 'by-stage-and-access'],
    ['server/workers/agents.ts', 'worker', 'selected/selected/selected/f629c52361038793/7da6ded3e5f4961b', 'worker', 'schema-forward/ordinary', ...selectedWorker],
    ['server/workers/agents.ts', 'worker', 'selected/selected/selected/f629c52361038793/03ee4db355cd5cde', 'worker', 'result-forward/ordinary', ...selectedWorker],
    ['server/workers/agents.ts', 'worker', 'selected/selected/selected/afc01c99009e594d', 'worker', 'followup/ordinary', ...selectedWorker],
    ['server/workers/agents.ts', 'worker', 'selected/selected/selected/b99af36077ae5733', 'worker', 'ticket-or-continuation/ordinary', ...selectedWorker],
    ['server/workers/bound-codex.ts', 'adapter', 'boundCodexArguments/c5def357d79b48fb', 'worker', 'github-implement/substitute', 'codex', 'github-native'],
    ['server/workers/bound-codex.ts', 'process', 'a966aacc427aafa0', 'probe', 'inventory', 'codex', 'mcp-list'],
    ['server/workers/claude.ts', 'adapter', 'claudeArguments/0ffc6019279b9a7e', 'worker', 'github-implement/ordinary', 'claude', 'github-native'],
    ['server/workers/claude.ts', 'adapter', 'b144a25d6b1409b5', 'worker', 'github-implement/resume', 'claude', 'github-native'],
    ['server/workers/claude.ts', 'adapter', 'claudeDiscussionArguments/87eaab1cc87c32a8', 'discussion', 'discussion/discussion', 'claude', 'reader'],
    ['server/workers/codex.ts', 'adapter', 'codexArguments/e9d52370d293589b', 'worker', 'plan-review/ordinary', 'codex', 'reader'],
    ['server/workers/codex.ts', 'adapter', '13182379dcb736d4', 'worker', 'vendor-review/restricted', 'codex', 'reader'],
    ['server/workers/codex.ts', 'adapter', 'codexDiscussionArguments/98a4aa9e1cea5b82', 'discussion', 'discussion/discussion', 'codex', 'reader'],
    ['server/workers/quota/account.ts', 'process', '326d201b8e2ab38f', 'probe', 'quota-login', 'claude', 'auth-status'],
    ['server/workers/session-bridge.ts', 'network', '39a6e11ec083d150', 'probe', 'session-list', 'unix-socket', 'metadata'],
    ['server/workers/session-bridge.ts', 'process', '028f4c177923ca8b', 'probe', 'active-agents', 'claude', 'agents-list'],
    ['server/workers/session-context-clone.ts', 'process', '925448f65b9bd106', 'support', 'session-context-clone', 'python3', 'non-model'],
    ['server/workers/worker-profiles.ts', 'adapter', '4c411c53853f6919', 'worker', 'brain-maintenance/ordinary', 'codex', 'brain-native'],
    ['server/workers/worker-profiles.ts', 'adapter', '8fe34584c765bc2c', 'worker', 'slack-send/ordinary', 'codex', 'slack-native'],
    ['server/workers/worker-profiles.ts', 'adapter', '7893b73159f10c40', 'worker', 'transition/ordinary', 'codex', 'jira-native'],
    ['server/workers/worker-profiles.ts', 'adapter', '06c5e5249bec7f2c', 'worker', 'qa/ordinary', 'codex', 'qa-native'],
    ['server/workers/subscription/admit.ts', 'process', '63a0a2c5927d1965', 'manual-status', 'manual-auth', 'codex|claude', 'login-status'],
    ['server/workers/subscription/admit.ts', 'process', '049f9b3a7219629e', 'manual', 'manual-subscription', 'codex|claude', 'tool-free'],
    ['server/workers/subscription/boundary.ts', 'provider', '99aa55591f5113e1', 'manual-policy', 'manual-preferences', 'codex|claude', 'managed-policy'],
    ['server/workers/subscription/request.ts', 'provider', '0a4f46574eb0e9c2', 'manual-policy', 'manual-selection', 'codex', 'tool-free'],
    ['server/workers/subscription/result.ts', 'provider', 'c5e44dd7434146af', 'manual-policy', 'manual-limit', 'codex', 'refusal'],
    ['server/workers/subscription/review/recovery-revision.ts', 'process', '8d27474083757378', 'support', 'recovery-revision', 'git', 'candidate-revision'],
    ['server/workers/worker-runtime.ts', 'process', '74abab08806df02b', 'probe', 'policy', 'python3', 'model-policy'],
    ['server/workers/worker-runtime.ts', 'process', 'e709d5ed4d6054ba', 'probe', 'quota-login', 'codex', 'login-status'],
    ['server/workers/worker-runtime.ts', 'process', '779407a36333b4b1/092b1735ebd62627', 'worker', 'worker-launch', ...selectedWorker],
];

function expectedRoute({ file, kind, key, family }: RouteSite): ExpectedRoute {
    const specific = routeCases.find(([path, type, fingerprint]) => file === path && kind === type && key === fingerprint);
    if (specific) {
        const [, , , expectedFamily, ...route] = specific;
        if (family !== expectedFamily) throw Error('Unexpected family for ' + file + ' ' + key);
        return route;
    }
    const extension = extname(file);
    const name = basename(file, extension);
    if (family === 'automation' && kind === 'entry') return [name, 'shell-or-package', 'automation'];
    if (family === 'transport' && kind === 'transport') return [name, 'child_process', 'import'];
    if (family === 'delegated' && kind === 'process') return [name, 'project-or-build-tool', 'external'];
    if (family === 'brain' && kind === 'process') return [name, 'node+brain', 'read-status-or-knowledge'];
    if (family === 'dispatch' && kind === 'process') return [name, 'caller-selected', 'forwarded'];
    if (family === 'policy' && (kind === 'policy' || kind === 'selector')) return [name, ...selectedWorker];
    if (family === 'review' && kind === 'policy') return ['review-installation', 'python+review_cli', 'external-review'];
    if (family === 'fixture' && /^(process|selector|transport)$/.test(kind)
        && /^scripts\/model-launches\/(?:exercise|isolation|observe|stub)\.cjs$/.test(file))
        return [name, 'sandbox-fixture', 'offline'];
    if (family === 'support') {
        if (kind === 'network') return [name, 'HTTP', 'non-model'];
        if (kind === 'foreign' && extension === '.py') return [name, 'python3', 'non-model'];
        if (kind === 'foreign' && extension === '.rb') return [name, 'ruby', 'non-model'];
        if (kind === 'process' || kind === 'selector') return [name, 'non-model', 'local-or-service-operation'];
    }
    if (family === 'worker' && kind === 'worker') {
        const [role, stage, access] = key.split('/');
        const executable = role === 'developer' ? 'claude' : 'codex';
        if (file === 'server/workers/agents.ts' && /^(conversation|conversation-readback)$/.test(stage) && access === 'selected')
            return [stage + '/ordinary', role === 'selected' ? 'codex|claude' : executable, 'by-stage-and-access'];
        if (/^(developer|lead|pm|qa|it|cto|knowledge|analyst)$/.test(role) && stage !== 'selected' && /^(read|default)$/.test(access))
            return [stage + '/ordinary', executable, workerProfile(stage, access === 'read').name];
    }
    throw Error('Missing expected route for ' + [file, kind, key, family].join(' '));
}

it.each(entries)('checks the reviewed route for $file $kind $key', row => {
    const [trigger, executable, profile] = expectedRoute(row);
    const expected = { trigger, executable, profile };
    expect(row).toMatchObject(expected);
    expect(matches(row, expected)).toBe(true);
    expect(matches(row, { ...expected, trigger: 'unregistered/ordinary' })).toBe(false);
    expect(matches(row, { ...expected, executable: 'unreviewed-destination' })).toBe(false);
    expect(matches(row, { ...expected, profile: 'unreviewed-profile' })).toBe(false);
});

it('refuses duplicate, removed and reclassified dynamic destinations', () => {
    const site = discover('run.ts', 'spawn(selected, args)')[0];
    const entry = { ...entries[0], ...site };
    expect(reconcile([site], [entry]).rows[0]).toMatchObject({ approved: false, suggestionOrigin: 'unverified' });
    expect(reconcile([site, site], [entry]).ok).toBe(false);
    expect(reconcile([], [entry]).ok).toBe(false);
    expect(reconcile(discover('run.ts', 'spawn(other, args)'), [entry]).ok).toBe(false);
    expect(() => inventory('run.ts\tprocess\tkey\tworker\tstartup\tunknown\treader')).toThrow();
});

it('keeps distinct forwarding triggers attached to their source lines in either registration order', () => {
    const sites = discover('forward.ts', [
        'function forwardSchema(role, opts) { return runtime.run(role, task, schema, opts) }',
        'function forwardResult(role, opts) { return runtime.run(role, task, schema, opts) }',
    ].join('\n'));
    expect(sites.map(site => site.kind)).toEqual(['worker', 'worker']);
    const registered: Entry[] = [
        { ...sites[0], family: 'worker', trigger: 'schema-forward/ordinary', executable: 'codex|claude', profile: 'by-stage-and-access' },
        { ...sites[1], family: 'worker', trigger: 'result-forward/ordinary', executable: 'codex|claude', profile: 'by-stage-and-access' },
    ];

    for (const order of [registered, [...registered].reverse()]) {
        const result = reconcile(sites, order);
        expect(result.ok).toBe(true);
        expect(result.rows.map(({ line, trigger }) => [line, trigger]))
            .toEqual([[1, 'schema-forward/ordinary'], [2, 'result-forward/ordinary']]);
    }
    expect(reconcile([sites[0]], registered)).toMatchObject({ ok: false, unmapped: [], stale: [registered[1]] });
    expect(reconcile([...sites, sites[1]], registered)).toMatchObject({ ok: false, unmapped: [sites[1]], stale: [] });
});

it('rejects conflicting classifications for an indistinguishable source identity', () => {
    const sites = discover('forward.ts', 'spawn(choice)\nspawn(choice)');
    const entry: Entry = { ...sites[0], family: 'fixture', trigger: 'startup', executable: 'synthetic', profile: 'offline' };
    const conflict = { ...entry, trigger: 'shutdown' };
    expect(reconcile(sites, [entry, entry]).ok).toBe(true);
    for (const order of [[entry, conflict], [conflict, entry]]) {
        expect(reconcile(sites, order)).toEqual({ ok: false, rows: [], unmapped: sites, stale: order });
    }
});

it('classifies the model subprocess at the worker runtime dispatch', () => {
    const site = { file: 'server/workers/worker-runtime.ts', kind: 'process', key: '779407a36333b4b1/092b1735ebd62627', line: 271 };
    expect(reconcile([site], entries).rows[0]).toMatchObject({
        family: 'worker', trigger: 'worker-launch', executable: 'codex|claude', profile: 'by-stage-and-access',
        environment: 'service process plus launch overrides', endpoint: 'native CLI configuration, unverified',
        fallback: 'developer binding only after quota and proof checks', stop: 'refusal, budget, cancellation or invalid result',
    });
});

it('reports local operator context and no fallback for manual policy sites', () => {
    const routes = entries.filter(row => row.family === 'manual-policy');
    const { rows } = reconcile(routes.map(row => ({ ...row, line: 1 })), routes);
    expect(rows).toHaveLength(3);
    for (const row of rows) expect(row).toMatchObject({
        account: 'local operator, native login and spending check at startup',
        environment: 'fixed replacement environment in a disposable directory',
        endpoint: 'selection only',
        fallback: 'none',
    });
});

it('checks the GitHub runner source against the reviewed dispatch policy', () => {
    const file = 'server/github/metered-runner.ts';
    const source = readFileSync(new URL('../../../../' + file, import.meta.url), 'utf8');
    const reviewed = entries.filter(row => row.file === file);
    const current = reconcile(discover(file, source), reviewed);
    expect(current.ok).toBe(true);
    expect(current.rows).toContainEqual(expect.objectContaining({
        kind: 'policy', family: 'dispatch', executable: 'caller-selected', profile: 'forwarded',
    }));

    const edited = reconcile(discover(file, source + '\n// unreviewed edit'), reviewed);
    expect(edited.ok).toBe(false);
    expect(edited.unmapped).toContainEqual(expect.objectContaining({ file, kind: 'policy' }));
    expect(edited.stale).toContainEqual(expect.objectContaining({ file, kind: 'policy' }));
});

it.each([
    ['server/github/metered-runner.ts', 'policy', '196cb5750950f822'],
    ['server/workers/process.ts', 'process', '6cb5f56fa832754c'],
    ['server/workers/spawn-command.ts', 'process', 'cfd6ec5ad9239fc1'],
])('reports command dispatch metadata for %s', (file, kind, key) => {
    expect(reconcile([{ file, kind, key, line: 1 }], entries).rows[0]).toMatchObject({
        family: 'dispatch', environment: 'caller-selected command options (inherit, extend or replace)',
        endpoint: 'caller-selected command, destination unverified',
        fallback: 'no dispatcher-level model fallback', stop: 'command failure, cancellation or timeout',
    });
});

it.each([
    ['scripts/ci/unit-test-scope.mjs', 'c63748786e40ac25', 'invoking user or automation', 'caller controlled'],
    ['scripts/graphify/refresh.cjs', '7320b346064f2cd8', 'invoking user or automation', 'caller controlled'],
    ['server/delivery/candidate/install-dependencies.ts', '80c1d2b10e062fb3',
        'Office service user, sign-in and billing unverified', 'Office command options'],
])('reports delegated process context for %s', (file, key, account, environment) => {
    expect(reconcile([{ file, kind: 'process', key, line: 1 }], entries).rows[0]).toMatchObject({
        family: 'delegated', account, environment, endpoint: 'delegated, descendants and destination unknown',
    });
});

it.each([
    ['scripts/model-launches/discover.ts', 'selector', 'fc0db93459d03224', 'support', 'discover', 'non-model', 'local-or-service-operation', 'caller controlled', 'no model request identified'],
    ['scripts/model-launches/sources.ts', 'transport', 'import',
        'transport', 'sources', 'child_process', 'import', 'caller controlled', 'no model request identified'],
    ['scripts/model-launches/sources.ts', 'process', '16fb716b665fb62f',
        'support', 'audit-source-scan', 'git', 'host-working-tree', 'caller controlled', 'no model request identified'],
    ['scripts/model-launches/trace.ts', 'process', '635db4ff7a84197e',
        'support', 'trace-project-init', 'git', 'disposable-git-project', 'caller controlled', 'no model request identified'],
    ['scripts/model-launches/trace.ts', 'process', 'bad250a4797c7ed3',
        'fixture', 'trace-sandbox-launch', 'sandbox-exec', 'offline', 'clean sandbox for adapters', 'local only'],
    ['scripts/qualify-source-review.ts', 'transport', 'import',
        'transport', 'qualify-source-review', 'child_process', 'import', 'caller controlled', 'no model request identified'],
    ['scripts/qualify-source-review.ts', 'worker', 'pm/selected/selected/7190d7c556d245eb',
        'qualification-capture', 'source-review-capture', 'codex-capture', 'restricted-reader',
        'disposable qualification home', 'no model request identified'],
    ['scripts/qualify-source-review.ts', 'process', 'ff7b6ba1775fb22c',
        'support', 'qualification-revision', 'git', 'candidate-revision', 'caller controlled', 'no model request identified'],
    ['scripts/qualify-source-review.ts', 'process', 'aa6aeb2b87e5966f',
        'qualification', 'qualify-source-review', 'python3+codex', 'restricted-reader',
        'disposable qualification home', 'loopback simulation'],
])('classifies %s %s %s', (file, kind, key, family, trigger, executable, profile, environment, endpoint) => {
    expect(reconcile([{ file, kind, key, line: 1 }], entries).rows[0]).toMatchObject({
        family, trigger, executable, profile, environment, endpoint,
    });
});

it('checks both the adapter report and the independently observed subprocess sequence', () => {
    const calls = [
        'plan-review/ordinary/codex/reader', 'github-implement/ordinary/claude/github-native',
        'github-implement/resume/claude/github-native', 'inventory', 'github-implement/substitute/codex/github-native',
        'discussion/discussion/claude/reader', 'discussion/discussion/codex/reader', 'vendor-review/restricted/codex/reader',
        'brain-maintenance/ordinary/codex/brain-native', 'policy', 'qa/ordinary/codex/qa-native',
        'slack-send/ordinary/codex/slack-native', 'transition/ordinary/codex/jira-native',
    ];
    const observed = ['codex','claude','claude','codex','claude','codex','codex','codex','codex','codex','codex'];
    const { nativeStubs, injected, matched, adapterIndices } = compare(entries, { calls, observed });
    const mapped = adapterIndices.map(i => entries[i]);
    expect(new Set(adapterIndices).size).toBe(11);
    expect(mapped.every(row => row.kind === 'adapter')).toBe(true);
    expect(mapped.map(row => [row.trigger, row.executable, row.profile].join('/'))).toEqual(calls.filter(call => call.includes('/')));
    expect({ nativeStubs, injected }).toEqual({ nativeStubs: 11, injected: 2 });
    const sampled = entries.filter((_, index) => matched[index]);
    expect(sampled).toHaveLength(12);
    expect(sampled).toEqual(expect.arrayContaining([
        expect.objectContaining({ file: 'server/workers/codex.ts', kind: 'adapter', trigger: 'plan-review/ordinary' }),
        expect.objectContaining({ file: 'server/workers/worker-profiles.ts', kind: 'adapter', trigger: 'brain-maintenance/ordinary' }),
        expect.objectContaining({ file: 'server/workers/worker-profiles.ts', kind: 'adapter', trigger: 'slack-send/ordinary' }),
        expect.objectContaining({ file: 'server/workers/worker-profiles.ts', kind: 'adapter', trigger: 'transition/ordinary' }),
        expect.objectContaining({ file: 'server/workers/bound-codex.ts', kind: 'process', trigger: 'inventory' }),
    ]));
    const callers = [
        'c791dc1d6f4de8ff', 'b1342369943614cb', '86dbba430b5a07f4', '4a604112fc539f6f', '74abab08806df02b',
    ];
    for (const key of callers) {
        const index = entries.findIndex(row => row.key.split('/').at(-1) === key);
        expect(matched[index]).toBe(false);
        expect(() => compare(entries.filter((_, i) => i !== index), { calls, observed })).toThrow('Source and trace disagree');
    }
    expect(() => compare(entries.filter(row => row.kind !== 'adapter' || row.trigger !== 'plan-review/ordinary'),
        { calls, observed })).toThrow('Missing adapter route');
    expect(() => compare(entries, { calls, observed: [...observed, 'network'] })).toThrow();
    expect(() => compare(entries, { calls, observed: observed.slice(1) })).toThrow();
    expect(() => compare(entries, { calls: calls.slice(1), observed })).toThrow();
    expect(() => compare(entries, { calls: ['plan-review/ordinary/claude/reader', ...calls.slice(1)], observed })).toThrow();
    expect(() => compare(entries.filter(row => row.family !== 'discussion'), { calls, observed })).toThrow();
});
