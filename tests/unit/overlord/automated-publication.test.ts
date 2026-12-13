import { expect, test } from 'vitest';
import { publishApproved } from '../../../server/overlord/automated-publication';
import { APP, SYNTHETIC_TOKEN } from '../github/identity/support/route-fixture';
import { publicationFixture } from './publication-fixture';
import { head, repo, web } from './trial-provider-fixture';

const kinds = ['issue', 'push', 'draft', 'ready', 'merge'] as const;
const principal = 'app:' + APP.installationId;

test.each(kinds)('publishes %s once through its activated App and retains the actor receipt', async kind => {
    const { input, execute, remote, local, token } = await publicationFixture(kind);
    const record = kind === 'issue' ? web + '/issues/12' : kind === 'push' ? repo + ':' + local.branch + '@' + head : web + '/pull/13';
    expect(await publishApproved(input, execute)).toEqual({ record });
    expect(input.store.getEffect(input.id)).toMatchObject({
        status: 'verified', attemptId: input.claim, authorization: 'office-repair', receipt: { record },
        writer: { principal: 'app', grant: { kind: 'activation', activationEffectId: 'proof' } },
        qualification: { record, actor: { id: APP.botId, login: APP.botLogin } },
    });
    expect(await publishApproved(input, execute)).toEqual({ record });
    expect(remote.writes.map(w => w.principal)).toEqual([principal]);
    expect(input.recheck).toHaveBeenCalledOnce();
    expect(token).toHaveBeenCalledOnce();
    expect(token).toHaveBeenCalledWith(expect.objectContaining({ repositoryId: APP.repositoryId, installationId: APP.installationId }));
    await expect(publishApproved({ ...input, id: 'new-id' }, execute)).rejects.toThrow();
    expect(remote.writes).toHaveLength(1);
});

test.each(kinds)('an interrupted %s uses only the original writer and saved attempt on the next wake', async kind => {
    const { input, execute, remote, restart } = await publicationFixture(kind);
    const attemptId = input.claim;
    remote.state.lose = true;
    await expect(publishApproved(input, execute)).rejects.toThrow();
    expect(input.store.getEffect(input.id)).toMatchObject({ status: 'uncertain', receipt: null });
    expect(JSON.stringify(input.store.getEffect(input.id))).not.toContain(SYNTHETIC_TOKEN);
    restart();
    input.recheck.mockClear().mockResolvedValue(false);
    input.current.mockReturnValue(false);
    remote.reads.length = 0;
    await publishApproved(input, execute);
    expect(input.claim).not.toBe(attemptId);
    expect(input.store.getEffect(input.id)).toMatchObject({ status: 'verified', attemptId });
    expect(new Set(remote.reads.map(r => r.principal))).toEqual(new Set([principal]));
    expect(input.recheck).not.toHaveBeenCalled();
    expect(remote.writes).toHaveLength(1);
});

test.each(['inactive', 'wrong-source', 'review', 'claim', 'config', 'hook', 'destination', 'late-pause'])(
    'refuses a push before dispatch on %s', async mode => {
        const { input, execute, remote, config, save } = await publicationFixture('push', mode !== 'inactive');
        if (mode === 'wrong-source') input.source = 'd'.repeat(40);
        if (mode === 'hook') input.hook = 'a'.repeat(64);
        if (mode === 'destination') remote.state.remote = 'https://github.com/other/repo';
        if (mode === 'review') input.recheck.mockResolvedValue(false);
        if (mode === 'claim') input.recheck.mockImplementation(async () => {
            input.store.finishClaim(input.claim, 'interrupted');
            return true;
        });
        if (mode === 'config') input.recheck.mockImplementation(async () => {
            config.installationId++;
            save();
            return true;
        });
        if (mode === 'late-pause') remote.state.onGitRead = () => { input.current.mockReturnValue(false); };
        await expect(publishApproved(input, execute)).rejects.toThrow();
        expect(input.store.getEffect(input.id)?.dispatchedAt).toBeFalsy();
        expect(remote.writes).toHaveLength(0);
    });

test('a different actor cannot clear the original uncertain merge or permit a replacement', async () => {
    const { remote, input, execute, restart } = await publicationFixture('merge');
    remote.state.lose = true;
    await expect(publishApproved(input, execute)).rejects.toThrow();
    restart();
    remote.pull.merged_by = { ...remote.actor, id: 1 };
    await expect(publishApproved(input, execute)).rejects.toThrow();
    await expect(publishApproved({ ...input, id: 'replace' }, execute)).rejects.toThrow();
    expect(input.store.getEffect(input.id)?.status).toBe('uncertain');
    expect(remote.writes).toHaveLength(1);
});

test.each(['stage', 'owner', 'repair'] as const)('refuses publication before authentication for a mismatched %s', async fault => {
    const { input, execute, token, remote } = await publicationFixture('issue');
    const work = input.store.activeClaims()[0].work;
    input.store.finishClaim(input.claim, 'interrupted');
    input.claim = input.store.claimWork({ ...work, id: fault === 'repair' ? 'd'.repeat(64) : work.id },
        fault === 'owner' ? 'overlord' : 'Overlord', fault === 'stage' ? 'observe' : 'follow', 'operations')!.id;
    await expect(publishApproved(input, execute)).rejects.toThrow();
    expect(input.store.getEffect(input.id)).toBeFalsy();
    expect(token).not.toHaveBeenCalled();
    expect(remote.writes).toHaveLength(0);
});
