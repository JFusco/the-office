import { unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import * as holds from '../../../../server/office/project-holds';
import { harperOffer } from '../../../../server/knowledge/brain/harper-requests';
import { senderApproval } from '../../../../server/knowledge/brain/harper-sender';
import { lifetime, pruneRequests } from '../../../../server/knowledge/brain/harper-source';
import { fixture } from './harper-fixture';

test.each(['SWITCH', 'CONFIG'])('sender %s added later never revives a staging-only proposal', async scenario => {
    const { directory, store, authorize, run, requestId, request } = fixture();
    if (scenario === 'SWITCH') vi.stubEnv('OFFICE_HARPER_SEND', undefined);
    else unlinkSync(join(directory, 'harper-sender.json'));
    await run();
    authorize();
    vi.stubEnv('OFFICE_HARPER_SEND', '1');
    expect(requestId()).toHaveLength(36);
    expect(request()).toBeUndefined();
    expect(store.state.knowledge!.retrospectives).toHaveLength(1);
});

test.each(['skip', 'disabled', 'paused', 'draining', 'grant', 'replaced', 'changed-source', 'changed-digest',
    'age', 'future', 'job', 'validation', 'closeout', 'changed-time', 'hold', 'SEND', 'INBOX', 'PREVIEW'])('recheck %s before transfer', async scenario => {
    const { run, store, directory, advance, records, request, authorize, done } = fixture();
    await run();
    expect(request()).toBeDefined();
    if (scenario === 'skip') records.apply({ action: 'rate-brain-suggestion', key: records.rows()[0].key, rating: 'Skip' });
    if (scenario === 'disabled') records.apply({ action: 'configure-brain-suggestions', enabled: false });
    if (scenario === 'paused') store.state.paused = true;
    if (scenario === 'draining') store.state.draining = true;
    if (scenario === 'grant') unlinkSync(join(directory, 'harper-inbox.json'));
    if (scenario === 'replaced') { unlinkSync(join(directory, 'harper-sender.json')); authorize(); }
    if (scenario === 'changed-source') store.db.exec("UPDATE brain_preview SET entry='{}'");
    if (scenario === 'changed-digest') store.db.exec("UPDATE harper_inbox_requests SET lesson='changed'");
    if (scenario === 'age') advance(lifetime);
    if (scenario === 'future') advance(-1);
    if (scenario === 'hold') vi.spyOn(holds, 'holdReason').mockReturnValue('held');
    if (scenario === 'changed-time') store.db.exec('UPDATE harper_inbox_requests SET created=created-1');
    if (scenario === 'closeout') done.steps.at(-1)!.result.summary = 'changed';
    if (scenario === 'job') done.mergeCommit = 'f'.repeat(40);
    if (scenario === 'validation') done.steps[0].result.summary = 'different';
    if (['SEND', 'INBOX', 'PREVIEW'].includes(scenario)) vi.stubEnv('OFFICE_HARPER_' + scenario, undefined);
    expect(request()).toBeUndefined();
});

test.each(['skipped', 'revoked', 'corrupt', 'tampered', 'terminal', 'held'])(
    'free stale %s slots before admission while protecting a temporary hold and local history', async mode => {
        const { run, store, records, authorize, directory } = fixture();
        await run();
        const { db } = store;
        if (mode === 'skipped') records.apply({ action: 'rate-brain-suggestion', key: records.rows()[0].key, rating: 'Skip' });
        if (mode === 'revoked') { unlinkSync(join(directory, 'harper-sender.json')); authorize(); }
        if (mode === 'corrupt') db.exec("UPDATE brain_preview SET entry='{'");
        if (mode === 'tampered') db.exec("UPDATE harper_inbox_delivery SET witness='invalid'");
        if (mode === 'terminal') db.exec("UPDATE harper_inbox_delivery SET status='shadow'");
        if (mode === 'held') vi.spyOn(holds, 'holdReason').mockReturnValue('held');
        store.transaction(() => pruneRequests(store, senderApproval(store)!));
        expect(db.prepare('PRAGMA foreign_keys').get()?.foreign_keys).toBe(1);
        const expected = mode === 'held' ? 1 : 0;
        expect(db.prepare('SELECT * FROM harper_inbox_requests').all()).toHaveLength(expected);
        expect(db.prepare('SELECT * FROM harper_inbox_delivery').all()).toHaveLength(expected);
        expect(db.prepare('SELECT * FROM brain_preview').all()).toHaveLength(1);
    });

test('a hold at review time cannot become a send when lifted', async () => {
    const { run, store } = fixture();
    const hold = vi.spyOn(holds, 'holdReason').mockReturnValue('held');
    await run();
    hold.mockRestore();
    await run();
    expect(store.state.knowledge!.retrospectives).toHaveLength(1);
    expect(store.db.prepare("SELECT name FROM sqlite_schema WHERE name LIKE 'harper_inbox_%'").all()).toHaveLength(0);
});

test('staging-only rows stay local and consume capacity through ordinary expiry after sender activation', async () => {
    const { run, store, requestId, advance, proposal, rows } = fixture();
    vi.stubEnv('OFFICE_HARPER_SEND', undefined);
    await run();
    const original = requestId();
    vi.stubEnv('OFFICE_HARPER_SEND', '1');
    const offer = harperOffer(store, proposal.when + ' ' + proposal.check)!;
    const stage = () => store.transaction(() => offer.record({ ...proposal, key: rows()[0].key }));
    stage();
    expect(requestId()).toBe(original);
    expect(store.db.prepare('SELECT * FROM harper_inbox_delivery').all()).toHaveLength(0);
    advance(lifetime);
    const other = harperOffer(store, 'pagination of records')!;
    store.transaction(() => other.record({ key: 'new', when: 'pagination', check: 'records',
        practice: 'compare collected records with expected records', why: 'avoid duplicate records' }));
    expect(store.db.prepare('SELECT * FROM harper_inbox_requests WHERE request=?').get(original)).toBeUndefined();
});

test('sender replacement during the first review retains only the local staging reference', async () => {
    const { store, directory, run, authorize, proposal, requestId, request } = fixture();
    await run(async (_, schema) => {
        unlinkSync(join(directory, 'harper-sender.json'));
        authorize();
        return schema.parse({ summary: 'Accepted', lessons: [], brainSuggestion: proposal });
    });
    expect(requestId()).toHaveLength(36);
    expect(store.db.prepare("SELECT name FROM sqlite_schema WHERE name='harper_inbox_delivery'").get()).toBeUndefined();
    expect(request()).toBeUndefined();
    expect(store.state.knowledge!.retrospectives).toHaveLength(1);
});
