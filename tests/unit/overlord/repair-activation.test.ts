import { expect, test } from 'vitest';
import { promoteRoute, routeState } from '../../../server/github/identity/route-activation';
import { fixture, request } from './publisher-fixture';

test('a checked issue trial cannot bypass unchecked publishers', async () => {
    const x = fixture();
    try {
        const action = { kind: 'issue' as const, title: 'Candidate', body: 'Body', labels: ['bug'] };
        x.record('create', action);
        x.routes['issue-create'] = { mode: 'office-app', proofEffectIds: ['create'] };
        expect(promoteRoute(x.f.store, x.config, 'issue-create', x.routes['issue-create'])).toMatchObject({ ok: false, reason: expect.stringContaining('publish') });
        await expect(x.publish()(x.f.store, { ...request, action })).rejects.toThrow();
        expect(x.f.provider.tokenRequests).toBe(0);
    } finally { x.f.cleanup(); }
});

test('a disconnected revoked activation cannot share a secondary proof with the active marker', async () => {
    const current = fixture(), disconnected = fixture();
    try {
        current.activate(['current', 'second']);
        disconnected.activate(['previous', 'second']);
        disconnected.revoke('previous');
        current.f.store.putEffect(disconnected.f.store.getEffect('previous')!);

        expect(routeState(current.f.store, 'merge')).toMatchObject({ kind: 'active', activationId: 'current' });
        await expect(current.publish()(current.f.store, request)).rejects.toThrow(/qualification/);
        expect(current.f.store.getEffect(request.id)).toBeUndefined();
        expect(current.f.provider.tokenRequests).toBe(0);
        expect(current.api.dispatch).not.toHaveBeenCalled();
        expect(current.operatorLogin).not.toHaveBeenCalled();
    } finally { current.f.cleanup(); disconnected.f.cleanup(); }
});

test('a linked successor can publish using its own proofs after rollback', async () => {
    const x = fixture();
    try {
        x.activate();
        x.revoke();
        x.activate(['successor', 'successor-second'], 'proof');

        await expect(x.publish()(x.f.store, request)).resolves.toEqual({ merged: true });
        expect(x.f.store.getEffect(request.id)?.writer?.grant).toEqual({ kind: 'activation', activationEffectId: 'successor' });
    } finally { x.f.cleanup(); }
});

test.each(['bot', 'actor', 'entry', 'payload', 'binding', 'duplicate', 'grant', 'trial'])('invalid %s on either proof holds publication', async kind => {
    const x = fixture();
    try {
        x.activate(['proof', 'second']);
        const row = x.f.store.getEffect('second')!;
        if (kind === 'actor') delete row.qualification!.actor.id;
        if (kind === 'bot') delete row.writer!.botId;
        if (kind === 'entry') delete x.config.botId;
        if (kind === 'payload') row.payload = { ...request.action };
        if (kind === 'binding') row.writer!.binding.beforeDigest = 'f'.repeat(64);
        if (kind === 'duplicate') x.routes.merge = { mode: 'office-app', proofEffectIds: ['proof', 'second', 'second'] };
        if (kind === 'grant') row.writer!.grant = { kind: 'trial', entryDigest: '0'.repeat(64) };
        if (kind === 'trial') row.activation = x.f.store.getEffect('proof')!.activation;
        x.f.store.putEffect(row);
        await expect(x.publish()(x.f.store, request)).rejects.toThrow();
        expect(x.f.provider.tokenRequests).toBe(0);
        expect(x.f.store.getEffect(request.id)).toBeUndefined();
        expect(x.operatorLogin).not.toHaveBeenCalled();
    } finally { x.f.cleanup(); }
});
