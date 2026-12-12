import { expect, test } from 'vitest';
import { dispatchLeadAssessment } from '../../../../server/delivery/pipeline/dispatch-lead-assessment';
import { classifyStop } from '../../../../server/delivery/pipeline/stop-reason';
import { shown } from '../../../../server/delivery/parking/metadata-park-words';
import { normalizeCause } from '../../../../server/incidents/normalize-cause';
import type { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import type { MetadataDecision } from '../../../../server/delivery/publication/metadata-admission';
import type { StageResult, TicketJob } from '../../../../src/shared';

const STOP = 'Unadmitted reserved PR metadata finding requires reconciliation; no source or CI repair';
const finding = { id: 'pr-metadata', summary: 'Stale claim', expected: 'Current state', actual: 'An earlier state', status: 'open', attempts: 0 };
const result = { outcome: 'blocked', resolution: null, findings: [finding] } as unknown as StageResult;
const job = { id: 'job1', key: 'GH-1', stage: 'lead-pr', steps: [] } as unknown as TicketJob;
// A project with no saved policy is not hands-off, so the harness does not deliver its jobs.
const delivery = { store: { project: { id: 'unit-fixture', provider: 'github' } } } as unknown as GitHubDelivery;

async function stopOf(metadata?: MetadataDecision): Promise<Error> {
    const stopped = await dispatchLeadAssessment(delivery, structuredClone(job), result, '/unused', metadata).then(() => undefined, error => error);
    expect(stopped).toBeInstanceOf(Error);
    return stopped;
}

test.each([
    ['a refused decision gives the admission\'s reason', { route: 'ineligible', reason: 'a metadata repair already ran for this head' }, 'metadata admission refused: a metadata repair already ran for this head'],
    ['a later dispatch of a saved assessment says it carries no decision', undefined, 'a later dispatch of the saved assessment, which carries no admission decision'],
    ['a human-edit decision on a job the harness does not deliver says so', { route: 'human-edit' }, 'the harness does not deliver this job'],
] as const)('%s, on a second line that changes neither the stop\'s kind nor its cause identity', async (_name, metadata, why) => {
    const stopped = await stopOf(metadata as MetadataDecision | undefined);
    expect(stopped.message).toBe(`${STOP}\n(${why})`);
    // The stop is labelled, and retried, as the bare sentence was.
    expect(classifyStop(stopped)).toBe(classifyStop(new Error(STOP)));
    expect(classifyStop(stopped)).toBe('unclassified');
    // An incident's cause is the first line only, so every such stop is still one cause.
    expect(normalizeCause(String(stopped))).toBe(normalizeCause(`Error: ${STOP}`));
    // The stopped card's comment joins the lines into one sentence.
    expect(shown(String(stopped), 2, 480)).toBe(`Error: ${STOP} (${why})`);
});
