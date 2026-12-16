import { expect, test } from 'vitest';
import { assignmentDiagnostics } from '../../../server/it/assignment-diagnostics';
import { boundedDiagnostics, DIAGNOSTICS_CHARACTER_LIMIT } from '../../../server/it/bounded-diagnostics';
import { diagnosticFixture } from './diagnostic-fixture';
import { z } from 'zod';
import { itChatPrompt } from '../../../server/conversations/prompts/conversations';
import { concernsInvestigation } from '../../../server/it/investigations/follow-up-request';
import type { command } from '../../../server/workers/process';
import { WorkerRuntime } from '../../../server/workers/worker-runtime';

/** The provider refused investigation prompts from this many characters on Dec 5. */
const PROVIDER_INPUT_LIMIT = 1048576;

function longHistory(count: number) {
    const f = diagnosticFixture();
    f.store.clock = { ...f.store.clock, now: () => new Date('2026-11-05T14:01:00Z') };
    const report = (index: number) => ({ summary: `Stopped run ${index}: read failed. ${'s'.repeat(1400)}`, cause: 'unknown' as const, evidence: [{ ref: `worker:${index}`, observation: 'failed' }], recommendation: 'r'.repeat(1400), blocker: `b${index} ${'x'.repeat(900)}` });
    f.store.state.it!.investigations = Array.from({ length: count }, (_, index) => ({ id: `investigation:brain:worker:hop-${index}:other`, source: { kind: 'worker' as const, id: `hop-${index}`, requestId: `request-${index}`, ticket: '', failureKind: 'other', workerIds: [`hop-${index}`] }, status: 'blocked' as const, createdAt: '', updatedAt: '', attempts: 3, nextAt: '', lastError: 'e'.repeat(1000), report: report(index) }));
    const followUps = f.store.state.it!.investigations.map(entry => ({ id: entry.id, owner: 'Morgan' as const, detail: `${entry.report!.summary} ${entry.report!.blocker}` }));
    f.store.state.it!.reports = [0, 1, 2].map(index => ({ ...f.store.state.it!.reports[0], id: `report-${index}`, at: `2026-11-05T13:5${index}:00Z`, followUps }));
    return f;
}

test('a small diagnostics context is passed through unchanged', () => {
    const f = diagnosticFixture(); try {
        f.store.clock = { ...f.store.clock, now: () => new Date('2026-11-05T14:01:00Z') };
        const context = assignmentDiagnostics(f.store, { role: 'it', ticket: '' });
        expect(boundedDiagnostics(context)).toBe(JSON.stringify(context));
    } finally { f.close(); }
});

test('an investigation chain past the provider limit is bounded, keeping the run\'s own follow-up and counting the rest', () => {
    const f = longHistory(400); try {
        const own = 'investigation:brain:worker:hop-3:other';
        const context = assignmentDiagnostics(f.store, { role: 'it', ticket: '', requestId: own });
        // The amplifier: unbounded, this section alone exceeds what the provider accepts.
        expect(JSON.stringify(context).length).toBeGreaterThan(PROVIDER_INPUT_LIMIT);
        const text = boundedDiagnostics(context, own), bounded = JSON.parse(text);
        expect(text.length).toBeLessThanOrEqual(DIAGNOSTICS_CHARACTER_LIMIT);
        const ids = bounded.current.followUps.map((item: { id: string }) => item.id);
        expect(ids[0]).toBe(own);
        expect(ids.at(-1)).toBe('investigation:brain:worker:hop-399:other');
        expect(bounded.omitted.followUps).toBe(400 - ids.length);
        expect(bounded.history.map((report: { followUpCount: number }) => report.followUpCount)).toEqual([400, 400, 400]);
        expect(bounded.current).toMatchObject({ fresh: true, status: context.current.status });
        // Nothing in the store changes.
        expect(f.store.state.it!.investigations).toHaveLength(400);
    } finally { f.close(); }
});

test('the bound holds however long the history is, including when nothing but the status fits', () => {
    const f = longHistory(3000); try {
        const context = assignmentDiagnostics(f.store, { role: 'it', ticket: '' });
        expect(boundedDiagnostics(context).length).toBeLessThanOrEqual(DIAGNOSTICS_CHARACTER_LIMIT);
        expect(boundedDiagnostics(context, '', 300).length).toBeLessThanOrEqual(300);
        const tiny = JSON.parse(boundedDiagnostics(context, '', 300));
        expect(tiny).toMatchObject({ current: { fresh: true, followUpCount: context.current.followUps.length }, omitted: { limit: 300 } });
    } finally { f.close(); }
});

const HOP_3 = 'investigation:brain:worker:hop-3:other';

/** What the provider would receive for one run, and the diagnostics JSON inside it. */
async function sentInput(store: ReturnType<typeof diagnosticFixture>['store'], role: 'it' | 'pm', stage: string, requestId: string) {
    let input = '';
    const execute: typeof command = async (_program, _args, options = {}) => {
        input = String(options.input || '');
        for (const event of [{ type: 'thread.started', thread_id: crypto.randomUUID() }, { type: 'item.completed', item: { type: 'agent_message', text: '{"ok":true}' } }])
            options.onLine?.(JSON.stringify(event));
        return '';
    };
    await new WorkerRuntime(store, execute).run(role, 'Diagnose the stopped run.', z.object({ ok: z.boolean() }).strict(), { readOnly: true, stage, requestId });
    const diagnosticLines = input.split('\n').filter(line => line.startsWith('CURRENT IT DIAGNOSTICS '));
    expect(diagnosticLines).toHaveLength(1);
    expect(diagnosticLines[0]).toContain('Stale history alone neither blocks nor authorizes checks.');
    const diagnostics = diagnosticLines[0].slice(diagnosticLines[0].indexOf('{'));
    return { input, diagnostics };
}

