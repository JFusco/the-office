import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { backup } from 'node:sqlite';
import { afterEach, expect, test } from 'vitest';
import { operatorRollbackCredential } from '../../../server/github/identity/child-credentials';
import { currentWriteCredential } from '../../../server/github/identity/write-credential-scope';
import { bindGitHubIdentity } from '../../../server/github/identity/identity-runtime';
import { Store } from '../../../server/store/store';
import { hoursCorrectionId } from '../../../server/time/hours-history';
import { settleHoursCorrection } from '../../../server/time/hours-correction-readback';
import { timeLedger, TimeLedger } from '../../../server/time/time-ledger';
import { readBackTime } from '../../../server/time/time-readback';
import type { command } from '../../../server/workers/process';
import { hoursFixture, restoreCorrection, savedProof } from './hours-fixture';

const stores: Store[] = [], roots: string[] = [];
afterEach(() => {
    stores.splice(0).forEach(store => store.close());
    roots.splice(0).forEach(root => rmSync(root, { recursive: true, force: true }));
});

function setup() {
    const fixture = hoursFixture(), { store } = fixture;
    stores.push(store);
    bindGitHubIdentity(store, { config: () => undefined });
    const proof = savedProof(fixture);
    const effectId = hoursCorrectionId(store, proof.publicationId);
    let writes = 0;
    const lost: typeof command = async (...args) => {
        if (args[2]?.readOnly) return fixture.execute(...args);
        writes++;
        throw new Error('sensitive provider output');
    };
    return { ...fixture, effectId, proof, lost, writes: () => writes };
}

test.each(['dispatching', 'uncertain', 'verified'] as const)('the scheduler reconciles a restart at %s without another send', async stage => {
    const { store, board, retry, proof, lost, effectId, writes } = setup();
    restoreCorrection(store, proof);
    board.value = proof.intendedValue;
    board.updatedAt = store.clock.now().toISOString();
    // Reopen the two adjacent crash windows as well as an uncertain dispatch.
    if (stage !== 'uncertain') store.updateEffect(effectId, 'uncertain', intent => {
        intent.status = stage;
        intent.error = '';
        if (stage === 'verified') {
            intent.receipt = { value: board.value, updatedAt: board.updatedAt };
            intent.verifiedAt = board.updatedAt;
        }
    });
    const root = mkdtempSync(join(tmpdir(), 'office-hours-')), path = join(root, 'office.sqlite');
    roots.push(root);
    await backup(store.db, path);
    const reopened = new Store(path, store.project, root, store.clock);
    stores.push(reopened);
    bindGitHubIdentity(reopened, { config: () => undefined });
    reopened.recover();
    await readBackTime(reopened, retry.id, lost);
    expect(reopened.getEffect(effectId)?.status).toBe('verified');
    expect(timeLedger(reopened).entries[0].status).toBe('posted');
    expect(timeLedger(reopened).publications?.at(-1)?.id).toBe(effectId);
    await readBackTime(reopened, retry.id, lost);
    expect(timeLedger(reopened).publications?.filter(row => row.id === effectId)).toHaveLength(1);
    expect(writes()).toBe(0);
});

test.each(['uncertain', 'verified'] as const)('a saved operator rollback still scopes the %s receipt read', async stage => {
    const { store, board, retry, proof, lost, effectId, writes } = setup();
    restoreCorrection(store, proof);
    board.value = proof.intendedValue;
    board.updatedAt = store.clock.now().toISOString();
    store.updateEffect(effectId, 'uncertain', intent => {
        intent.writer!.grant = { kind: 'operator', revokes: 'prior' };
        intent.status = stage;
        if (stage === 'verified') {
            intent.receipt = { value: board.value, updatedAt: board.updatedAt };
            intent.verifiedAt = board.updatedAt;
        }
    });
    const reads: ReturnType<typeof currentWriteCredential>[] = [];
    expect(await settleHoursCorrection(store, retry.id, async (...args) => {
        reads.push(currentWriteCredential());
        return lost(...args);
    })).toBe(true);
    expect(reads).toEqual([operatorRollbackCredential()]);
    expect(currentWriteCredential()).toBeUndefined();
    expect(writes()).toBe(0);
});

