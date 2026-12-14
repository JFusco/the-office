import { afterEach, expect, test, vi } from 'vitest';
import { promoteRoute } from '../../../../../server/github/identity/route-activation';
import { githubIdentity } from '../../../../../server/github/identity/identity-runtime';
import { SCOPED_READS } from '../../../../../server/github/identity/app-trial/scoped-read-report';
import type { EditTrialResult } from '../../../../../server/github/identity/app-trial/trial-pr-edit';
import { appBlock, PACKET } from './support/trial-fixture';
import { AFTER, APP_PRINCIPAL, BEFORE, editOffice, entryFor, NUMBER, operatorEdit, REPO, TARGET, TITLE, type EditOffice, type Description } from './support/edit-fixture';

const holds = vi.hoisted(() => ({ value: {} as Record<string, string> }));
vi.mock('../../../../../server/office/project-holds', async original => ({
    ...await original<typeof import('../../../../../server/office/project-holds')>(),
    holdReason: (_project: unknown, key: string) => holds.value[key],
}));

let f: EditOffice | undefined;
afterEach(() => { f?.cleanup(); f = undefined; holds.value = {}; });
function edited(openedByApp = false): Description {
    const pr: Description = { title: TITLE, body: 'Draft', includesCreatedEdit: false, lastEditedAt: null, edits: [], openedByApp };
    operatorEdit(pr, BEFORE);
    return pr;
}
const promote = (office: EditOffice) => {
    const active = { mode: 'office-app' as const, proofEffectIds: [office.packet.effectId] };
    return promoteRoute(office.store, appBlock({ 'pr-edit': active })!, 'pr-edit', active);
};

test('check binds the packet read-only: no intent, no token and no PATCH, after reading every adapter read as the operator', async () => {
    f = editOffice();
    await expect(f.run('check')).resolves.toMatchObject({ mode: 'check', status: 'none', dispatched: false, qualified: false, target: TARGET });
    expect([f.effects(), f.counts.tokens, f.counts.patches]).toEqual([[], 0, []]);
    expect(new Set(f.counts.calls.map(call => call.principal))).toEqual(new Set(['operator']));
});

test.each<[string, (office: EditOffice) => void, RegExp]>([
    ['a changed body', office => { operatorEdit(office.pr, `${BEFORE} changed`); }, /not the approved pre-state/],
    ['an edit restored to the same text', office => { operatorEdit(office.pr, 'x'); operatorEdit(office.pr, BEFORE); }, /not the approved pre-state/],
    ['no closing link to the bound issue', office => { office.hooks.links = () => []; }, /does not read as approved: .*closing-references differs/],
    ['a held pull request', () => { holds.value = { [`GH-${NUMBER}`]: 'Joe holds it.' }; }, /is held/],
    ['an Office job owning the pull request', office => { (office.store.state.coordination ??= {} as never).jobs = [{ pr: NUMBER, status: 'watching' } as never]; }, /owns pull request/],
])('check refuses %s and creates nothing', async (_name, change, error) => {
    f = editOffice();
    change(f);
    await expect(f.run('check')).rejects.toThrow(error);
    expect([f.effects(), f.counts.tokens, f.counts.patches]).toEqual([[], 0, []]);
});

test('run sends exactly one body-only PATCH as the App, reads every adapter read under that token first, and qualifies the first edit', async () => {
    f = editOffice();
    const result = await f.run();
    expect(result).toMatchObject({ status: 'verified', dispatched: true, qualified: true,
        writer: { principal: 'app', login: PACKET.botLogin, botId: PACKET.botId, grant: 'trial' },
        qualification: { target: TARGET, transition: 'pull request description first edited', actor: { login: PACKET.botLogin, id: PACKET.botId } },
        reads: { principal: APP_PRINCIPAL, reads: SCOPED_READS.map(read => ({ read, outcome: 'ok' })) } });
    expect(f.counts.patches).toEqual([{ principal: APP_PRINCIPAL, input: { body: AFTER } }]);
    expect(f.counts.permissions).toEqual([{ pull_requests: 'write' }]);
    expect(f.counts.issued).toEqual([{ installationId: PACKET.installationId, repositoryId: PACKET.repositoryId }]);
    expect(f.pr).toMatchObject({ title: TITLE, body: AFTER });
    expect(f.store.getEffect(f.packet.effectId)).toMatchObject({ operation: 'github-pr-edit-trial', authorization: 'joe-approved-app-trial',
        work: { kind: 'pr', id: String(NUMBER) }, patchObservation: { firstRead: { source: 'dispatch', status: 'observed', comparison: 'multiple-new-edits' } },
        receipt: { scopedReads: { principal: APP_PRINCIPAL } } });
    // Every call the check and dispatch made is a fixed read, except the one PATCH.
    const writes = f.counts.calls.filter(call => call.args.includes('PATCH'));
    expect(writes).toHaveLength(1);
    // Running it again, even after a restart, is the read-back of the verified Effect: no second PATCH.
    f.reopen();
    await expect(f.run()).resolves.toMatchObject({ status: 'verified', qualified: true });
    expect(f.counts.patches).toHaveLength(1);
    // The proof promotes once the configuration names it.
    expect(promote(f)).toEqual({ ok: true, activationId: f.packet.effectId });
});