test('the input the provider receives for an investigation is bounded, with the run\'s own follow-up kept', async () => {
    const f = longHistory(400); try {
        const { input, diagnostics } = await sentInput(f.store, 'it', 'it-investigation', HOP_3);
        expect(diagnostics.length).toBeLessThanOrEqual(DIAGNOSTICS_CHARACTER_LIMIT);
        expect(input.length).toBeLessThan(PROVIDER_INPUT_LIMIT / 4);
        expect(JSON.parse(diagnostics).current.followUps[0].id).toBe(HOP_3);
    } finally { f.close(); }
});

test('Morgan\'s run of Harper\'s follow-up about an investigation is given that investigation first', async () => {
    const f = longHistory(400); try {
        const minted = `harper-followup:investigation:${HOP_3}:send-1`;
        expect(JSON.parse((await sentInput(f.store, 'pm', 'conversation-readback', minted)).diagnostics).current.followUps.map((item: { id: string }) => item.id)).toContain(HOP_3);
        // A hand-off bound on the follow-up record, whatever its id.
        f.store.state.knowledge = { ...f.store.state.knowledge, lessons: f.store.state.knowledge?.lessons ?? [], followups: [{ id: `investigation:${HOP_3}`, source: { kind: 'investigation', id: HOP_3 }, handoffId: 'bound-now', handoffIds: ['bound-before'] }] } as any;
        for (const requestId of ['bound-now', 'bound-before'])
            expect(JSON.parse((await sentInput(f.store, 'pm', 'conversation-readback', requestId)).diagnostics).current.followUps[0].id).toBe(HOP_3);
        expect(concernsInvestigation(f.store.state, 'bound-now', 'investigation:brain:worker:hop-4:other')).toBe(false);
        expect(concernsInvestigation(f.store.state, `harper-followup:investigation:${HOP_3}0:send-1`, HOP_3)).toBe(false);
        expect(concernsInvestigation(f.store.state, undefined, HOP_3)).toBe(false);
    } finally { f.close(); }
});

test('when other fields alone exceed the budget, the own follow-up and the counts of what was left out are kept', () => {
    const f = longHistory(40); try {
        const context = assignmentDiagnostics(f.store, { role: 'it', ticket: '' });
        const crowded = { ...context, current: { ...context.current, services: [{ id: 'provider', status: 'warning', detail: 'd'.repeat(20000) }] } };
        const text = boundedDiagnostics(crowded as never, HOP_3), bounded = JSON.parse(text);
        expect(text.length).toBeLessThanOrEqual(DIAGNOSTICS_CHARACTER_LIMIT);
        expect(bounded.current.followUps.map((item: { id: string }) => item.id)).toEqual([HOP_3]);
        expect(bounded.current.followUpCount).toBe(40);
        expect(bounded.omitted).toMatchObject({ followUps: 39, historyFollowUps: 120, retryBudgets: context.retryBudgets.length });
    } finally { f.close(); }
});

test('Ellis\'s chat carries the same bounded diagnostics, and a small context unchanged', () => {
    const message = { id: 'm', requestId: 'm', from: 'joe', to: 'it', ticket: '', body: 'How are things?', status: 'queued', createdAt: '2026-11-05T14:00:00Z' } as any;
    const state = (prompt: string) => /^CURRENT IT STATE: (.*)$/m.exec(prompt)![1];
    const small = diagnosticFixture(); try {
        small.store.clock = { ...small.store.clock, now: () => new Date('2026-11-05T14:01:00Z') };
        expect(state(itChatPrompt(small.store, message, ''))).toBe(JSON.stringify(assignmentDiagnostics(small.store, { role: 'it', ticket: '' })));
    } finally { small.close(); }
    const f = longHistory(400); try {
        const prompt = itChatPrompt(f.store, message, '');
        expect(state(prompt).length).toBeLessThanOrEqual(DIAGNOSTICS_CHARACTER_LIMIT);
        expect(prompt.length).toBeLessThan(PROVIDER_INPUT_LIMIT / 4);
    } finally { f.close(); }
});

test('a recovery waiting on someone is kept ahead of the chain\'s investigations', () => {
    const f = longHistory(400); try {
        const context = assignmentDiagnostics(f.store, { role: 'it', ticket: '' });
        const recovery = { id: 'native-delivery:waiting', owner: 'Morgan' as const, detail: 'Original read failed' };
        const crowded = { ...context, current: { ...context.current, followUps: [recovery, ...context.current.followUps] } };
        const ids = JSON.parse(boundedDiagnostics(crowded as never, HOP_3)).current.followUps.map((item: { id: string }) => item.id);
        expect(ids.slice(0, 2)).toEqual([recovery.id, HOP_3]);
        expect(ids.at(-1)).toBe('investigation:brain:worker:hop-399:other');
    } finally { f.close(); }
});
