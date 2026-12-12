import { expect, test, vi } from 'vitest';
import { canonicalDigest } from '../../../server/github/identity/route-entry';
import { OFFICE_REPOSITORY } from '../../../server/incidents/office-repository';
import { repairPublisher } from '../../../server/overlord/repair-publisher';
import { APP } from '../github/identity/support/route-fixture';
import { fixture, request } from './publisher-fixture';

const scoped = ['app:' + APP.installationId, true];
const mergeTarget = `https://github.com/${OFFICE_REPOSITORY}/pull/${request.action.pr}`;
const mergeBinding = {
    adapter: 'github-merge',
    target: mergeTarget,
    expectedDigest: canonicalDigest({ operation: 'github-merge', target: mergeTarget, payload: request.action }),
};

test('one scoped send, then authenticated replay without credentials even after rollback', async () => {
    const x = fixture();
    try {
        x.activate();
        const issue = vi.spyOn(x.f.tokens, 'token'), publish = x.publish();
        await expect(publish(x.f.store, request)).resolves.toEqual({ merged: true });
        expect(x.observations).toEqual([scoped, scoped, scoped, scoped]);
        expect(issue).toHaveBeenCalledExactlyOnceWith({ installationId: APP.installationId, repositoryId: APP.repositoryId, permissions: { contents: 'write' } });
        const row = x.f.store.getEffect(request.id)!;
        expect(row.writer).toEqual({
            principal: 'app', projectId: x.key, repository: OFFICE_REPOSITORY, operation: 'merge', login: APP.botLogin,
            appId: APP.appId, botId: APP.botId, installationId: APP.installationId, repositoryId: APP.repositoryId,
            grant: { kind: 'activation', activationEffectId: 'proof' }, binding: mergeBinding,
        });
        x.revoke();
        x.f.provider.unavailable = true;
        await expect(publish(x.f.store, request)).resolves.toEqual({ merged: true });
        await expect(publish(x.f.store, { ...request, id: 'again' })).rejects.toThrow();
        expect(issue).toHaveBeenCalledTimes(1);
        expect(x.api.dispatch).toHaveBeenCalledTimes(1);
        expect(x.operatorLogin).not.toHaveBeenCalled();
    } finally { x.f.cleanup(); }
});

test.each(['operator', 'missing', 'app', 'bot'])('a verified receipt with %s writer provenance is refused without credentials', async kind => {
    const x = fixture();
    try {
        x.activate();
        const send = x.publish();
        await expect(send(x.f.store, request)).resolves.toEqual({ merged: true });
        x.revoke();
        const row = x.f.store.getEffect(request.id)!;
        if (kind === 'operator') row.writer!.principal = 'operator';
        if (kind === 'missing') delete row.writer;
        if (kind === 'app') row.writer!.appId = APP.appId + 1;
        if (kind === 'bot') row.writer!.botId = APP.botId + 1;
        x.f.store.putEffect(row);

        const issue = vi.spyOn(x.f.tokens, 'token');
        await expect(send(x.f.store, request)).rejects.toThrow();
        expect(issue).not.toHaveBeenCalled();
        expect(x.api.readBack).not.toHaveBeenCalled();
        expect(x.api.dispatch).toHaveBeenCalledTimes(1);
        expect(x.operatorLogin).not.toHaveBeenCalled();
    } finally { x.f.cleanup(); }
});

test('missing, inherited, pending, unowned or disabled routes and another Store cannot send', async () => {
    const x = fixture(), alien = fixture();
    try {
        const send = x.publish();
        await expect(send(x.f.store, request)).rejects.toThrow();
        x.routes.merge = 'operator';
        await expect(send(x.f.store, request)).rejects.toThrow();
        x.routes.merge = {
            mode: 'qualify', effectId: request.id, installationId: APP.installationId, repositoryId: APP.repositoryId,
            ...mergeBinding, beforeDigest: canonicalDigest(null),
        };
        await expect(send(x.f.store, request)).rejects.toThrow(/qualification/);
        x.record(); x.routes.merge = { mode: 'office-app', proofEffectIds: ['proof'] };
        await expect(send(x.f.store, request)).rejects.toThrow();
        expect(x.f.store.getEffect('proof')?.activation).toBeUndefined();
        x.activate();
        await expect(send(alien.f.store, request)).rejects.toThrow();
        for (const change of [{ enabled: () => false }, { owns: () => false }, { issuer: alien.f.tokens }])
            await expect(repairPublisher({ ...x.access(), ...change }, x.api)(x.f.store, request)).rejects.toThrow();
        expect(x.f.store.getEffect(request.id)).toBeUndefined();
        expect(x.f.provider.tokenRequests).toBe(0);
        expect(x.api.dispatch).not.toHaveBeenCalled();
        expect(x.operatorLogin).not.toHaveBeenCalled();
    } finally { x.f.cleanup(); alien.f.cleanup(); }
});

