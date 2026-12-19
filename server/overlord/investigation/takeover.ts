import { z } from 'zod';
import { descriptionSuggestion } from '../supervision/description';
import type { Entry } from './journal';
import type { Turn } from './session';
import { redactEvidence } from '../../incidents/redact-evidence';
import { homedir } from 'node:os';

/** The model owns the diagnosis, proposed content and next check. It cannot supply
 * a subject, approval, effect key, provider command or completion status. */
export const handoff = z.strictObject({
    owner: z.enum(['overlord', 'operator', 'external']),
    reason: z.string().trim().min(1).max(320),
    operation: z.string().min(1).max(80).nullable(),
    description: descriptionSuggestion.nullable(),
});

export function takeoverRefusal(turn: Turn): string | undefined {
    const plan = turn.takeover;
    if (!plan) return;
    if (turn.command || turn.read) return 'Finish evidence gathering before selecting a case operation';
    if (plan.description && plan.operation !== 'reassess') return 'A description requires the reassess operation';
    if (plan.operation && (plan.owner !== 'overlord' || turn.briefTeam))
        return 'An operation requires Overlord ownership and cannot also brief the team';
}

export function takeover(entry: Entry, at: string, plan?: z.infer<typeof handoff> | null): NonNullable<Entry['takeover']> {
    const reason = plan?.reason || entry.next;
    return { owner: plan?.owner ?? 'overlord', at, episode: entry.episode,
        reason: redactEvidence(reason.replaceAll(homedir(), '<home>')).slice(0, 320) };
}

export const instructions = [
    'You own this case through independent verification. Work through the cause in your workspace before handing anything back.',
    'Compare earlier attempts and receipts with what changed. Never repeat an ineffective action without new evidence.',
    'Use command and read to investigate unfamiliar situations. On tool turns keep takeover null.',
    'Finish with a takeover. Choose owner overlord for ongoing work, external for a dependency or operator only for a decision outside your authority.',
    'Give a concise reason and a concrete next check. For a hold say who can change it and what evidence would resume work.',
    'You choose the remedy. Combine local edits, tests and evidence reads freely. To use a project tool select its operation from capabilities. Choose null when none applies. Verify any outstanding attempt before acting. Reconcile requests original work read-back. Refresh requests fresh provider observations.',
    'Reassess sends a correction through the delivery harness. If correction context is available, supply the complete revised PR body and cite only IDs from correction.checks in description.evidence.',
    'Keep accurate existing content and verify every new claim against the final revision. If proof is missing, report that and do not request the operation.',
    'For repair, leave your tested changes in the project checkout against HEAD. Include new files with git add -N, do not commit. Explain the diff and tests in finding. Use null description except for reassess. Do not combine a requested operation with briefTeam or tool reads.',
    'A brief is for sharing sourced findings. It never transfers responsibility. Separate immediate work from proposed improvements after verification.',
].join(' ');
