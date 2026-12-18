import { isDeepStrictEqual } from 'node:util';
import type { TimePublication } from '../../src/contracts/timing';
import type { EffectIntent } from '../../src/contracts/work';
import { OPERATOR_LOGIN } from '../github/identity/office-authors';
import { canonicalDigest } from '../github/identity/route-entry';
import { changeDigest } from '../github/identity/write-boundary';
import { spentHours } from '../incidents/action-hours';
import { ticketNumber } from '../office/ticket-key';
import type { Store } from '../store/store';
import { measureHours } from './hours-measurement';
import type { HoursProof } from './hours-proof';

type Attempt = TimePublication & { readbackAt?: string; notLanded?: { at: string } };
const total = (baseline: number, seconds: number) => Number((baseline + seconds / 3600).toFixed(4));
const id = (value: unknown): value is string => typeof value === 'string' && value.trim().length > 0;
const correctionOperation = 'github-hours-correction';
export const hoursCorrectionId = (store: Store, publicationId: string) => `${correctionOperation}:${store.project.id}:${publicationId}`;

export function boundHoursCorrection(intent: Readonly<EffectIntent>, proof: HoursProof): boolean {
    const { writer } = intent;
    return intent.operation === correctionOperation && intent.target === proof.key && intent.attemptId === proof.publicationId
        && intent.authorization === `approved-hours:${proof.fingerprint}` && isDeepStrictEqual(intent.payload, proof)
        && writer?.principal === 'operator' && writer.login === OPERATOR_LOGIN && writer.grant?.kind === 'operator'
        && writer.operation === 'board-field' && writer.projectId === proof.projectId && writer.repository === proof.repository
        && writer.binding?.adapter === intent.operation && writer.binding.target === proof.key && writer.binding.board === proof.boardId
        && writer.binding.field === proof.fieldId && writer.binding.expectedDigest === changeDigest(intent);
}

type HoursReceipt = { value: number; updatedAt: string };

export function exactHoursReceipt(proof: HoursProof, receipt: unknown, dispatchedAt: string): receipt is HoursReceipt {
    const observation = receipt as Partial<HoursReceipt> | null | undefined;
    if (observation?.value !== proof.intendedValue || typeof observation?.updatedAt !== 'string') return false;
    // Require the update within the 60s write window, accounting for GitHub's second precision.
    const updated = Date.parse(observation.updatedAt), dispatch = Date.parse(dispatchedAt);
    return updated > Date.parse(proof.fieldUpdatedAt) && updated >= Math.floor(dispatch / 1000) * 1000 && updated < dispatch + 60_000;
}

function previousCorrectionReceipt(store: Store, previous: Attempt, boardId: string): HoursReceipt | null {
    const effect = store.getEffect<HoursProof>(previous.id), proof = effect?.payload;
    if (effect?.status !== 'verified' || effect.id !== previous.id || !proof || !id(proof.publicationId)
        || hoursCorrectionId(store, proof.publicationId) !== previous.id || effect.dispatchedAt !== previous.createdAt
        || proof.projectId !== previous.projectId || proof.repository !== store.project.repository
        || proof.key !== previous.key || proof.boardId !== boardId || proof.itemId !== previous.itemId || proof.fieldId !== previous.fieldId
        || proof.baseline !== previous.baseline || proof.previousValue !== previous.previousValue || proof.intendedValue !== previous.intendedValue
        || !isDeepStrictEqual(proof.covered, previous.covered) || !boundHoursCorrection(effect, proof)
        || !isDeepStrictEqual(effect.expectedState, { value: proof.previousValue, updatedAt: proof.fieldUpdatedAt })
        || !exactHoursReceipt(proof, effect.receipt, effect.dispatchedAt)) return null;
    return effect.receipt;
}

function matchesPublication(attempt: Attempt, retry: Attempt, boardId: string, baseline: number) {
    const payload = attempt.payload as Record<string, unknown> | null;
    if (attempt.projectId !== retry.projectId || attempt.provider !== 'github' || attempt.itemId !== retry.itemId
        || attempt.fieldId !== retry.fieldId || attempt.baseline !== baseline || attempt.worklogId !== ''
        || payload?.project !== boardId || payload.item !== retry.itemId || payload.field !== retry.fieldId
        || payload.hours !== attempt.intendedValue || Object.keys(payload).length !== 4
        || !Array.isArray(attempt.covered) || !attempt.covered.length
        || !attempt.covered.every(row => id(row?.id) && Number.isSafeInteger(row.revision) && row.revision > 0
            && Number.isSafeInteger(row.seconds) && row.seconds > 0)
        || new Set(attempt.covered.map(row => row.id)).size !== attempt.covered.length) return false;
    const seconds = attempt.covered.reduce((sum, row) => sum + row.seconds, 0);
    return Number.isSafeInteger(seconds) && total(baseline, seconds) === attempt.intendedValue;
}