test('a bound Store for another repository refuses before acquisition', async () => {
    const x = fixture('synthetic/other');
    try {
        await expect(x.publish()(x.f.store, request)).rejects.toThrow('Unexpected repair checkpoint');
        expect(x.f.store.getEffect(request.id)).toBeUndefined();
        expect(x.f.provider.tokenRequests).toBe(0);
        expect(x.api.dispatch).not.toHaveBeenCalled();
        expect(x.operatorLogin).not.toHaveBeenCalled();
    } finally { x.f.cleanup(); }
});

test('the original App reads a lost reply after restart and revocation, holding later steps', async () => {
    const x = fixture();
    try {
        x.activate();
        x.api.dispatch = vi.fn(async () => { throw Error('lost response'); });
        await expect(x.publish()(x.f.store, request)).rejects.toThrow();
        x.reopen();
        const send = x.publish();
        await expect(send(x.f.store, { ...request, id: 'other' })).rejects.toThrow(/read-back/);
        x.revoke();
        x.f.provider.unavailable = true;
        await expect(send(x.f.store, request)).rejects.toThrow();
        x.f.provider.unavailable = false;
        const read = x.api.readBack;
        x.api.readBack = async () => ({ verified: false, receipt: { merged: false } });
        await expect(send(x.f.store, request)).rejects.toThrow(/read-back/);
        expect(x.f.store.getEffect(request.id)).toMatchObject({ status: 'uncertain', receipt: null });
        x.api.readBack = read;
        await expect(send(x.f.store, request)).resolves.toEqual({ merged: true });
        expect(x.f.store.getEffect(request.id)).toMatchObject({ status: 'verified', receipt: { merged: true } });
        expect(x.observations.at(-1)).toEqual(scoped);
        expect(x.api.dispatch).toHaveBeenCalledTimes(1);
        expect(x.operatorLogin).not.toHaveBeenCalled();
    } finally { x.f.cleanup(); }
});

test('a lost reply holds only its repair until the original Effect verifies', async () => {
    const x = fixture();
    try {
        x.activate();
        const unrelated = { ...request, id: 'unrelated', repair: 'other', action: { ...request.action, pr: 19 } };
        const next = { ...request, id: 'next', attempt: 'second', action: { ...request.action, pr: 20 } };
        const send = repairPublisher({
            ...x.access(), owns: input => input.repair === request.repair || input.repair === unrelated.repair,
        }, x.api);
        vi.mocked(x.api.dispatch).mockRejectedValueOnce(Error('lost reply'));

        await expect(send(x.f.store, request)).rejects.toThrow('lost reply');
        await expect(send(x.f.store, next)).rejects.toThrow(/read-back/);
        expect(x.f.store.getEffect(next.id)).toBeUndefined();
        await expect(send(x.f.store, unrelated)).resolves.toEqual({ merged: true });
        expect(x.f.store.getEffect(unrelated.id)?.status).toBe('verified');
        expect(x.f.store.getEffect(request.id)?.status).toBe('uncertain');
        await expect(send(x.f.store, next)).rejects.toThrow(/read-back/);
        expect(x.f.store.getEffect(next.id)).toBeUndefined();

        await expect(send(x.f.store, request)).resolves.toEqual({ merged: true });
        expect(x.api.readBack).toHaveBeenCalledExactlyOnceWith(request.action, expect.objectContaining({ id: request.id }));
        expect(x.f.store.getEffect(request.id)?.status).toBe('verified');
        await expect(send(x.f.store, next)).resolves.toEqual({ merged: true });
        expect(x.f.store.getEffect(next.id)?.status).toBe('verified');
        expect(vi.mocked(x.api.dispatch).mock.calls).toEqual([[request.action], [unrelated.action], [next.action]]);
        expect(x.operatorLogin).not.toHaveBeenCalled();
    } finally { x.f.cleanup(); }
});