test.each(['earlier', 'conflicting', 'stale timestamp', 'permission lost', 'new work'])('an uncertain correction stays read-only when %s', async change => {
    const { store, proof, board, lost, retry, ledger, addWork, effectId, writes } = setup();
    const entry = ledger.entries[0], originalNote = retry.readbackNote;
    const covered = structuredClone(retry.covered), baseline = structuredClone(ledger.baselines![retry.key]);
    entry.detail = originalNote;
    restoreCorrection(store, proof);
    if (change !== 'earlier') board.value = change === 'conflicting' ? 4 : proof.intendedValue;
    if (change !== 'stale timestamp') board.updatedAt = store.clock.now().toISOString();
    if (change === 'permission lost') board.canUpdate = false;
    if (change === 'new work') addWork();
    await readBackTime(store, retry.id, lost);
    expect(entry.detail).toContain('Hours correction dispatched.');
    expect(entry.detail).toContain(change === 'new work' ? 'local hours measurement' : 'exact provider receipt');
    expect(store.state.outbox.find(item => item.id === `time:${entry.id}`)?.detail).toBe(change === 'new work'
        ? 'The Office sent a correction, then the local hours record changed. Compare the latest hours with the GitHub board before making another change.'
        : 'The Office sent a correction but couldn’t confirm the new hours. Check the total on the GitHub board before making another change.');
    const detail = entry.detail;
    expect(await settleHoursCorrection(store, retry.id, lost)).toBe(false);
    await new TimeLedger(store, lost).sync(retry.key);
    expect(store.getEffect(effectId)?.status).toBe('uncertain');
    expect(entry).toMatchObject({ ...covered[0], status: 'uncertain', detail });
    expect(retry).toMatchObject({ status: 'uncertain', readbackNote: originalNote, covered });
    expect(ledger.baselines![retry.key]).toEqual(baseline);
    expect(store.state.events.filter(event => event.kind === 'time-readback')).toHaveLength(1);
    expect(writes()).toBe(0);
});

test.each(['scheduler', 'manual'])('a late %s read cannot overwrite a verified correction', async source => {
    const { store, proof, board, lost, retry, ledger, effectId, writes } = setup();
    const ordinary: typeof command = async () => {
        restoreCorrection(store, proof);
        board.value = proof.intendedValue;
        board.updatedAt = store.clock.now().toISOString();
        await settleHoursCorrection(store, retry.id, lost);
        if (source === 'manual') throw new Error('late read failure');
        return JSON.stringify({ data: { node: null } });
    };
    if (source === 'scheduler') await readBackTime(store, retry.id, ordinary);
    else await new TimeLedger(store, ordinary).sync(retry.key);
    expect(ledger.entries[0]).toMatchObject({ status: 'posted', detail: ledger.publications?.at(-1)?.detail });
    expect(store.getEffect(effectId)?.status).toBe('verified');
    expect(writes()).toBe(0);
});

test.each([false, true])('a read-back conflict after an interrupted commit preserves the current entry (concurrent settlement %s)', async concurrent => {
    const { store, proof, board, ledger, lost, effectId, retry, writes } = setup();
    restoreCorrection(store, proof);
    const savedReceipt = { value: proof.intendedValue, updatedAt: store.clock.now().toISOString() };
    store.updateEffect(effectId, 'uncertain', intent => {
        intent.status = 'verified';
        intent.error = '';
        intent.verifiedAt = store.clock.now().toISOString();
        intent.receipt = savedReceipt;
    });
    Object.assign(board, savedReceipt);
    await readBackTime(store, retry.id, async (...args) => {
        if (concurrent) expect(await settleHoursCorrection(store, retry.id, lost)).toBe(true);
        board.updatedAt = '2026-12-01T16:00:03.000Z';
        return lost(...args);
    });
    const publication = ledger.publications?.at(-1);
    if (concurrent) {
        expect(publication?.id).toBe(effectId);
        expect(ledger.entries[0]).toMatchObject({ status: 'posted', detail: publication?.detail });
        expect(store.state.events.some(event => event.kind === 'time-readback')).toBe(false);
    } else {
        expect(publication?.id).toBe(retry.id);
        expect(ledger.entries[0]).toMatchObject({ status: 'uncertain', detail: expect.stringContaining('exact provider receipt') });
    }
    expect(writes()).toBe(0);
});