test('a description edited before has its next edit qualified by the shared comparison', async () => {
    f = editOffice(edited());
    await expect(f.run()).resolves.toMatchObject({ status: 'verified', qualified: true, qualification: { transition: 'pull request description edited' } });
    expect(f.counts.patches).toHaveLength(1);
});

test('a human-edited PR opened by the App delivers without qualifying or promoting', async () => {
    f = editOffice(edited(true));
    await expect(f.run()).resolves.toMatchObject({ status: 'verified', dispatched: true, qualified: false, qualification: null,
        receipt: { openerId: PACKET.botId } });
    const saved = f.store.getEffect(f.packet.effectId)!;
    expect(saved.patchObservation?.firstRead).toMatchObject({ source: 'dispatch', status: 'observed', comparison: 'app-edit-request-window-unknown' });
    expect(saved.qualification).toBeUndefined();
    expect(f.counts.patches).toHaveLength(1);
    expect(promote(f)).toMatchObject({ ok: false });
});

test('a forbidden App-scoped read rejects the trial unsent, reports every read, and leaves the baseline never edited', async () => {
    f = editOffice();
    f.hooks.read = (kind, principal) => { if (kind === 'linked-issue' && principal !== 'operator') throw new Error('gh: Resource not accessible by integration (HTTP 403)'); };
    await expect(f.run('check')).resolves.toMatchObject({ status: 'none' });
    const result = await f.run() as EditTrialResult;
    expect(result).toMatchObject({ status: 'rejected', dispatched: false, qualified: false, reads: { principal: APP_PRINCIPAL } });
    expect(result.reads!.reads.filter(read => read.outcome !== 'ok')).toEqual([{ read: 'linked-issue', outcome: 'forbidden', detail: expect.stringContaining('HTTP 403') }]);
    expect(f.store.getEffect(f.packet.effectId)!.error).toContain('linked-issue forbidden');
    expect([f.counts.patches, f.pr.edits]).toEqual([[], []]);
    f.reopen();
    await expect(f.run()).rejects.toThrow(/already refused or rejected/);
    expect(f.counts.patches).toEqual([]);
});

test('a head that moves in the last history read before the PATCH rejects the trial unsent', async () => {
    f = editOffice();
    let moved = false;
    // The REST target read still shows the approved head; only the final pre-state history read has moved.
    f.hooks.history = (answer, principal) => {
        if (principal === APP_PRINCIPAL && f!.counts.calls.filter(call => call.principal === APP_PRINCIPAL && call.input?.includes('userContentEdits')).length >= 3) {
            moved = true; answer.headRefOid = 'd'.repeat(40);
        }
    };
    const result = await f.run() as EditTrialResult;
    expect(moved).toBe(true);
    expect(result).toMatchObject({ status: 'rejected', dispatched: false });
    expect(f.store.getEffect(f.packet.effectId)!.error).toMatch(/not open at its approved head and base/);
    expect(f.counts.patches).toEqual([]);
});

test('check returns the operator read report; a rejected run keeps every outcome on its saved receipt', async () => {
    f = editOffice();
    await expect(f.run('check')).resolves.toMatchObject({ reads: { principal: 'operator', reads: SCOPED_READS.map(read => ({ read, outcome: 'ok' })) } });
    f.hooks.read = (kind, principal) => { if (kind === 'closing-link' && principal !== 'operator') throw new Error('gh: Not Found (HTTP 404)'); };
    await expect(f.run()).resolves.toMatchObject({ status: 'rejected' });
    const saved = f.store.getEffect(f.packet.effectId)!;
    expect(saved.receipt).toEqual({ scopedReads: { principal: APP_PRINCIPAL, reads: expect.arrayContaining([expect.objectContaining({ read: 'closing-link', outcome: 'not-found' })]) } });
    expect(f.counts.patches).toEqual([]);
});

