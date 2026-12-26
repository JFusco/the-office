import type { OfficeProject } from '../../../src/shared';
import { Effects } from '../../store/effects';
import type { Store } from '../../store/store';
import { command } from '../../workers/process';
import { observedPractice, practiceIntent, readRequest, recordObservation, type HarperRequest } from './harper-source';
import { BeforeLaunchRefusal, receiverCall, type Receipt } from './harper-transport';

// Only the local transport can produce this value. It is outside the
// receiver receipt vocabulary, including when the child fails.
const unsent = 'refused-before-launch';

// At most one attempted submission per grant and practice. Even if an old source expires,
// rewording local evidence cannot resend an unresolved or verified write.
export async function deliverRequest(store: Store, brain: OfficeProject, request: HarperRequest,
    allowed: () => boolean, execute = command) {
    const { requestId, sender: { binding, mode, grantId }, lessonSha256 } = request;
    const base = practiceIntent(grantId, lessonSha256);
    const payload = { requestId, mode, lessonSha256, binding };
    const current = () => {
        try {
            const active = allowed() && readRequest(store, requestId);
            return !!active && active.sender.binding === binding && active.lessonSha256 === lessonSha256;
        } catch { return false; }
    };
    const call = (action: 'submit' | 'status') => receiverCall(request, brain, action, current, execute);
    if (!current()) return;
    let id = base, saved = store.getEffect(id);
    const effects = new Effects(store);
    const settleRefusal = () => {
        const intent = store.getEffect(id);
        if (intent?.status !== 'uncertain' || intent.receipt !== unsent || !intent.dispatchedAt) return false;
        effects.rejectDispatched(id, 'Harper stopped before starting the receiver.', unsent, unsent);
        return true;
    };
    // Only an explicit preflight rejection or durable local no-launch
    // proof permits another intent. Preserve all prior rows for recovery.
    for (let i = 1; saved; i++) {
        if (saved.attemptId !== requestId || saved.operation !== 'Harper proposal' ||
            saved.work.projectId !== store.project.id || saved.work.id !== requestId ||
            JSON.stringify(saved.payload) !== JSON.stringify(payload)) return;
        if (saved.status === 'uncertain' && settleRefusal()) saved = store.getEffect(id)!;
        if (saved.status !== 'rejected') break;
        const beforeClaim = saved.dispatchedAt === '' && saved.receipt === null &&
            ['Error: Office paused before dispatch', 'Error: Harper proposal held before dispatch'].includes(saved.error);
        if (i > 144 || saved.verifiedAt !== '' || (!beforeClaim && saved.receipt !== unsent)) return;
        id = base + ':unsent:' + i;
        saved = store.getEffect(id);
    }

    const remember = (status: Receipt) => store.db.prepare(`UPDATE harper_inbox_delivery SET status=?
        WHERE request=? AND sender=? AND (status IS NULL OR status='pending')`).run(status, requestId, binding);
    let status: Receipt | undefined;
    const observe = async () => {
        const result = await call('status');
        if (result !== 'absent') status = result;
        return { verified: result !== 'absent', receipt: result, requireUnchangedIntent: true };
    };
    if (saved?.status === 'dispatching' || saved?.status === 'uncertain') {
        if (!await effects.reconcile(id, observe)) return;
    } else if (saved?.status === 'verified' || observedPractice(store, base)) {
        await observe();
    } else {
        // Confirm the receiver is available and has no receipt before
        // preparing a write. A failed read has no dispatch to reconcile.
        const prior = await call('status');
        if (prior !== 'absent') {
            store.transaction(() => {
                const active = store.getEffect(id);
                if (active && active.attemptId !== requestId) return;
                if (remember(prior).changes === 1) recordObservation(store, base, request.sender);
            });
            return;
        }
        if (!current()) return;
        const guard = () => {
            if (!current() || observedPractice(store, base)) throw Error('Harper proposal held before dispatch');
        };
        await effects.execute({
            id, work: { projectId: store.project.id, kind: 'retrospective', id: requestId },
            attemptId: requestId, operation: 'Harper proposal', target: 'Brain private inbox',
            authorization: 'project sender grant', payload, expectedState: { status: 'absent' },
            admit: guard,
            preflight: async () => guard(),
            // Throwing rolls the claim transaction back, leaving the
            // original prepared intent available after a transient hold.
            claim: () => { guard(); return undefined; },
            dispatch: async () => {
                try { return await call('submit'); }
                catch (error) {
                    if (error instanceof BeforeLaunchRefusal) return unsent;
                    throw error;
                }
            },
            verify: async receipt => receipt === unsent ? false : observe(),
        }).catch(error => { if (!settleRefusal()) throw error; });
    }
    if (status) remember(status);
}
