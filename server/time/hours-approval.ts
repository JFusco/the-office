import { isDeepStrictEqual } from 'node:util';
import { z } from 'zod';
import type { HarnessRequest } from '../../src/shared';
import type { enqueueRequest } from '../scheduling/requests';
import type { Store } from '../store/store';
import { command } from '../workers/process';
import { correctHours } from './hours-correction';
import { assessHours, type HoursProof } from './hours-proof';
import { hoursCorrectionId } from './hours-history';

const id = z.string().min(1).max(200);
const inspect = z.object({ action: z.literal('inspect-hours-correction'), key: id, entryId: id }).strict();
const approval = z.object({ approved: z.literal(true), projectId: id, entryId: id, publicationId: id,
    fingerprint: z.string().regex(/^[a-f0-9]{64}$/) }).strict();
const approve = z.object({ action: z.literal('approve-hours-correction'), key: id, approval }).strict();
const select = ({ projectId, entryId, publicationId, fingerprint }: HoursProof) =>
    ({ projectId, entryId, publicationId, fingerprint });
const binding = (fingerprint: string) => 'hours-approval:' + fingerprint;

/** Require the exact measured proof. The existing reconciliation lane owns dispatch. */
export async function hoursApprovalCommand(store: Store, body: unknown, enqueue: typeof enqueueRequest, execute: typeof command) {
    const input = z.union([inspect, approve]).parse(body);
    const grant = input.action === 'approve-hours-correction' ? input.approval : undefined;
    const entryId = input.action === 'inspect-hours-correction' ? input.entryId : input.approval.entryId;
    const proof = await assessHours(store, entryId, execute);
    if (!proof || proof.key !== input.key || store.state.paused || store.state.draining ||
        store.getEffect(hoursCorrectionId(store, proof.publicationId))) throw Error('Hours proof unavailable or already used');
    if (!grant) return { grant: select(proof), previousValue: proof.previousValue, fieldUpdatedAt: proof.fieldUpdatedAt,
        intendedValue: proof.intendedValue, seconds: proof.seconds, repository: proof.repository };
    if (!isDeepStrictEqual(grant, { ...select(proof), approved: true })) throw Error('Hours approval changed');
    return store.transaction(() => {
        const head = binding(grant.fingerprint);
        const request = enqueue(store, 'reconcile-time', proof.key, head);
        if (request.status !== 'queued' || request.hoursApproval && !isDeepStrictEqual(request.hoursApproval, grant))
            throw Error('Hours approval already in progress');
        request.hoursApproval = grant;
        store.save();
        return { accepted: true, id: request.id };
    });
}

export async function runHoursApproval(store: Store, request: HarnessRequest, execute = command) {
    const grant = approval.parse(request.hoursApproval);
    const authorized = () => request.status === 'working' && request.action === 'reconcile-time' &&
        request.head === binding(grant.fingerprint) && isDeepStrictEqual(request.hoursApproval, grant) &&
        store.state.coordination?.requests?.includes(request) === true &&
        store.state.coordination.time?.entries.some(day => day.key === request.key && day.id === grant.entryId) === true;
    if (!authorized()) throw Error('The approved hours request changed');
    const result = await correctHours(store, grant, authorized, execute);
    if (result.status !== 'verified') throw Error(result.reason);
}
