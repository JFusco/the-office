import { afterEach, expect, test } from 'vitest';
import { cleanupFakes } from '../support/fake-github';
import { refusalFixture } from '../support/refusal-fixture';
import { scheduleStoppedCards } from '../../../../server/delivery/stopped-card/schedule';

afterEach(cleanupFakes);

test.each(['original missing', 'replacement project', 'replacement field', 'replacement card', 'replacement option',
    'missing revision', 'missing option', 'ambiguous card', 'ambiguous field', 'different repository'])(
    'the ordinary assignment poll leaves the published decision intact with %s', async mode => {
        const x = refusalFixture();
        try {
            await x.perform(); x.reopen(); x.closed(x.proposed);
            x.f.state.cards[0].status = 'ready';
            if (mode === 'original missing') delete x.job.steps[0].implementRefusal!.card;
            const parked = structuredClone(x.job.parked), steps = structuredClone(x.job.steps), mutations = x.f.state.mutations.length;
            const listener = await x.poll(page => {
                const card = page.items.nodes[0], value = card.fieldValues.nodes[0], field = page.fields.nodes[0];
                if (mode === 'replacement project') page.id = 'new-project';
                if (mode === 'replacement field') value.field.id = field.id = 'new-field';
                if (mode === 'replacement card') card.id = 'new-card';
                if (mode === 'replacement option') value.optionId = field.options.find(o => o.name === 'Ready')!.id = 'new-ready';
                if (mode === 'missing revision') value.updatedAt = '';
                if (mode === 'missing option') value.optionId = '';
                if (mode === 'ambiguous card') page.items.nodes.push(structuredClone(card));
                if (mode === 'ambiguous field') page.fields.nodes.push(structuredClone(field));
                if (mode === 'different repository') card.content.repository.nameWithOwner = 'other/repo';
            });
            expect(listener.error).toBe('');
            expect(x.job.parked).toEqual(parked);
            expect(x.job.steps).toEqual(steps);
            expect(x.job.status).toBe('blocked');
            expect(x.f.state.mutations).toHaveLength(mutations);
            expect(x.run).toHaveBeenCalledTimes(1);
        } finally { x.upstream.close(); }
    });

test.each(['same revision', 'returned again', 'owner removed', 'owner removed after move'])(
    'a pickup grant from the normal assignment poll rechecks the owner and Status revision (%s)', async mode => {
        const x = refusalFixture();
        try {
            await x.perform(); x.reopen(); x.closed(x.proposed);
            const card = x.f.state.cards[0];
            card.status = 'ready'; card.editedAt = '2026-11-01T12:00:00Z';
            const listener = await x.poll();
            expect(listener.error).toBe('');
            expect(x.job.status).toBe('queued');
            expect(x.job.refusalPickup?.observed).toEqual(listener.assigned[0].pickupBoard);
            x.reopen();
            const mutations = x.f.state.mutations.length;
            if (mode === 'returned again') {
                card.status = 'review'; card.editedAt = '2026-11-01T12:01:00Z';
                card.status = 'ready'; card.editedAt = '2026-11-01T12:02:00Z';
            }
            if (mode === 'owner removed') { x.job.existingPR = true; delete x.job.admittedAssignees; x.f.state.issue.assignees = []; }
            if (mode === 'owner removed after move') {
                const execute = x.delivery.execute;
                x.delivery.execute = async (program, args, options) => {
                    const output = await execute(program, args, options);
                    if (card.status === 'progress') x.f.state.issue.assignees = [];
                    return output;
                };
            }
            await x.perform();
            if (mode === 'same revision') { expect(x.run).toHaveBeenCalledTimes(2); return; }
            expect(x.job.status).toBe('blocked');
            expect(x.run).toHaveBeenCalledTimes(1);
            expect(x.f.state.mutations).toHaveLength(mutations + Number(mode === 'owner removed after move'));
            const after = x.f.state.mutations.length;
            scheduleStoppedCards(x.store);
            expect(x.job.stoppedCard).toBeUndefined();
            await x.poll();
            expect(x.f.state.mutations).toHaveLength(after);
            expect(x.run).toHaveBeenCalledTimes(1);
        } finally { x.upstream.close(); }
    });
