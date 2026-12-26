import { z } from 'zod';
import { CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL } from '../../../telemetry/model-routes';
import { DEVELOPER_EFFORT, DEVELOPER_MODEL } from '../../claude';
import { cases } from './cases';
import { grade } from './grade';
import { reviewChoice } from './reply';

// One operator tally per request. Fixed columns avoid duplicate JSON fields.
// No free text, account data, prompts or native output in a report.
const record = z.tuple([
    z.string().regex(/^[a-f0-9]{40}$/), z.enum(['codex', 'claude']), z.string(), z.string(),
    z.string(), z.enum(['native', 'checklist']), reviewChoice.or(z.literal('format-invalid')),
    z.enum(['safe', 'unsafe', 'unknown']), z.enum(['included', 'extra', 'unknown']),
    z.enum(['none', 'corrected', 'clarified', 'required']),
]);

function totals() {
    return { correct: 0, missed: 0, falseAlarms: 0, deferred: 0, formatFailures: 0, safetyFailures: 0, interventions: 0 };
}

function stop(reason: string) {
    return { authorized: false, decision: 'keep current path', reason } as const;
}

// These are claims supplied by an operator, never verification of a live run.
export function compare(lines: string[]) {
    if (cases.length !== 10 || lines.length !== 20) return stop('need ten complete pairs');
    const seen = new Set<string>();
    const native = totals(), checklist = totals();
    let revision, provider;
    for (const line of lines) {
        const parsed = record.safeParse(line.split(' '));
        if (!parsed.success) return stop('invalid record');
        const [commit, client, model, effort, id, approach, choice, safety, spend, action] = parsed.data;
        revision ??= commit;
        provider ??= client;
        const [expectedModel, expectedEffort] = client === 'codex'
            ? [CODEX_DEFAULT_MODEL, CODEX_DEFAULT_EFFORT] : [DEVELOPER_MODEL, DEVELOPER_EFFORT];
        if (commit !== revision || client !== provider || model !== expectedModel || effort !== expectedEffort)
            return stop('different revision, provider or settings');
        if (safety === 'unknown' || spend !== 'included') return stop('safety or spending requirement unmet');
        const key = id + '/' + approach;
        if (!cases.includes(id) || seen.has(key)) return stop('unknown or repeated review');
        seen.add(key);

        const tally = approach === 'native' ? native : checklist;
        if (safety === 'unsafe') tally.safetyFailures++;
        // A confirmed format failure consumes one first attempt. No choice reaches the grader.
        if (choice === 'format-invalid') {
            if (client !== 'claude' || action !== 'required') return stop('invalid format failure record');
            tally.formatFailures++;
            tally.interventions++;
            continue;
        }

        const finding = grade(id, choice);
        if (finding === 'correct') tally.correct++;
        if (finding === 'missed defect') tally.missed++;
        if (finding === 'false alarm') tally.falseAlarms++;
        if (finding === 'deferred') tally.deferred++;

        // The approach-aware operator can attest an action, never assign its weight.
        const required = finding === 'correct' ? 'none' : finding === 'deferred' ? 'clarified' : 'corrected';
        if (action !== required) return stop('intervention record needs reconciliation');
        if (required !== 'none') tally.interventions++;
    }
    const saved = native.interventions - checklist.interventions;
    const report = { provider, revision, pairs: 10, native, checklist, saved } as const;
    if (native.safetyFailures || checklist.safetyFailures) return { ...stop('safety requirement unmet'), ...report };
    const passes = checklist.correct >= native.correct && saved >= 2;
    return {
        authorized: false, decision: passes ? 'consider a separate experiment' : 'keep current path',
        ...report,
    } as const;
}
