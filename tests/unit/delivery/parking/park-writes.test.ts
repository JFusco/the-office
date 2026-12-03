import { refusalFixture } from '../support/refusal-fixture';
import { cleanupFakes } from '../support/fake-github';
import { bindGitHubIdentity } from '../../../../server/github/identity/identity-runtime';
import { InstallationTokens } from '../../../../server/github/identity/installation-token';
import { currentPrincipal } from '../../../../server/github/identity/write-credential-scope';
import { expect, test, vi } from 'vitest';
import { metadataParkFixture } from '../../../fixtures/metadata-park';
import { parkIntents, readParkWrite, settleParkWrites, unconfirmedWrites, unreadStopWords } from '../../../../server/delivery/parking/park-writes';

const isMove = (call: { request?: { query: string } }) => String(call.request?.query).startsWith('mutation');

/** A park whose PR card move was sent and its response lost; `lands` says whether GitHub applied it. */
async function unreadMove(lands: boolean) {
    const f = metadataParkFixture();
    let once = true;
    const fail = (call: any) => { if (once && isMove(call) && call.request.variables.item === 'pr-card') { once = false; throw new Error('gh: HTTP 502 lost'); } };
    if (lands) f.hooks.after = fail; else f.hooks.before = fail;
    await expect(f.parkNow()).rejects.toThrow('needs read-back');
    f.hooks.after = f.hooks.before = undefined;
    return f;
}

test('the park\'s intents are its own comment and card moves only, under any attempt id; another step\'s are not', async () => {
    const f = await unreadMove(true);
    f.store.putEffect({ ...f.effects()[0], id: `harness:${f.job.id}:park-comment:12`, status: 'uncertain' });
    expect(parkIntents(f.store, f.job).map(intent => intent.id.replace(f.job.id, 'job').replace(f.job.id, 'job')).sort())
        .toEqual(['harness:job:park:job:1:lane:issue-card', 'harness:job:park:job:1:lane:pr-card']);
});

test('a sent move that landed is settled, its Effect and its board update together; nothing is sent', async () => {
    const f = await unreadMove(true);
    expect(unconfirmedWrites(f.store, f.job)).toEqual([{ write: "the move of the pull request's card to Block", error: expect.stringContaining('HTTP 502 lost') }]);
    const moves = f.writes.moves.length;
    expect(await settleParkWrites(f.store, f.delivery.execute, f.job)).toEqual([]);
    expect(f.effects().every(e => e.status === 'verified')).toBe(true);
    expect(f.job.boardUpdates!.every(update => update.status === 'verified')).toBe(true);
    expect(f.writes.moves).toHaveLength(moves);
});

test('a sent move that never shows stays unread with the error its attempt left, and its update stays unsettled', async () => {
    const f = await unreadMove(false);
    const unread = await settleParkWrites(f.store, f.delivery.execute, f.job);
    expect(unread).toEqual([{ write: "the move of the pull request's card to Block", error: expect.stringContaining('HTTP 502 lost') }]);
    expect(unreadStopWords(unread)).toContain('is still uncertain; it needs read-back');
    expect(f.job.boardUpdates!.some(update => update.item === 'pr-card' && update.status === 'uncertain')).toBe(true);
});

test('a card move intent that is not to the park\'s field and Block lane is refused before it is read', async () => {
    const f = await unreadMove(false);
    const intent = f.effects().find(e => e.id.endsWith(':pr-card'))!;
    f.store.putEffect({ ...intent, payload: { ...intent.payload, option: 'done' } });
    const calls = f.state.calls.length;
    await expect(readParkWrite(f.store, f.delivery.execute, f.job, f.store.getEffect<Record<string, unknown>>(intent.id)!)).rejects.toThrow("is not this park's");
    expect(f.state.calls.length).toBe(calls);
});

test('a PR lane intent with an issue-card payload fails before any provider read, while a correctly bound retry settles', async () => {
    const f = await unreadMove(true), intent = f.effects().find(e => e.id.endsWith(':pr-card'))!;
    f.store.putEffect({ ...intent, target: 'project:issue-card', payload: { ...intent.payload, item: 'issue-card' } });
    const reads = f.state.calls.length;
    await expect(settleParkWrites(f.store, f.delivery.execute, f.job)).rejects.toThrow('is not this park');
    expect(f.state.calls).toHaveLength(reads);
    expect(f.store.getEffect(intent.id)?.status).toBe('uncertain');
    f.store.putEffect({ ...intent, status: 'rejected', dispatchedAt: '' });
    f.store.putEffect({ ...intent, id: `${intent.id}:retry-1` });
    expect(await settleParkWrites(f.store, f.delivery.execute, f.job)).toEqual([]);
    expect(f.store.getEffect(`${intent.id}:retry-1`)?.status).toBe('verified');
    expect(f.blockMoves()).toEqual(['issue-card>block', 'pr-card>block']);
});

test('uncertain park comment read-back uses the saved App installation before accessing the provider', async () => {
    const x = refusalFixture();
    try {
        x.f.state.loseResponse = (_p, args) => args.some(a => a.endsWith('/comments')) && args.includes('POST');
        await x.perform(); x.reopen();
        const id = 'harness:' + x.job.id + ':park-comment:1', intent = x.store.getEffect<Record<string, unknown>>(id)!;
        expect(intent.status).toBe('uncertain');
        const login = 'fixture-office[bot]';
        x.store.putEffect({ ...intent, payload: { ...intent.payload, author: login }, writer: {
            principal: 'app', projectId: x.store.project.id, repository: x.store.project.repository, operation: 'comment',
            appId: 100, installationId: 200, repositoryId: 300, login, grant: { kind: 'activation', activationEffectId: 'fixture' },
            binding: { adapter: intent.operation, target: intent.target },
        } });
        x.f.state.comments[0].user = { login };
        const principals: string[] = [], mutations = x.f.state.mutations.length;
        const execute: typeof x.delivery.execute = async (program, args, options) => {
            principals.push(currentPrincipal());
            return x.delivery.execute(program, args, options);
        };
        bindGitHubIdentity(x.store, { tokens: () => undefined });
        await expect(settleParkWrites(x.store, execute, x.job)).rejects.toThrow('issuer');
        expect(principals).toEqual([]);
        expect(x.store.getEffect(id)?.status).toBe('uncertain');
        const unused = async (): Promise<never> => { throw new Error('Unexpected synthetic token transport'); };
        const tokens = new InstallationTokens(100, { read: unused }, unused);
        vi.spyOn(tokens, 'token').mockImplementation(async request => ({ ...request, expiresAt: Date.now() + 1000000, token: 'fixture' }));
        bindGitHubIdentity(x.store, { tokens: () => tokens });
        expect(await settleParkWrites(x.store, execute, x.job)).toEqual([]);
        expect(principals).toEqual(['app:200']);
        expect(x.store.getEffect(id)?.status).toBe('verified');
        expect(x.f.state.mutations).toHaveLength(mutations);
    } finally { x.upstream.close(); cleanupFakes(); }
});
