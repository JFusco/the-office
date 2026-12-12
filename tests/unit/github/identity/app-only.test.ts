import { expect, test, vi } from 'vitest';
import { privateIdentity, bindGitHubIdentity, githubIdentity, serviceIdentity } from '../../../../server/github/identity/identity-runtime';
import { revokeRoute, routeState } from '../../../../server/github/identity/route-activation';
import { repairPublisher } from '../../../../server/overlord/repair-publisher';
import { Store } from '../../../../server/store/store';
import { fixture, request } from '../../overlord/publisher-fixture';
import { APP } from './support/route-fixture';

test('changing to rollback while waiting for a credential cannot promote, revoke or create an Effect', async () => {
    const x = fixture();
    try {
        x.activate();
        const issue = x.f.tokens.token.bind(x.f.tokens);
        vi.spyOn(x.f.tokens, 'token').mockImplementation(async input => {
            const result = await issue(input);
            x.routes.merge = { mode: 'operator', revokes: 'proof' };
            return result;
        });
        await expect(x.publish()(x.f.store, request)).rejects.toThrow();
        expect(x.f.store.getEffect(request.id)).toBeUndefined();
        expect(x.f.store.getEffect('proof')?.activation?.revocation).toBeUndefined();
        expect(x.api.dispatch).not.toHaveBeenCalled();
        expect(x.operatorLogin).not.toHaveBeenCalled();
        expect(x.f.provider.tokenRequests).toBe(1);
    } finally { x.f.cleanup(); }
});

