import { expect, test } from 'vitest';
import { settlementWorld, slackScenario } from './settlement-world';

test.each([
    { project: 'cec', fault: 'missing', reason: 'was not observed' },
    { project: 'brain', fault: 'frozen', reason: 'could not be read' },
    { project: 'cec', fault: 'frozen', reason: 'could not be read' },
])('a $fault final observation in $project keeps the receipt and leaves the incident open', async ({ project, fault, reason }) => {
    const world = settlementWorld(['brain', 'cec']);
    try {
        const brain = world.stores.get('brain')!, { original } = slackScenario(brain);
        world.sync(); world.advanceHours(25); world.sync();
        const id = world.incidentOf('slack-delivery', 'ask').id, proposal = await world.propose(id);
        const context = world.context();
        context.settlementWorld!.observe = at => {
            const observation = world.observe(at);
            if (!original.supersededBy) return observation;
            if (fault === 'missing') observation.observations = observation.observations.filter(entry => entry.projectId !== project);
            else {
                const entry = observation.observations.find(candidate => candidate.projectId === project)!;
                entry.state = { ...entry.state, get slackDeliveries(): never { throw new Error('Slack collector unavailable'); } };
            }
            return observation;
        };
        const response = await world.settle(id, proposal, context);
        expect(response).toMatchObject({ status: 409, body: {
            error: expect.stringContaining(reason),
            partial: { event: proposal.eventId, committed: [{ subject: 'brain/slack-delivery/ask' }], refused: [] },
        } });
        expect(original.supersededBy?.actor).toMatchObject({ event: proposal.eventId });
        expect(world.ledger.get(id)!.state).toBe('observed');
        expect(world.settlementEvents()).toHaveLength(0);

        const writes = brain.replay(0).length;
        expect(await world.settle(id, proposal)).toMatchObject({ status: 200, body: { incident: { state: 'housekept' } } });
        expect(brain.replay(0)).toHaveLength(writes);
        expect(world.settlementEvents()).toHaveLength(1);
    } finally { world.close(); }
});