test('a changed intent during credential acquisition is refused before provider read-back', async () => {
    const x = fixture();
    try {
        x.activate();
        vi.mocked(x.api.dispatch).mockRejectedValueOnce(Error('lost reply'));
        const send = x.publish();
        await expect(send(x.f.store, request)).rejects.toThrow('lost reply');
        const issue = x.f.tokens.token.bind(x.f.tokens);
        vi.spyOn(x.f.tokens, 'token').mockImplementationOnce(async input => {
            const credential = await issue(input);
            x.f.store.updateEffect(request.id, 'uncertain', row => { row.expectedState = { changed: true }; });
            return credential;
        });

        await expect(send(x.f.store, request)).rejects.toThrow('the original intent changed');
        expect(x.f.store.getEffect(request.id)).toMatchObject({ status: 'uncertain', expectedState: { changed: true } });
        expect(x.f.provider.tokenRequests).toBe(2);
        expect(x.api.readBack).not.toHaveBeenCalled();
        expect(x.api.dispatch).toHaveBeenCalledTimes(1);
    } finally { x.f.cleanup(); }
});

test.each(['original', 'successor'])('concurrent settlement may return only the pinned writer (%s grant)', async grant => {
    const x = fixture();
    try {
        x.activate();
        vi.mocked(x.api.dispatch).mockRejectedValueOnce(Error('lost reply'));
        const send = x.publish();
        await expect(send(x.f.store, request)).rejects.toThrow('lost reply');
        const original = x.f.store.getEffect(request.id)!;
        x.revoke();
        x.activate(['successor'], 'proof');
        const receipt = { merged: true };
        const issue = x.f.tokens.token.bind(x.f.tokens);
        vi.spyOn(x.f.tokens, 'token').mockImplementationOnce(async input => {
            const credential = await issue(input);
            x.f.store.updateEffect(request.id, 'uncertain', row => {
                if (grant === 'successor') row.writer!.grant = { kind: 'activation', activationEffectId: 'successor' };
                row.status = 'verified';
                row.verifiedAt = x.f.store.clock.now().toISOString();
                row.receipt = receipt;
            });
            return credential;
        });

        const replay = send(x.f.store, request);
        if (grant === 'original') await expect(replay).resolves.toEqual(receipt);
        else await expect(replay).rejects.toThrow('The repair writer changed');
        expect(x.f.store.getEffect(request.id)).toMatchObject({
            status: 'verified', receipt, writer: { ...original.writer, grant: {
                kind: 'activation', activationEffectId: grant === 'original' ? 'proof' : 'successor',
            } },
        });
        expect(x.f.provider.tokenRequests).toBe(2);
        expect(x.api.readBack).not.toHaveBeenCalled();
        expect(x.api.dispatch).toHaveBeenCalledTimes(1);
        expect(x.operatorLogin).not.toHaveBeenCalled();
    } finally { x.f.cleanup(); }
});

test('positive read-back keeps the receipt saved before immediate verification failed', async () => {
    const x = fixture();
    try {
        x.activate();
        const receipt = { merged: true, providerId: 'merge-18' };
        x.api.dispatch = vi.fn(async () => receipt);
        x.api.verify = async () => false;
        const send = x.publish();
        await expect(send(x.f.store, request)).rejects.toThrow(/did not verify/);
        const attempted = x.f.store.getEffect(request.id)!;
        expect(attempted).toMatchObject({ status: 'uncertain', receipt });

        await expect(send(x.f.store, request)).resolves.toEqual(receipt);
        expect(x.api.readBack).toHaveBeenCalledExactlyOnceWith(request.action, attempted);
        expect(x.f.store.getEffect(request.id)).toMatchObject({
            status: 'verified', id: attempted.id, writer: attempted.writer, dispatchedAt: attempted.dispatchedAt, receipt,
        });
        expect(x.api.dispatch).toHaveBeenCalledTimes(1);
    } finally { x.f.cleanup(); }
});

test('a competing edit during original read-back prevents settlement', async () => {
    const x = fixture();
    try {
        x.activate();
        x.api.dispatch = async () => { throw Error('lost reply'); };
        await expect(x.publish()(x.f.store, request)).rejects.toThrow();
        x.api.readBack = async () => {
            const row = x.f.store.getEffect(request.id)!;
            row.payload = { ...request.action, pr: 42 };
            x.f.store.putEffect(row);
            return { verified: true, receipt: { merged: true } };
        };
        await expect(x.publish()(x.f.store, request)).rejects.toThrow();
        expect(x.f.store.getEffect(request.id)?.status).toBe('uncertain');
    } finally { x.f.cleanup(); }
});
