import { expect, it } from 'vitest';
import { inventory, reconcile, type Entry } from '../../../../scripts/model-launches/inventory.ts';
import { compare } from '../../../../scripts/model-launches/compare.ts';
import { discover } from '../../../../scripts/model-launches/discover.ts';
import { workerProfile } from '../../../../server/workers/worker-profiles.ts';

const entries = inventory();

function expectWorkerRoute(row: Entry) {
    const [role, stage, access] = row.key.split('/');
    const site = row.file + ' ' + row.key;
    if (role === 'developer') {
        const canSubstitute = access !== 'read' && ['selected', 'github-implement', 'github-update-base'].includes(stage);
        expect(canSubstitute ? ['claude', 'codex|claude'] : ['claude'], site).toContain(row.executable);
    } else if (role !== 'selected') {
        expect(row.executable, site).toBe('codex');
    }
    if (stage !== 'selected') {
        expect(row.trigger, site).toBe(stage + '/ordinary');
        if (access !== 'selected') expect(row.profile, site).toBe(workerProfile(stage, access === 'read').name);
    }
}

it('checks ordinary worker classifications against the route facts in their keys', () => {
    const workers = entries.filter(row => row.kind === 'worker' && row.family === 'worker');
    expect(workers.length).toBeGreaterThan(0);
    workers.forEach(expectWorkerRoute);

    const technicalReview = workers.find(row => row.file === 'server/delivery/pipeline/technical-review/run-review.ts')!;
    expect(technicalReview).toBeDefined();
    expect(() => expectWorkerRoute({ ...technicalReview, trigger: 'other/ordinary' })).toThrow();
    expect(() => expectWorkerRoute({ ...technicalReview, executable: 'claude' })).toThrow();
    expect(() => expectWorkerRoute({ ...technicalReview, profile: 'github-native' })).toThrow();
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

it('classifies the model subprocess at the worker runtime dispatch', () => {
    const site = { file: 'server/workers/worker-runtime.ts', kind: 'process', key: '779407a36333b4b1/092b1735ebd62627', line: 271 };
    expect(reconcile([site], entries).rows[0]).toMatchObject({
        family: 'worker', trigger: 'worker-launch', executable: 'codex|claude', profile: 'by-stage-and-access',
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
    const { nativeStubs, injected, matched } = compare(entries, { calls, observed });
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
