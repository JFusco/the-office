import { expect, it } from 'vitest';
import { at as now, projectHistory } from './work-results-fixture';

const iso = (offset: number) => new Date(now + offset).toISOString();
const boundary = -90 * 86400000;
const job = { id: 'stopped', requestedAt: iso(-2000), updatedAt: iso(-1000), steps: [] };

it.each(['blocked', 'interrupted'])('validates a recorded %s stop separately from job repairs', async status => {
    for (const at of [iso(1), iso(boundary - 1), iso(-2001), iso(-999), '', 'malformed', '2026-04-31T00:00:00Z']) {
        const stopped = { ...job, status, stop: { at } };
        const data = await projectHistory({ jobs: [stopped] });
        expect(data.incidents).toEqual([]);
        expect(data.coverage).toMatchObject({ excluded: 1, incomplete: true, limited: false });

        const head = 'a'.repeat(40), stage = 'implement';
        const repaired = await projectHistory({ jobs: [{ ...stopped, head, stage, repairCycle: { attempts: 1 },
            writerRestarts: [{ workId: 'writer', stage, accepted: head, at: job.updatedAt }] }] });
        expect(repaired.coverage).toEqual(data.coverage);
        expect(repaired.incidents).toMatchObject([{ members: [{ status: 'repair', at: job.updatedAt, fallback: true }] }]);
    }
});

it.each(['blocked', 'interrupted'])('keeps the %s job fallback for absent or eligible stop dates', async status => {
    for (const stop of [undefined, {}, { at: job.requestedAt }, { at: job.updatedAt }]) {
        const data = await projectHistory({ jobs: [{ ...job, status, stop }] });
        expect(data.coverage).toMatchObject({ excluded: 0, incomplete: false, limited: false });
        expect(data.incidents).toMatchObject([{ members: [{ status, at: job.updatedAt, fallback: true }] }]);
    }
});
