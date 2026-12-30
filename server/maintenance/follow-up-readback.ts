import { isDeepStrictEqual } from 'node:util';
import type { MaintenanceRun, Receipt } from '../../src/shared';
import type { FollowUpReadback } from '../../src/contracts/follow-up-operations';
import { repairFreeze } from '../incidents/repair/repair-freeze';
import { freezeReads } from '../incidents/repair/freeze-reads';
import { digest } from '../store/readback-evidence';
import type { Store } from '../store/store';
import { currentAssignment } from '../workers/assignment-context';
import type { command } from '../workers/process';
import { originalFollowUp } from './follow-up-evidence';
import { readFollowUpObject } from './follow-up-provider';

function readerOwner(store: Store, run: MaintenanceRun) {
    const reader = currentAssignment(), snapshot = structuredClone(run);
    const checkpoint = () => store.state.coordination?.checkpoints.filter(c => c.id === run.checkpointId || c.runId === run.id);
    const original = structuredClone(checkpoint());
    return () => {
        const claim = reader?.claim, key = claim?.work.id;
        const authorized = claim?.work.kind === 'conversation'
            ? claim.stage === 'conversation:pm' && store.state.messages.some(m => m.id === key && m.requestId === key &&
                m.status === 'working' && m.from === 'human' && m.to === 'pm' && m.recheck && m.actionId === 'maintenance:' + run.id)
            : claim?.work.kind === 'reconciliation' && (claim.stage === 'maintenance-readback' && key === 'recovery:' + run.id ||
                claim.stage === 'reconcile-maintenance' && store.state.coordination?.requests?.some(r =>
                    r.id === key && r.status === 'working' && r.action === claim.stage && r.key === run.id));
        const now = store.clock.now(), reads = freezeReads(store, now);
        if (!reader || reader !== currentAssignment() || !claim || !authorized || reader.lane !== 'delivery' ||
            claim.lane !== 'delivery' || claim.status !== 'running' || claim.work.projectId !== store.project.id ||
            !isDeepStrictEqual(store.activeClaims().find(row => row.id === claim.id), claim) ||
            store.state.paused || store.state.draining || store.state.maintenance?.runs.find(r => r.id === run.id) !== run ||
            !isDeepStrictEqual(store.state.maintenance.runs.filter(r => r.id === run.id), [snapshot]) ||
            !isDeepStrictEqual(checkpoint(), original) || repairFreeze(store.state, { kind: 'maintenance', id: run.id }, now, reads) ||
            run.checkpointId && repairFreeze(store.state, { kind: 'checkpoint', id: run.checkpointId }, now, reads) ||
            store.activeClaims().some(c => c.id !== claim.id && (c.work.id === run.id || c.work.id === run.checkpointId))) {
            throw new Error('The original maintenance check no longer has its assigned reader.');
        }
    };
}

/** The native follow-up is a direct operator publisher. Its log is not a harness intent.
 * Never synthesize, dispatch or settle an Effect from a native command or a matching URL. */
export async function readFollowUpOperations(store: Store, run: MaintenanceRun, execute: typeof command) {
    const owner = readerOwner(store, run);
    owner();
    const receipts: Receipt[] = [];
    try {
        const original = originalFollowUp(store, run);
        let otherCalls = original.unboundCalls;
        const { workerId } = original.evidence;
        const effects = () => store.db.prepare(`SELECT id, status, body FROM effects WHERE work_key=? OR
            json_extract(body,'$.attemptId') IN (?,?) OR json_extract(body,'$.work.id')=? ORDER BY id`)
            .all(`${store.project.id}:maintenance:${run.id}`, run.id, workerId, run.id);
        const prior = effects();
        const check = () => {
            owner();
            original.check();
            if (!isDeepStrictEqual(effects(), prior)) throw new Error('A related effect changed during the check.');
        };
        for (const { call, write, time, receipt } of original.tools) {
            if (!write) { otherCalls++; continue; }
            let verified = false;
            if (receipt && time) {
                check();
                try { verified = await readFollowUpObject(store.project, execute, write, time, receipt); }
                catch { /* Provider text stays private. Another original object can still be checked. */ }
            }
            const action = write.action === 'issue-comment' ? 'Issue comment' : 'Board status';
            const lane = receipt?.lane ? ` (${receipt.lane})` : '';
            receipts.push({
                id: digest([run.id, workerId, call.callId]), action: `${action} on #${write.issue}${lane}`,
                target: receipt?.url ?? `https://github.com/${store.project.repository}/issues/${write.issue}`,
                verified, uncertain: !verified, detail: verified ? 'GitHub confirmed the original change.' : receipt
                    ? 'GitHub could not confirm the original change.' : 'The original provider receipt is incomplete or ambiguous.',
            });
        }
        const confirmed = receipts.filter(r => r.verified).length;
        const pending = receipts.length - confirmed;
        const other = otherCalls ? ` ${otherCalls} other tool ${otherCalls === 1 ? 'call remains' : 'calls remain'} unverified.` : '';
        const unresolved = prior.some(row => !['verified', 'rejected'].includes(String(row.status))) ? ' A separate harness operation still needs verification.' : '';
        const draft = original.hasDraft ? ' A saved draft report remains unverified.' : '';
        const count = receipts.length ? `GitHub confirmed ${confirmed} of ${receipts.length} identified changes.` :
            'The tool log does not identify any changes that can be checked.';
        const summary = count + (pending ? ` ${pending} could not be verified.` : '') + other + unresolved + draft +
            ' The follow-up stopped before its report. Maintenance remains incomplete.';
        store.transition('maintenance-operations-checked', summary, () => {
            check();
            run.followUpEvidence ??= original.evidence;
            run.followUpReadback = { checkedAt: store.clock.now().toISOString(), receipts, otherCalls, summary };
        }, 'pm');
    } catch {
        owner();
        const held: FollowUpReadback = {
            checkedAt: store.clock.now().toISOString(), receipts: [], otherCalls: 0, evidenceUnavailable: true,
            summary: 'The original worker evidence is missing or inconsistent. No changes can be confirmed. Maintenance remains incomplete.',
        };
        store.transition('maintenance-operations-unverified', held.summary, () => { owner(); run.followUpReadback = held; }, 'pm');
    }
    return run;
}
