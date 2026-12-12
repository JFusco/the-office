import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { admitTechnicalReviewPark } from '../../../../server/delivery/parking/technical-review-park';
import { reviewParkInstruction, reviewParkSuperseded } from '../../../../server/delivery/parking/technical-review-park-words';
import type { GitHubDelivery } from '../../../../server/delivery/pipeline/github-delivery';
import { projectById } from '../../../../server/office/projects';
import { coordination } from '../../../../server/scheduling/coordination';
import { Store } from '../../../../server/store/store';
import type { StageResult, TicketJob } from '../../../../src/shared';

const verdict = { outcome: 'blocked', resolution: { kind: 'scope', findingIds: [], evidenceIds: ['fixture'], release: null } } as unknown as StageResult;

function admit(pickup?: { enabled: boolean; status: string }) {
    const root = mkdtempSync(resolve(tmpdir(), 'office-review-park-words-'));
    const store = new Store(':memory:', projectById('brain'), root);
    try {
        store.state.coordination = { ...coordination(), ...(pickup && { pickup }) };
        const job = { id: 'j', key: 'GH-5', stage: 'review', status: 'working', head: 'b'.repeat(40), steps: [{ stage: 'review', workerId: 'a' }] } as unknown as TicketJob;
        expect(admitTechnicalReviewPark({ store } as unknown as GitHubDelivery, job, verdict, 'a')).toBe(true);
        return job.parked!;
    } finally {
        store.close();
        rmSync(root, { recursive: true, force: true });
    }
}

test.each([[undefined, 'Ready'], [{ enabled: true, status: 'In progress' }, 'In progress']])('a review park with pickup on names its lane (%o)', (pickup, lane) => {
    const parked = admit(pickup);
    expect(parked.instruction).toBe(`After resolving the decision, move this issue card to ${lane} to resume review.`);
    expect(parked.technicalReview).toMatchObject({ pickup: lane, pickupEnabled: true });
});

test('a review park with pickup off promises no card move', () => {
    const parked = admit({ enabled: false, status: 'Ready' });
    expect(parked.instruction).not.toMatch(/move this issue card to|Ready/);
    expect(parked.instruction).toContain('a card move does not resume it');
    expect(parked.technicalReview).toMatchObject({ pickup: 'Ready', pickupEnabled: false });
});

test('a superseded review park names the lane only while pickup is on', () => {
    expect(reviewParkSuperseded({ enabled: true, status: 'Ready' })).toBe('Technical review decision superseded before its comment was sent. Return the card to Ready to request a fresh review.');
    expect(reviewParkSuperseded({ enabled: false, status: 'Ready' })).toBe('Technical review decision superseded before its comment was sent. Automatic pickup is turned off, so a card move does not request a fresh review.');
    expect(reviewParkInstruction({ enabled: true, status: 'Backlog' })).toContain('move this issue card to Backlog');
});
