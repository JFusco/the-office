import { expect, test } from 'vitest';
import { approachApplies } from '../../../../server/delivery/pipeline/approach-applies';
import type { Store } from '../../../../server/store/store';
import type { Prerequisite, TicketJob } from '../../../../src/shared';

// The synthetic project named `brain` resolves to the hands-off policy; any other id is manual.
const store = (id = 'brain') => ({ project: { id, provider: 'github' } }) as Pick<Store, 'project'>;
const job = (extra: Partial<TicketJob> = {}) => ({ stage: 'implement', steps: [], ...extra }) as TicketJob;
const named = [{ condition: 'issue-closed', target: { projectId: 'brain', kind: 'issue', id: '376' } }] as Prerequisite[];

test('every result that is not blocked records its approach', () => {
    for (const outcome of ['passed', 'failed', 'reroute'] as const)
        for (const project of ['brain', 'manual-project'])
            expect(approachApplies(store(project), job(), { outcome, prerequisites: null })).toBe(true);
});

test('a blocked implement that names no prerequisite records no approach, on any project', () => {
    for (const project of ['brain', 'manual-project'])
        for (const prerequisites of [null, []])
            expect(approachApplies(store(project), job(), { outcome: 'blocked', prerequisites })).toBe(false);
});

test('a blocked result at every other stage keeps its approach and the guard', () => {
    for (const stage of ['review', 'validate', 'update-base', 'scope-repair', 'lead-pr'] as const)
        for (const prerequisites of [null, named])
            expect(approachApplies(store(), job({ stage }), { outcome: 'blocked', prerequisites })).toBe(true);
    // A blocked repair diagnosis revises the approach; acceptance must record it.
    expect(approachApplies(store(), job({ stage: 'review', repairCycle: { phase: 'diagnosis' } as TicketJob['repairCycle'] }),
        { outcome: 'blocked', prerequisites: null })).toBe(true);
});

test('a blocked implement that names prerequisites keeps the guard only where the refusal park takes it', () => {
    expect(approachApplies(store(), job(), { outcome: 'blocked', prerequisites: named })).toBe(true);
    expect(approachApplies(store('manual-project'), job(), { outcome: 'blocked', prerequisites: named })).toBe(false);
    for (const own of [{ repairReason: 'conflicts' }, { repairCycle: {} }, { staleDraftRefresh: {} }, { featureBinding: {} },
        { stoppedBaseUpdate: {} }, { implementationRecovery: {} }] as Partial<TicketJob>[])
        expect(approachApplies(store(), job(own), { outcome: 'blocked', prerequisites: named })).toBe(false);
});
