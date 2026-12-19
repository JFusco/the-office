import { mkdirSync, realpathSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test, vi } from 'vitest';
import { currentOutbox } from '../../../../server/conversations/current-outbox';
import { projectCases } from '../../../../server/overlord/cases/projection';
import { actionContext } from '../../../../server/overlord/investigation/outbox-evidence';
import { supplement } from '../../../../server/overlord/investigation/inventory';
import { latest, record } from '../../../../server/overlord/investigation/journal';
import { leads } from '../../../../server/overlord/investigation/sources';
import { investigate, type Turn } from '../../../../server/overlord/investigation/session';
import { candidates, reserve, runInvestigation } from '../../../../server/overlord/investigation/wake';
import { available } from '../../../../server/overlord/supervision/inbox';
import { stopped } from '../recovery-fixture';

const answer: Turn = { read: '', command: '', finding: 'Checking with the original owner', next: 'Read the disposition',
    revisitMinutes: 0, briefTeam: false, takeover: { owner: 'external', operation: null, reason: 'Awaiting proof', description: null } };
test('ticketless action reaches the full investigator with private evidence and without write authority', async () => {
    const { store, dir, commit } = stopped();
    store.state.intake = { ...store.state.intake, status: 'blocked', error: 'Unexpected observation failure ghp_abcdefgh123 https://private.example/path' };
    const read = () => supplement(store, [], currentOutbox(store), () => 'clear');
    const candidate = candidates(store, read).find(c => c.lead.work.id === 'intake')!;
    const entry = reserve(candidate, commit)!;
    expect(entry.owner).toBe('unknown');
    expect(available(store, candidate.lead)).toBeUndefined();
    expect(projectCases(store)[0].state).toBe('active');
    const root = realpathSync(dir);
    mkdirSync(join(root, 'overlord'), { mode: 0o700 });
    let turns = 0;
    await runInvestigation(candidate, entry, () => true, (current, save) =>
        investigate(store, entry, root, { repo: dir, supervise: true } as never, current, save, vi.fn(async () => 'read'),
            async ({ prompt }) => {
                expect(prompt).toContain('Unexpected observation failure');
                expect(prompt).toContain('"role":"pm"');
                expect(prompt).not.toContain('abcdefgh123');
                expect(prompt).not.toContain('private.example');
                expect(prompt).toContain('"capabilities":[]');
                return { session: 'test', provider: 'codex', model: 'test', effort: null,
                    result: turns++ ? answer : { ...answer, read: 'history', takeover: null } };
            }));
    expect(turns).toBe(2);
    expect(JSON.stringify(latest(store))).not.toContain('Unexpected observation failure');
    expect(latest(store)[0].nextAt).toBeTruthy();
    expect(store.activeClaims()).toHaveLength(0);
});

test.each(['provider', 'outbox'])('a %s incident cannot restore links removed from the outbox context', kind => {
    const { store, incident, commit } = stopped();
    const id = kind === 'provider' ? 'intake' : 'lesson-digest';
    const detail = 'Source check failed at https://private.example/path';
    const action = { id, status: 'open', role: 'pm', title: 'Check source', ticket: '', detail };
    Object.assign(incident.subjects[0], { kind, id, stage: id, evidence: detail });
    const read = () => supplement(store, leads(store, [], [incident], () => 'unknown'), [action as never], () => 'unknown');
    const candidate = candidates(store, read)[0];
    expect(candidate.lead.actionBinding).toBeDefined();
    expect(candidate.lead.signals.join(' ')).toContain('Source check failed at [link]');
    reserve(candidate, commit);
    expect(JSON.stringify(latest(store))).not.toContain('private.example');
});