/** A later attempt can include new time but cannot rewrite a frozen revision. */
function covers(after: Attempt, before: Attempt) {
    return before.covered.every(row => {
        const next = after.covered.find(candidate => candidate.id === row.id);
        return next && (next.revision === row.revision ? next.seconds === row.seconds
            : next.revision > row.revision && next.seconds >= row.seconds);
    });
}

/** Validate all three receipts, the exact frozen ledger and the current measurement before reading GitHub. */
export function hoursHistory(store: Store, entryId: string) {
    const { project, state } = store, config = project.githubProject, ledger = state.coordination?.time;
    if (project.provider !== 'github' || !config || !id(project.id) || !id(project.repository)
        || ledger?.enabled !== true || ledger.githubField !== true || ledger.disabledSince) return null;
    const key = ledger.entries.find(entry => entry.id === entryId)?.key;
    if (!key || !Number.isSafeInteger(ticketNumber(project, key))) return null;
    const publications: Attempt[] = ledger.publications ?? [];
    const attempts = publications.filter(attempt => attempt.key === key);
    const previous = attempts.at(-3), first = attempts.at(-2), retry = attempts.at(-1), saved = ledger.baselines?.[key];
    if (previous?.status !== 'verified' || !first || !retry || !saved || !Number.isFinite(saved.baseline) || saved.baseline < 0
        || !id(retry.itemId) || !id(retry.fieldId) || retry.itemId !== saved.itemId || retry.previousValue !== saved.lastWritten
        || retry.previousValue !== previous.intendedValue || !(first.intendedValue > previous.intendedValue)
        || !(Date.parse(retry.readbackAt ?? '') <= store.clock.now().getTime())) return null;
    const boardId = (retry.payload as { project?: unknown } | null)?.project;
    const receipts = [previous, first, retry];
    if (!id(boardId) || !receipts.every(attempt => id(attempt.id)
            && publications.filter(row => row.id === attempt.id).length === 1
            && matchesPublication(attempt, retry, boardId, saved.baseline))
        || attempts.slice(0, -3).some(row => row.status === 'dispatching' || row.status === 'prepared')
        || !spentHours(ledger, project.id, entryId) || !covers(first, previous) || !covers(retry, first)) return null;
    // A day absent from the retry must never have been published or attempted.
    const extra = ledger.entries.filter(day => day.key === key && !retry.covered.some(row => row.id === day.id));
    if (extra.some(day => day.status !== 'pending' || day.worklogId || day.url ||
        retry.covered.some(row => row.id >= day.id) ||
        attempts.some(attempt => !Array.isArray(attempt.covered) || !attempt.covered.length ||
            attempt.covered.some(row => !id(row?.id) || row.id === day.id))))
        return null;
    let previousFieldUpdatedAt: string | undefined;
    if (previous.id.startsWith(correctionOperation + ':')) {
        const receipt = previousCorrectionReceipt(store, previous, boardId);
        if (!receipt) return null;
        previousFieldUpdatedAt = receipt.updatedAt;
    }
    const measured = measureHours(store, ledger, key, entryId, new Set(extra.map(day => day.id)));
    if (!measured) return null;
    const { covered, sourceIds, seconds, inputs } = measured;
    const target = {
        projectId: project.id, repository: project.repository, key, entryId, publicationId: retry.id,
        boardId, itemId: retry.itemId, fieldId: retry.fieldId, baseline: saved.baseline,
        previousValue: previous.intendedValue, attemptedValue: retry.intendedValue,
        intendedValue: total(saved.baseline, seconds), seconds, covered, sourceIds,
    };
    // Repeated ordinary board reads advance readbackAt without changing what was authorized.
    const digest = canonicalDigest({ target, config, inputs, previous, first, retry: { ...retry, readbackAt: undefined } });
    return { target, digest, previousFieldUpdatedAt, previousAt: Date.parse(previous.createdAt), firstAt: Date.parse(first.createdAt) };
}
