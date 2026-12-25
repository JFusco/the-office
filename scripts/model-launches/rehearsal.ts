import { CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL } from '../../server/telemetry/model-routes';
import { DEVELOPER_EFFORT, DEVELOPER_MODEL } from '../../server/workers/claude';
import { workerProfile } from '../../server/workers/worker-profiles';
import { workerLaunchPolicy } from '../../server/workers/launch-policy';
import { discussion, rehearsalEnvironment, type Provider } from '../../server/telemetry/subscription/boundary';
import { subscriptionReport, type Attempt } from '../../server/telemetry/subscription/report';
import { matches, type Entry } from './inventory.ts';

export const replayTime = Date.parse('2026-12-01T15:00:00Z');

/** In-memory counterfactuals only. Neither an account probe nor a claim about an installed provider. */
export function rehearsal(provider: Provider) {
    const model = provider === 'claude' ? DEVELOPER_MODEL : CODEX_DEFAULT_MODEL;
    const effort = provider === 'claude' ? DEVELOPER_EFFORT : CODEX_DEFAULT_EFFORT;
    const stage = 'discussion', profile = workerProfile(stage, true), at = '2026-12-01T14:59:00Z';
    const settings = { requestedModel: model, requestedEffort: effort, observedModel: model, observedEffort: effort };
    const binding = { workerId: 'id', provider, model, effort, clientVersion: '1.0.0', accountRevision: 'a',
        settingsRevision: 's', termsRevision: 't', contextRevision: 'c' };
    const root = '/synthetic', args = discussion(provider, model, effort);
    return {
        work: { id: binding.workerId, provider, stage, startedAt: at, status: 'completed', executionStatus: 'completed', ...settings },
        policy: { version: 1, workerId: binding.workerId, stage, program: provider, at, profile: { name: profile.name, readOnly: profile.readOnly },
            effective: workerLaunchPolicy(profile, stage, false, true) },
        settings: { ...settings, observedAssistantModels: provider === 'claude' ? [model] : null },
        diagnostic: { version: 1, processGroup: 1, providerTerminalObserved: true, outcome: 'completed',
            probeCount: 0, omittedEvents: 0, events: [], snapshots: [] },
        spawn: { ...binding, mode: 'manual', requestChecked: true,
            configuration: { endpoint: 'first-party', hooks: false, plugins: false, mcp: false, helpers: false,
                substitution: false, managedPolicyPreserved: true },
            selected: { provider, model, effort, root, args },
            child: { executable: root + '/' + provider, cwd: root + '/fixture', args: [...args], env: rehearsalEnvironment(root) } },
        controls: { ...binding, login: 'subscription', checkedAt: '2026-12-01T14:55:00Z', expiresAt: '2026-12-01T17:00:00Z',
            hardStop: true, triggerApproved: true, permitted: true, attributable: true, pinnedOrRefused: true },
    };
}

export function examples(rows: Entry[]) {
    return (['claude', 'codex'] as const).flatMap(provider => {
        const route = { trigger: 'discussion/discussion', executable: provider, profile: 'reader' };
        if (!rows.some(row => row.family === 'discussion' && row.kind === 'adapter' && matches(row, route)))
            throw Error('Unmapped example');
        const sample = rehearsal(provider);
        const cases: Record<string, Attempt> = {
            'all conditions simulated': sample,
            'missing model': { ...sample, settings: { ...sample.settings, observedModel: null },
                work: { ...sample.work, observedModel: null } },
            'stale check': { ...sample, controls: { ...sample.controls, checkedAt: '2026-11-30T13:00:00Z' } },
            'malformed check': { ...sample, controls: { ...sample.controls, hardStop: 'yes' } },
            'model conflict': { ...sample, settings: { ...sample.settings, observedModel: 'other' } },
            'paid overage possible': { ...sample, controls: { ...sample.controls, hardStop: false } },
            'scheduled': { ...sample, spawn: { ...sample.spawn, mode: 'scheduled' } },
            'quota substitution': { ...sample, spawn: { ...sample.spawn, mode: 'substitution' } },
            'helper': { ...sample, spawn: { ...sample.spawn, mode: 'helper' } },
        };
        return Object.entries(cases).map(([scenario, record]) => ({ scenario, ...subscriptionReport(record, replayTime) }));
    });
}
