import { isDeepStrictEqual } from 'node:util';
import type { TimePublication } from '../../src/contracts/timing';
import { operatorRollbackCredential } from '../github/identity/child-credentials';
import { withWriteCredential } from '../github/identity/write-credential-scope';
import { reconcileGitHubWrite } from '../github/identity/write-boundary';
import type { Store } from '../store/store';
import type { command } from '../workers/process';
import { boundHoursCorrection, exactHoursReceipt, hoursCorrectionId } from './hours-history';
import { proofStillCurrent, readHoursBoard, type HoursProof } from './hours-proof';
import { clearUnsent } from './unsent-time';

/** A dispatched correction owns this publication even on restart or when it could not be verified. */
export function correctionAttempted(store: Store, publicationId: string): boolean {
    return !!store.getEffect(hoursCorrectionId(store, publicationId))?.dispatchedAt;
}

const localConflict = 'The local hours measurement or ledger evidence changed.';
const receiptUnconfirmed = 'Read-back could not confirm the exact provider receipt.';

function retainCorrectionHold(store: Store, publicationId: string, entryId: string | undefined, reason: string): false {
    const ledger = store.state.coordination?.time;
    const retry = ledger?.publications?.find(row => row.id === publicationId);
    if (!ledger || retry?.status !== 'uncertain' || retry.provider !== 'github' || retry.projectId !== store.project.id
        || ledger.publications?.filter(row => row.key === retry.key).at(-1) !== retry)
        return false;
    const entries = ledger.entries.filter(row => row.id === entryId && row.key === retry.key && row.status === 'uncertain');
    const entry = entries[0], detail = `Hours correction dispatched. ${reason} Joe must review the retained evidence.`;
    if (entries.length === 1 && Array.isArray(retry.covered) && retry.covered.some(row => row?.id === entry.id) && entry.detail !== detail)
        store.transition('time-readback', `${retry.key}: ${detail}`, () => { entry.detail = detail; }, 'pm', retry.key);
    return false;
}

/** Read under the original writer. Neither this path nor the ordinary scheduler can resend this correction. */
export async function settleHoursCorrection(store: Store, publicationId: string, execute: typeof command): Promise<boolean> {
    const id = hoursCorrectionId(store, publicationId), intent = store.getEffect<HoursProof>(id);
    if (!intent?.dispatchedAt) return false;
    const hold = (reason: string) => retainCorrectionHold(store, publicationId, intent.payload?.entryId, reason);
    if (intent.payload?.publicationId !== publicationId || intent.payload.projectId !== store.project.id ||
        !boundHoursCorrection(intent, intent.payload)) return hold('The saved correction evidence could not be validated.');
    const proof = intent.payload, grant = intent.writer!.grant;
    // The retired adapter no longer has a write route. Respect its saved rollback on every read.
    const readBoard = () => readHoursBoard(store, proof, execute).catch(() => null);
    const readReceipt = () => grant.kind === 'operator' && grant.revokes
        ? withWriteCredential(operatorRollbackCredential(), readBoard) : readBoard();
    if (intent.status === 'verified') {
        // Restart between Effect verification and ledger commit. A later edit, even to the same value, holds the day.
        const posted = store.state.coordination?.time?.publications?.some(row => row.id === id);
        if (!posted) {
            if (!proofStillCurrent(store, proof)) return hold(localConflict);
            const receipt = await readReceipt();
            if (!isDeepStrictEqual(receipt, intent.receipt))
                return hold(proofStillCurrent(store, proof) ? receiptUnconfirmed : localConflict);
        }
    } else {
        if (!proofStillCurrent(store, proof)) return hold(localConflict);
        const verified = await reconcileGitHubWrite(store, id, async saved => {
            if (!isDeepStrictEqual(saved, intent)) return { receipt: null, verified: false };
            const receipt = await readReceipt();
            return { receipt, verified: exactHoursReceipt(proof, receipt, saved.dispatchedAt), requireUnchangedIntent: true };
        });
        if (!verified) return hold(proofStillCurrent(store, proof) ? receiptUnconfirmed : localConflict);
    }
    return store.transaction(() => {
        const verified = store.getEffect<HoursProof>(id);
        if (verified?.status !== 'verified' || !boundHoursCorrection(verified, proof) ||
            !exactHoursReceipt(proof, verified.receipt, verified.dispatchedAt)) return hold(receiptUnconfirmed);
        const ledger = store.state.coordination?.time;
        if (!ledger?.publications) return false;
        const publication = correctedPublication(proof, id, verified.dispatchedAt);
        const posted = ledger.publications.find(row => row.id === id);
        if (posted) return isDeepStrictEqual(posted, publication);
        if (!proofStillCurrent(store, proof)) return hold(localConflict);

        const retry = ledger.publications.find(row => row.id === publicationId)!;
        const entry = ledger.entries.find(row => row.id === proof.entryId)!;
        const covered = proof.covered.find(row => row.id === entry.id)!;
        // Keep both misses and their original totals. Only the new, independently verified total posts the day.
        Object.assign(retry, { status: 'not-landed', notLanded: {
            at: verified.dispatchedAt, by: 'office', reason: `Unchanged board hours confirmed before correction ${id}.`,
        } });
        ledger.publications.push(publication);
        ledger.baselines![proof.key].lastWritten = proof.intendedValue;
        Object.assign(entry, { revision: covered.revision, seconds: covered.seconds, sourceIds: [...proof.sourceIds],
            status: 'posted', detail: publication.detail, url: store.project.githubProject!.url });
        clearUnsent(entry);
        for (const day of ledger.entries) {
            if (day.key !== proof.key || day.status !== 'pending' || !proof.covered.some(row => row.id === day.id)) continue;
            Object.assign(day, { status: 'posted', detail: publication.detail, url: store.project.githubProject!.url });
            clearUnsent(day);
        }
        store.emit('time-reconciled', publication.detail, 'pm', proof.key);
        return true;
    });
}

function correctedPublication(proof: HoursProof, id: string, createdAt: string): TimePublication {
    const { projectId, key, itemId, fieldId, baseline, previousValue, intendedValue, covered } = proof;
    return {
        id, provider: 'github', projectId, key, status: 'verified', itemId, fieldId, worklogId: '', baseline,
        previousValue, intendedValue, covered, createdAt,
        payload: { project: proof.boardId, item: itemId, field: fieldId, hours: intendedValue },
        detail: `${key} board correction verified at ${intendedValue}h for ${proof.seconds}s of measured work. Baseline ${baseline}h preserved.`,
    };
}