test.each(['during', 'after'])('a question hidden %s the first turn stays due until the original answer is confirmed', async timing => {
    const { store, commit } = stopped();
    store.state.knowledge!.enabled = true;
    const message = { ...store.state.messages[0], id: 'initial', from: 'pm' as const, question: 'Private wording' };
    store.state.messages = [message];
    const read = () => supplement(store, [], currentOutbox(store), () => 'unknown');
    const candidate = candidates(store, read)[0], entry = reserve(candidate, commit)!;
    entry.finding = 'Read the answer';
    const response = { ...message, id: 'answer', from: 'human' as const, question: '', actionId: 'question:initial',
        status: 'answered' as const, contextProject: 'foreign', error: '' };
    await runInvestigation(candidate, entry, () => true, async current => {
        if (timing === 'during') {
            store.state.messages.push(response);
            expect(current()).toBe(false);
        }
        return answer;
    });
    if (timing === 'after') store.state.messages.push(response);
    else {
        expect(latest(store)[0].state).toBe('interrupted');
        expect(latest(store)[0].takeover).toBeUndefined();
    }
    expect(read()).toHaveLength(0);
    expect(candidates(store, read)).toHaveLength(0);
    const waiting = latest(store)[0];
    expect(waiting.state).toBe('unconfirmed');
    expect(waiting.nextAt).toBeTruthy();
    expect(projectCases(store)[0]).toMatchObject({ id: waiting.id, state: 'waiting', nextAt: waiting.nextAt });
    expect(JSON.stringify(waiting)).not.toContain('Private wording');
    record(store, { ...waiting, nextAt: waiting.at });
    expect(candidates(store, read)).toHaveLength(0);
    const recheck = candidates(store, read, () => true, true)[0];
    expect(recheck.lead.awaitingProof).toBe(true);
    expect(available(store, recheck.lead)).toBeUndefined();
    const check = reserve(recheck, commit)!;
    await runInvestigation(recheck, check, () => true, async current => {
        response.contextProject = store.project.id;
        expect(current()).toBe(false);
        return answer;
    });
    expect(candidates(store, read)).toHaveLength(0);
    expect(latest(store)[0].state).toBe('verified');
    expect(store.state.knowledge!.pending.map(p => p.source)).toEqual([{ kind: 'message', id: message.id }]);
});

test('an updated digest binds current evidence but retains every undecided proposal across reservations', async () => {
    const { store, commit } = stopped();
    const proposals = [{ id: 'a', statement: 'First', status: 'proposed' }, { id: 'b', statement: 'Second', status: 'proposed' }];
    store.state.knowledge!.officeProposals = proposals as never;
    const read = () => supplement(store, [], currentOutbox(store), () => 'unknown');
    const take = async () => {
        const candidate = candidates(store, read, () => true, true)[0], entry = reserve(candidate, commit)!;
        await runInvestigation(candidate, entry, () => true, async () => answer);
        return entry;
    };
    const first = await take();
    const hidden = proposals.shift()!;
    const second = await take();
    expect(second.id).toBe(first.id);
    expect(second.actionBinding?.revision).not.toBe(first.actionBinding?.revision);
    expect(second.actionBinding?.decisions).toEqual(['office-lesson:b']);
    expect(second.decisionIds).toEqual(['office-lesson:a', 'office-lesson:b']);
    expect(actionContext(store, second.work.id, second.actionBinding)).toMatchObject({ detail: expect.stringContaining('Second') });
    proposals[0].status = 'declined';
    expect(candidates(store, read, () => true, true)).toHaveLength(0);
    expect(latest(store)[0].state).toBe('unconfirmed');
    proposals.push({ ...hidden, status: 'accepted' });
    expect(candidates(store, read, () => true, true)).toHaveLength(0);
    expect(latest(store)[0]).toMatchObject({ state: 'verified', id: first.id });
});

test('the legacy investigation never reads outbox details from an older supervised reservation', async () => {
    const { store, dir, commit } = stopped();
    store.state.intake = { ...store.state.intake, status: 'blocked', error: 'Operator-only original detail' };
    const read = () => supplement(store, [], currentOutbox(store), () => 'unknown');
    const candidate = candidates(store, read)[0], entry = reserve(candidate, commit)!;
    const root = realpathSync(dir);
    mkdirSync(join(root, 'overlord'), { mode: 0o700 });
    await runInvestigation(candidate, entry, () => true, (current, save) =>
        investigate(store, entry, root, { repo: dir } as never, current, save, vi.fn(async () => 'read'),
            async ({ prompt }) => {
                expect(prompt).not.toContain('Operator-only original detail');
                expect(prompt).not.toContain('"outbox":');
                const { takeover, ...result } = answer;
                return { session: 'test', provider: 'codex', model: 'test', effort: null, result };
            }));
    expect(latest(store)[0].state).toBe('waiting');
});