test('a person editing and restoring the text during the App-scoped reads rejects the trial unsent', async () => {
    f = editOffice();
    let once = false;
    f.hooks.read = (kind, principal) => {
        if (kind === 'dependency-bot-body' && principal !== 'operator' && !once) { once = true; operatorEdit(f!.pr, 'x'); operatorEdit(f!.pr, BEFORE); }
    };
    await expect(f.run()).resolves.toMatchObject({ status: 'rejected', dispatched: false });
    expect(f.store.getEffect(f.packet.effectId)!.error).toMatch(/changed before dispatch/);
    expect(f.counts.patches).toEqual([]);
});

test('a lost response is read back under the saved writer, never resent and never qualified', async () => {
    const office = f = editOffice(), id = office.packet.effectId;
    const report = { principal: APP_PRINCIPAL, reads: SCOPED_READS.map(read => ({ read, outcome: 'ok' })) };
    office.hooks.lose = true;
    office.hooks.beforePatch = () => expect(office.store.getEffect(id)).toMatchObject({ status: 'dispatching', receipt: { scopedReads: report } });
    const first = await office.run() as EditTrialResult;
    expect(first).toMatchObject({ status: 'uncertain', dispatched: true, qualified: false, receipt: null, reads: report });
    const callsBeforeReconciliation = office.counts.calls.length;
    office.hooks.lose = false;
    office.reopen();
    expect(office.store.getEffect(id)?.receipt).toEqual({ scopedReads: first.reads });
    const recovered = await office.run();
    expect(recovered).toMatchObject({ status: 'verified', qualified: false, qualification: null, reads: first.reads,
        receipt: { contentSha256: expect.any(String), scopedReads: first.reads } });
    const saved = office.store.getEffect(id)!;
    expect(saved.receipt).toEqual(recovered.receipt);
    expect(saved.qualification).toBeUndefined();
    expect(saved.patchObservation?.firstRead?.source).toBe('reconciliation');
    expect(office.counts.calls.slice(callsBeforeReconciliation)).toEqual([
        { args: ['gh', 'api', `repos/${REPO}/pulls/${NUMBER}`], principal: APP_PRINCIPAL },
        { args: ['gh', 'api', 'graphql', '--input', '-'], principal: APP_PRINCIPAL, input: expect.stringContaining('userContentEdits') },
    ]);
    expect(office.counts.patches).toHaveLength(1);
    expect(promote(office)).toMatchObject({ ok: false });
});

test.each([['a never-edited', false], ['an edited', true]] as const)('a person\'s edit racing the PATCH on %s description leaves the trial delivered but unqualified', async (_name, before) => {
    f = editOffice(before ? edited() : undefined);
    f.hooks.beforePatch = () => operatorEdit(f!.pr, `${BEFORE} (a person)`);
    await expect(f.run()).resolves.toMatchObject({ status: 'verified', dispatched: true, qualified: false, qualification: null });
    expect(f.store.getEffect(f.packet.effectId)!.patchObservation!.firstRead).toMatchObject({ source: 'dispatch', status: 'observed', comparison: 'multiple-new-edits' });
    expect(f.counts.patches).toHaveLength(1);
    expect(promote(f)).toMatchObject({ ok: false });
});

test('the route must select the designated trial: an undesignated config refuses before any intent or token', async () => {
    f = editOffice();
    f.configure({});
    await expect(f.run()).rejects.toThrow(/no pending pr-edit trial/);
    f.configure({ 'pr-edit': { ...entryFor(f.packet), effectId: 'office-app-trial:the-office:pr-edit:other' } });
    await expect(f.run()).rejects.toThrow(/does not name this Effect/);
    expect([f.effects(), f.counts.tokens, f.counts.patches]).toEqual([[], 0, []]);
});

test('the command route sends a comment packet to the comment trial unchanged', async () => {
    f = editOffice();
    expect(githubIdentity(f.store).config()!.writes['the-office']['pr-edit']).toMatchObject({ adapter: 'github-pr-edit-trial' });
    // Routed to the comment trial, which looks for its own `comment` entry and finds none.
    await expect(f.run('check', PACKET)).rejects.toThrow(/no pending comment trial/);
    expect([f.effects(), f.counts.tokens]).toEqual([[], 0]);
});

test('a typical description packet fits the Office command request limit', () => {
    f = editOffice();
    const text = JSON.stringify({ action: 'app-trial-comment', appTrial: { mode: 'run', packet: f.packet } });
    expect(Buffer.byteLength(text)).toBeLessThan(4096);
});
