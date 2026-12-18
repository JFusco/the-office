import { expect, test } from 'vitest';
import { projectCases } from '../../../../server/overlord/cases/projection';
import { validateReplay } from '../../../../server/overlord/cases/replay';
import { latest, observe, record } from '../../../../server/overlord/investigation/journal';
import { claimed } from './fixture';

test('the same redacted journal replays identically and a repeated checkpoint never repeats its note or receipt', () => {
    const { store, job, entry } = claimed();
    record(store, { ...entry, session: 'private-session' });
    expect(store.state.events.filter(e => e.kind === 'overlord-takeover')).toHaveLength(1);
    expect(store.state.outbox.some(row => row.id === 'ticket-job:' + job.id)).toBe(false);
    const intervention = { episode: entry.episode, action: 'reconcile' as const, receipt: 'readback', revision: 'prior' };
    store.finishClaim(entry.claim, 'completed');
    record(store, { ...entry, state: 'waiting', intervention, finding: entry.claim + ' Bearer xyz123 at /Users/hidden/run' });
    record(store, { ...entry, state: 'progressing', intervention, finding: 'Restricted ghp_AB1234567890' });
    const [item] = projectCases(store);
    expect(item).toMatchObject({ project: store.project.id, workId: job.id, state: 'active' });
    expect(item.outboxIds).toContain('ticket-job:' + job.id);
    expect(item.events.map(e => e.receipt)).toEqual(['', 'readback', '']);
    expect(JSON.stringify(item)).not.toContain(entry.claim);
    expect(JSON.stringify(item)).not.toMatch(/private-session|xyz123|hidden|ghp_AB/);
    expect(JSON.stringify(projectCases(store))).toBe(JSON.stringify([item]));
    expect(() => validateReplay({ ...item, session: 'private' } as never)).toThrow();
    expect(() => validateReplay({ ...item, events: [{ ...item.events[0], at: 'invalid' }] })).toThrow();
    store.db.prepare('UPDATE investigation_log SET thread=?').run('a'.repeat(64));
    expect(() => projectCases(store)).toThrow(/Unbound/);
});

test('an ended claim, an operator decision and a provider wait never read as currently acting', () => {
    const { store, entry } = claimed();
    store.finishClaim(entry.claim, 'interrupted');
    expect(projectCases(store)[0].state).toBe('waiting');
    for (const owner of ['operator','external'] as const) {
        record(store, { ...entry, state: 'waiting', takeover: { owner, reason: 'Dependency', episode: entry.episode, at: entry.at } });
        expect(projectCases(store)[0]).toMatchObject({ state: owner === 'operator' ? 'needs-you' : 'waiting', action: 'Dependency' });
    }
});

test('the original receipt survives a long run of tool checkpoints', () => {
    const { store, entry } = claimed();
    const intervention = { episode: entry.episode, action: 'reconcile' as const, receipt: 'original-proof', revision: 'first' };
    record(store, { ...entry, state: 'waiting', intervention });
    for (let i = 0; i < 68; i++) record(store, { ...entry, intervention, claim: 'new' });
    record(store, { ...entry, state: 'waiting', intervention: { ...intervention, receipt: 'new-proof' } });
    const [row] = projectCases(store);
    expect(row.events.map(e => e.receipt).filter(Boolean)).toEqual(['original-proof', 'new-proof']);
});

test.each(['none', 'takeover', 'intervention', 'both'] as const)('an unconfirmed case with %s stays in the journal without claiming open work', historical => {
    const { store, job, entry } = claimed();
    store.finishClaim(entry.claim, 'completed');
    job.status = 'cancelled';
    job.candidateCleanup.status = 'done';
    const takeover = { owner: 'operator' as const, reason: 'A decision was needed', episode: entry.episode, at: entry.at };
    const intervention = { episode: entry.episode, action: 'reconcile' as const, receipt: 'earlier-request', revision: 'prior' };
    record(store, { ...entry, state: 'unconfirmed',
        ...(historical === 'takeover' || historical === 'both' ? { takeover } : {}),
        ...(historical === 'intervention' || historical === 'both' ? { intervention } : {}) });
    expect(projectCases(store)).toEqual([]);
    expect(store.db.prepare('SELECT COUNT(*) n FROM investigation_log').get()?.n).toBe(2);
    job.status = 'blocked';
    expect(projectCases(store)[0].state).toBe(historical === 'takeover' || historical === 'both' ? 'needs-you' : 'waiting');
});

test('a resumed delivery follows progress while preserving its prior operator decision', () => {
    const { store, job, entry } = claimed();
    store.finishClaim(entry.claim, 'completed');
    const takeover = { owner: 'operator' as const, reason: 'Choose how to continue', episode: entry.episode, at: entry.at };
    record(store, { ...entry, state: 'waiting', takeover, next: takeover.reason });
    expect(projectCases(store)[0]).toMatchObject({ state: 'needs-you', owner: 'Joe', action: takeover.reason });
    job.status = 'working';
    observe(store, latest(store), []);
    expect(latest(store)[0]).toMatchObject({ state: 'progressing', takeover });
    const [item] = projectCases(store);
    expect(item).toMatchObject({ state: 'waiting', owner: 'Overlord', action: 'Following delivery',
        next: 'Watch the original delivery through completion.' });
    expect(item.events).toContainEqual(expect.objectContaining({ action: 'Waiting for evidence', detail: takeover.reason }));
});
