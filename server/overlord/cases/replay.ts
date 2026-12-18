import { homedir } from 'node:os';
import { Ajv } from 'ajv';
import { z } from 'zod';
import { overlordCase, type OverlordCase, type OverlordEvent } from '../../../src/contracts/overlord-cases';
import { redactEvidence } from '../../incidents/redact-evidence';
import type { Entry } from '../investigation/journal';

const event = overlordCase.shape.events.element;
export const ledgerSchema = z.toJSONSchema(overlordCase, { target: 'draft-7' });
const valid = new Ajv({ strict: true }).compile(ledgerSchema);

export function publicIdentifier(value?: string) {
    return redactEvidence(value ?? '').replaceAll(homedir(), '<home>').replace(/\/(?:Users|private|home|var|tmp)\/\S+/g, '<path>')
        .replace(/\s+/g, ' ').trim().slice(0, 500);
}

// The model sometimes quotes a private claim or session identifier in its prose.
export const publicText = (value?: string) => publicIdentifier(value?.replace(
    /[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}/gi, '[private ID]'));

const states = {
    working: 'Investigating', continue: 'Continuing the investigation', interrupted: 'Checking a new stop',
    unconfirmed: 'Awaiting proof', waiting: 'Waiting for evidence', progressing: 'Following delivery', verified: 'Completion verified',
};
const actions: Record<string, string> = {
    'reconcile-preparation': 'Requested preparation reconciliation', 'reconcile-validation': 'Requested validation reconciliation',
    'check-lesson-coverage': 'Requested a fresh coverage review from Harper',
    'observe-dependencies': 'Requested a dependency check', repair: 'Proposed a repair for verification',
    refresh: 'Requested updated observations', reconcile: 'Requested reconciliation', reassess: 'Requested fresh review', brief: 'Briefed Harper', wait: 'Waiting for evidence',
};

/** Journal entries carry receipts forward. Only the original decision owns an intervention. */
export function caseEvent(entry: Entry, priorReceipt?: string): OverlordEvent {
    const intervention = entry.intervention;
    const decision = intervention && intervention.receipt !== priorReceipt && intervention.episode === entry.episode &&
        intervention.action !== 'wait' && intervention.receipt !== entry.claim && entry.state !== 'verified';
    return event.parse({
        at: entry.at, actor: 'Overlord', action: decision ? actions[intervention.action] ?? 'Requested assistance' : states[entry.state],
        detail: publicText(decision ? entry.finding : entry.next), receipt: decision ? publicIdentifier(intervention.receipt) : '',
    });
}

export function validateReplay(item: OverlordCase) {
    if (!valid(item) || item.events.some((e, i) => !Number.isFinite(Date.parse(e.at)) ||
        i > 0 && Date.parse(e.at) < Date.parse(item.events[i - 1].at))) throw Error('Invalid Overlord case history');
    return item;
}