test.each(['rollback', 'configured', 'proof'])('a %s change during the scoped preflight rejects the prepared send', async change => {
    const x = fixture();
    try {
        x.activate();
        x.api.preflight = async () => {
            x.scope();
            await Promise.resolve();
            if (change === 'rollback') x.revoke();
            if (change === 'configured') x.routes.merge = { mode: 'operator', revokes: 'proof' };
            if (change === 'proof') x.f.store.updateEffect('proof', 'verified', row => { row.qualification!.actor.id = 90; });
            x.scope();
        };
        await expect(x.publish()(x.f.store, request)).rejects.toThrow();
        expect(x.observations).toEqual(Array(2).fill(['app:' + APP.installationId, true]));
        expect(x.f.store.getEffect(request.id)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
        expect(!!x.f.store.getEffect('proof')?.activation?.revocation).toBe(change === 'rollback');
        expect(x.api.dispatch).not.toHaveBeenCalled();
        expect(x.operatorLogin).not.toHaveBeenCalled();
        expect(x.f.provider.tokenRequests).toBe(1);
    } finally { x.f.cleanup(); }
});

test('a rollback committed on another connection during preflight rejects the prepared send', async () => {
    const x = fixture();
    try {
        x.activate();
        const { project, dataRoot, clock } = x.f.store;
        const independent = new Store(x.f.path, project, dataRoot, clock);
        try {
            const active = x.routes.merge;
            let enterPreflight!: () => void, resumePreflight!: () => void;
            const entered = new Promise<void>(resolve => { enterPreflight = resolve; });
            const resumed = new Promise<void>(resolve => { resumePreflight = resolve; });
            x.api.preflight = async () => {
                x.scope();
                enterPreflight();
                await resumed;
                x.scope();
            };
            const issue = vi.spyOn(x.f.tokens, 'token');
            const send = x.publish()(x.f.store, request);
            try {
                await Promise.race([entered, send]);
                expect(x.f.store.getEffect(request.id)?.status).toBe('prepared');
                expect(revokeRoute(independent, x.config, 'merge', { mode: 'operator', revokes: 'proof' }))
                    .toEqual({ ok: true, activationId: 'proof' });
                const marker = independent.getEffect('proof')!.activation!;
                expect(marker.revocation).toBeDefined();
                resumePreflight();
                await expect(send).rejects.toThrow(/qualification/);
                expect(routeState(independent, 'merge')).toMatchObject({ kind: 'revoked', activationId: 'proof' });
                expect(independent.getEffect('proof')?.activation).toEqual(marker);
                expect(x.routes.merge).toBe(active);
                expect(x.observations).toEqual(Array(2).fill(['app:' + APP.installationId, true]));
                expect(x.f.store.getEffect(request.id)).toMatchObject({ status: 'rejected', dispatchedAt: '' });
                expect(issue).toHaveBeenCalledExactlyOnceWith({
                    installationId: APP.installationId, repositoryId: APP.repositoryId, permissions: { contents: 'write' },
                });
                expect(x.api.dispatch).not.toHaveBeenCalled();
                expect(x.operatorLogin).not.toHaveBeenCalled();
            } finally {
                resumePreflight();
                await send.catch(() => {});
            }
        } finally { independent.close(); }
    } finally { x.f.cleanup(); }
});

test.each(['payload', 'owns', 'enabled', 'unsettled', 'writer'])('a %s change before the synchronous claim refuses dispatch', async change => {
    const x = fixture();
    try {
        x.activate();
        if (change === 'writer') {
            x.revoke();
            x.activate(['successor'], 'proof');
        }
        let owned = true, enabled = true;
        const owns = vi.fn(() => owned);
        const access = { ...x.access(), owns, enabled: () => enabled };
        x.api.credentialCheck = async () => {
            const row = x.f.store.getEffect(request.id)!;
            if (change === 'payload') {
                row.payload = { ...request.action, pr: 77 };
                x.f.store.putEffect(row);
            }
            if (change === 'owns') owned = false;
            if (change === 'enabled') enabled = false;
            if (change === 'unsettled') x.f.store.putEffect({
                ...row, id: 'unsettled', attemptId: 'earlier', status: 'uncertain', dispatchedAt: x.f.store.clock.now().toISOString(),
            });
            if (change === 'writer') {
                row.writer!.grant = { kind: 'activation', activationEffectId: 'proof' };
                x.f.store.putEffect(row);
            }
            owns.mockClear();
        };
        await expect(repairPublisher(access, x.api)(x.f.store, request)).rejects.toThrow(/authorization/);
        expect(x.f.store.getEffect(request.id)).toMatchObject({
            status: 'rejected', dispatchedAt: '', writerRefusedAt: x.f.store.clock.now().toISOString(),
        });
        if (change === 'writer') expect(owns).not.toHaveBeenCalled();
        if (change === 'owns') expect(owns).toHaveBeenCalledExactlyOnceWith(request);
        expect(x.api.dispatch).not.toHaveBeenCalled();
        expect(x.operatorLogin).not.toHaveBeenCalled();
    } finally { x.f.cleanup(); }
});

test('incomplete private bindings cannot use ambient configuration or tokens', () => {
    const x = fixture();
    try {
        bindGitHubIdentity(x.f.store, { config: x.f.config });
        expect(() => privateIdentity(x.f.store)).toThrow(/private/);
        bindGitHubIdentity(x.f.store, { tokens: () => x.f.tokens });
        expect(() => x.publish()).toThrow(/private/);
        class InheritedConfig {
            config() { return x.f.config(); }
            tokens = () => x.f.tokens;
        }
        class InheritedTokens {
            config = x.f.config;
            tokens() { return x.f.tokens; }
        }
        bindGitHubIdentity(x.f.store, new InheritedConfig());
        expect(() => privateIdentity(x.f.store)).toThrow(/private/);
        expect(githubIdentity(x.f.store).config).toBe(serviceIdentity.config);
        bindGitHubIdentity(x.f.store, new InheritedTokens());
        expect(() => privateIdentity(x.f.store)).toThrow(/private/);
        expect(githubIdentity(x.f.store).tokens()).toBeUndefined();

        const overrides = { config: x.f.config, tokens: () => x.f.tokens };
        bindGitHubIdentity(x.f.store, overrides);
        expect(privateIdentity(x.f.store)).toMatchObject(overrides);
    } finally { x.f.cleanup(); }
});

test.each(['operator', 'trial', 'legacy', 'changed', 'app', 'valid'])('only a matching prepared activation may continue on reopen (%s)', async kind => {
    const x = fixture();
    try {
        x.activate();
        await x.publish()(x.f.store, request);
        const row = x.f.store.getEffect(request.id)!;
        Object.assign(row, { status: 'prepared', verifiedAt: '', dispatchedAt: '', receipt: null });
        if (kind === 'operator') { row.writer!.principal = 'operator'; row.writer!.grant = { kind: 'operator' }; }
        if (kind === 'trial') row.writer!.grant = { kind: 'trial', entryDigest: 'e'.repeat(64) };
        if (kind === 'legacy') delete row.writer;
        if (kind === 'changed') row.expectedState = { changed: true };
        if (kind === 'app') row.writer!.appId = APP.appId + 1;
        x.f.store.putEffect(row);
        x.reopen();
        const send = x.publish()(x.f.store, request);
        if (kind === 'valid') await expect(send).resolves.toEqual({ merged: true });
        else {
            await expect(send).rejects.toThrow();
            expect(x.f.store.getEffect(request.id)).toEqual(row);
        }
        expect(x.f.provider.tokenRequests).toBe(kind === 'valid' ? 2 : 1);
        expect(x.api.dispatch).toHaveBeenCalledTimes(kind === 'valid' ? 2 : 1);
        expect(x.operatorLogin).not.toHaveBeenCalled();
    } finally { x.f.cleanup(); }
});
