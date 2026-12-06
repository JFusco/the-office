import { expect, test, vi } from 'vitest';
import { runInvestigation } from '../../../../server/it/investigations/run';
import { syncInvestigations } from '../../../../server/it/investigations/ledger';
import { DIAGNOSTICS_CHARACTER_LIMIT } from '../../../../server/it/bounded-diagnostics';
import { SECTION_LIMIT } from '../../../../server/knowledge/lesson-selection';
import { investigationFixture } from './fixture';

/** The provider refused investigation prompts from this many characters on Dec 5. */
const PROVIDER_INPUT_LIMIT = 1048576;
/** A generous ceiling for the runtime's fixed framing around the task (project, persona, profile, ownership guidance). */
const FIXED_FRAMING = 64000;

test('an investigation task stays bounded however many workers and investigations the project has retained', async () => {
    const f = investigationFixture(); try {
        f.store.state.slackDeliveries = [];
        const failure = { category: 'other', dispatched: true, detail: 'd'.repeat(5000) };
        // Hundreds of earlier investigations and many failed runs under the one request.
        f.store.state.workLog = Array.from({ length: 300 }, (_, index) => ({ ...f.worker, id: `run-${index}`, requestId: 'original-request', stage: 'github-implement', status: 'failed', failure }) as any);
        syncInvestigations(f.store);
        const [entry] = f.store.state.it!.investigations!;
        f.store.state.it!.investigations!.push(...Array.from({ length: 400 }, (_, index) => ({ ...structuredClone(entry), id: `investigation:brain:worker:old-${index}:other`, status: 'blocked' as const, lastError: 'e'.repeat(1000) })));
        const run = vi.fn(async (_prompt: string) => { throw Error('captured'); });
        await runInvestigation(f.store, entry.id, run as any, () => false);
        expect(run).toHaveBeenCalledTimes(1);
        const task = run.mock.calls[0][0];
        expect(task.length).toBeLessThan(200000);
        expect(task.length + DIAGNOSTICS_CHARACTER_LIMIT + SECTION_LIMIT + FIXED_FRAMING).toBeLessThan(PROVIDER_INPUT_LIMIT);
    } finally { f.close(); }
});
