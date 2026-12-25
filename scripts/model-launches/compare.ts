import { matches, type Entry } from './inventory.ts';

// Each sample names its exercised adapter and any additional source caller
// whose route must agree with the trace. The policy callback is fixture code.
const samples = [
    ['plan-review/ordinary', 'codex', 'reader', 'codex', 'server/delivery/pipeline/review-plan.ts'],
    ['github-implement/ordinary', 'claude', 'github-native', 'claude'],
    ['github-implement/resume', 'claude', 'github-native', 'claude'],
    ['inventory', 'codex', 'mcp-list', 'bound-codex'],
    ['github-implement/substitute', 'codex', 'github-native', 'bound-codex'],
    ['discussion/discussion', 'claude', 'reader', 'claude'],
    ['discussion/discussion', 'codex', 'reader', 'codex'],
    ['vendor-review/restricted', 'codex', 'reader', 'codex'],
    ['brain-maintenance/ordinary', 'codex', 'brain-native', 'worker-profiles', 'server/maintenance/brain/brain-maintenance.ts'],
    ['policy', 'python3', 'model-policy', null, 'server/workers/worker-runtime.ts'],
    ['qa/ordinary', 'codex', 'qa-native', 'worker-profiles'],
    ['slack-send/ordinary', 'codex', 'slack-native', 'worker-profiles', 'server/workers/agents.ts'],
    ['transition/ordinary', 'codex', 'jira-native', 'worker-profiles', 'server/workers/agents.ts'],
] as const;
export function compare(rows: Entry[], trace: { calls: string[]; observed: string[] }) {
    const remaining = [...trace.observed];
    const covered = new Set<Entry>();
    const adapterIndices: number[] = [];
    if (trace.calls.length !== samples.length) throw Error('Incomplete adapter trace');
    samples.forEach(([trigger, executable, profile, adapter, caller], index) => {
        const injected = !trigger.includes('/');
        const event = injected ? trigger : [trigger, executable, profile].join('/');
        const route = { trigger, executable, profile };
        if (caller && !rows.some(row => row.file === caller && row.kind === (injected ? 'process' : 'worker') && matches(row, route)))
            throw Error('Source and trace disagree at ' + trigger);
        if (trace.calls[index] !== event || (!injected && remaining.shift() !== executable))
            throw Error('Unexpected trace event at ' + trigger);
        if (adapter) {
            const target = rows.find(row => row.file === `server/workers/${adapter}.ts`
                && row.kind === (injected ? 'process' : 'adapter') && matches(row, route));
            if (!target) throw Error('Missing adapter route at ' + trigger);
            covered.add(target);
            if (!injected) adapterIndices.push(rows.indexOf(target));
        }
    });
    if (remaining.length) throw Error('Unexpected activity');
    return { nativeStubs: trace.observed.length, injected: samples.length - trace.observed.length,
        adapterIndices, matched: rows.map(row => covered.has(row)) };
}
