import { easternDay } from '../../office/clock';
import { DEVELOPER_MODEL } from '../../workers/claude';
import { launchPolicyFacts } from '../../workers/launch-policy';
import { compareBoundary, knownEffort, knownModel } from './boundary';
import { lifecycle, nativeSettings, observation, profiles, review, sameContext, workRecord } from './evidence';

export interface Attempt {
    work: unknown;
    policy?: unknown;
    settings?: unknown;
    diagnostic?: unknown;
    spawn?: unknown;
    controls?: unknown;
}
type Eligibility = 'eligible for pilot' | 'excluded' | 'unknown';

/** Offline projection. A receipt, report or list-price estimate cannot authorize execution. */
export function subscriptionReport(input: Attempt, now: number) {
    const work = workRecord.safeParse(input.work).data;
    const policy = work && launchPolicyFacts(input.policy, work.id, work.stage, work.provider);
    const profile = profiles.safeParse(policy?.profile.name).data ?? null;
    const native = nativeSettings.safeParse(input.settings).data;
    const diagnostic = lifecycle.safeParse(input.diagnostic).data;
    const run = observation.safeParse(input.spawn).data;
    const check = review.safeParse(input.controls).data;
    const bound = work && run && run.workerId === work.id && run.provider === work.provider;
    const controls = bound && check && sameContext(run, check) ? check : undefined;
    const checked = Date.parse(controls?.checkedAt ?? '');
    const age = now - checked;
    const boundary = bound ? compareBoundary(run.selected, run.child) : undefined;
    const requestedModel = knownModel(work?.requestedModel);
    const requestedEffort = knownEffort(work?.requestedEffort);
    const observedModel = knownModel(work?.observedModel);
    const observedEffort = knownEffort(work?.observedEffort);
    const usage = work?.provider === 'codex' ? work.accounting?.usage : undefined;
    const rolloutModel = usage?.observedModels?.length === 1 ? usage.observedModels[0] : undefined;
    const rolloutEffort = usage?.observedEfforts?.length === 1 ? usage.observedEfforts[0] : undefined;
    const result = (eligibility: Eligibility, reason: string) => ({
        scope: 'offline' as const, provider: work?.provider ?? null, profile, mode: bound ? run.mode : null,
        toolFreeReference: boundary?.toolFreeReference ?? null, requestedModel, requestedEffort,
        observedModel: (native?.observedModel && native.observedModel !== work?.observedModel) ||
            native?.observedAssistantModels?.some(model => model !== work?.observedModel) ||
            (rolloutModel && rolloutModel !== work?.observedModel) ? null : observedModel,
        observedEffort: (native?.observedEffort && native.observedEffort !== work?.observedEffort) ||
            (rolloutEffort && rolloutEffort !== work?.observedEffort) ? null : observedEffort,
        login: controls?.login ?? 'unknown', overageEvidenceAgeMs: Number.isSafeInteger(age) && age >= 0 ? age : null,
        boundaryMatches: boundary?.matches ?? null, estimateMicroUsd: work?.accounting?.cost.completeness === 'complete'
            ? work.accounting.cost.microUsd : null,
        effortVerified: eligibility === 'eligible for pilot' && observedEffort === requestedEffort,
        eligibility, reason, authorized: false as const,
    });
    if (!work || !policy || !profile) return result('unknown', 'Incomplete worker or launch receipt');
    if (!run || !bound || !boundary) return result('unknown', 'No matching launch observation');
    if (!work.requestedModel || !work.requestedEffort) return result('unknown', 'Requested settings unavailable');
    if (requestedModel && (requestedModel === DEVELOPER_MODEL) !== (work.provider === 'claude'))
        return result('excluded', 'Wrong model family');
    if (!boundary.matches || run.selected.provider !== work.provider || run.selected.model !== run.model ||
        run.selected.effort !== run.effort || work.requestedModel !== run.model || work.requestedEffort !== run.effort)
        return result('excluded', 'Launch differed from selection');
    const config = run.configuration;
    if (run.mode !== 'manual' || work.quotaWriter || work.quotaRefusal || work.stage !== 'discussion' ||
        profile !== 'reader' || !policy.profile.readOnly || !policy.effective.readOnly || !boundary.toolFreeReference)
        return result('excluded', 'Outside manual tool-free scope');
    if (config.endpoint !== 'first-party' || config.hooks || config.plugins || config.helpers || config.mcp ||
        config.substitution || !config.managedPolicyPreserved)
        return result('excluded', 'Incompatible effective configuration');
    if (!run.requestChecked || !native?.requestedModel || !native.requestedEffort)
        return result('unknown', 'Missing request or model check');
    if (native.requestedModel !== work.requestedModel || native.requestedEffort !== work.requestedEffort)
        return result('excluded', 'Requested settings conflict');
    if (native.observedModel && native.observedModel !== run.model || work.observedModel && work.observedModel !== run.model ||
        native.observedAssistantModels?.some(model => model !== run.model))
        return result('excluded', 'Model evidence conflicts');
    if (!observedModel || !requestedModel || !native.observedModel ||
        work.provider === 'claude' && !native.observedAssistantModels?.length) return result('unknown', 'Native model unverified');
    // Aggregated usage can include helpers. Only a single-request rollout can contradict this selection.
    if (rolloutModel && rolloutModel !== run.model) return result('excluded', 'Model evidence conflicts');
    if (!requestedEffort || !observedEffort || !native.observedEffort) return result('unknown', 'Native effort unverified');
    if (native.observedEffort !== requestedEffort || observedEffort !== requestedEffort ||
        rolloutEffort && rolloutEffort !== run.effort)
        return result('excluded', 'Effort evidence conflicts');
    if (work.status !== 'completed' || work.executionStatus !== 'completed' || diagnostic?.outcome !== 'completed' ||
        !diagnostic.providerTerminalObserved || diagnostic.failureCategory !== undefined ||
        (work.processId !== undefined && diagnostic.processGroup !== work.processId))
        return result('unknown', 'Completion unverified');
    if (!controls || controls.login === 'unknown') return result('unknown', 'No matching account check');
    const launch = Date.parse(policy.at);
    if (!Number.isSafeInteger(now) || age < 0 || age >= 86400000 || checked > launch || launch > now ||
        Date.parse(work.startedAt) > launch || now >= Date.parse(controls.expiresAt) ||
        easternDay(checked) !== easternDay(launch))
        return result('unknown', 'Expired or inconsistent account check');
    if (controls.login !== 'subscription') return result('excluded', 'Outside subscription login');
    if (!controls.permitted || !controls.triggerApproved || !controls.hardStop ||
        !controls.attributable || !controls.pinnedOrRefused) return result('excluded', 'Pilot conditions not satisfied');
    return result('eligible for pilot', 'Synthetic evidence agrees');
}
