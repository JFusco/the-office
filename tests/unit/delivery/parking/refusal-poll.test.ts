import { afterEach, expect, test } from 'vitest';
import { claimedDelivery } from '../../../fixtures/delivery-claim';
import { currentAssignment } from '../../../../server/workers/assignment-context';
import { cleanupFakes } from '../support/fake-github';
import { refusalFixture } from '../support/refusal-fixture';
import { scheduleStoppedCards } from '../../../../server/delivery/stopped-card/schedule';
import { repeatRefusal } from '../../../../server/delivery/pipeline/blocked-implement-refusal';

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

test.each(['lane revision', 'admitted owner'])('a changed %s during the poll cannot consume the published park', async change => {
    const x = refusalFixture();
    try {
        await x.perform(); x.reopen(); x.closed(x.proposed);
        const card = x.f.state.cards[0];
        card.status = 'ready'; card.editedAt = '2026-11-01T12:00:00Z';
        const parked = structuredClone(x.job.parked), mutations = x.f.state.mutations.length;
        const listener = await x.poll(undefined, () => {
            if (change === 'admitted owner') x.f.state.issue.assignees = [];
            else {
                card.status = 'review'; card.editedAt = '2026-11-01T12:01:00Z';
                card.status = 'ready'; card.editedAt = '2026-11-01T12:02:00Z';
            }
        });
        expect(listener.error).toBe('');
        x.reopen();
        expect(x.job).toMatchObject({ status: 'blocked', parked });
        expect(x.job.refusalPickup).toBeUndefined();
        expect(x.store.state.events.filter(event => event.kind === 'delivery-resumed')).toHaveLength(0);
        expect(x.f.state.mutations).toHaveLength(mutations);
        expect(x.run).toHaveBeenCalledTimes(1);
        x.f.state.issue.assignees = [{ login: 'JFusco' }];
        await x.poll();
        await x.poll();
        expect(x.job.status).toBe('queued');
        expect(x.store.state.events.filter(event => event.kind === 'delivery-resumed')).toHaveLength(1);
        await x.perform();
        expect(x.run).toHaveBeenCalledTimes(2);
    } finally { x.upstream.close(); }
});

test.each(['HEAD during lane preflight', 'dirty during lane preflight', 'HEAD during receipt read',
    'dirty during receipt read', 'owner during receipt read', 'owner during lane preflight'])('pickup with %s stops before dispatch', async mode => {
    const x = refusalFixture();
    try {
        await x.perform(); x.reopen(); x.closed(x.proposed);
        const card = x.f.state.cards[0];
        card.status = 'ready';
        const listener = await x.poll();
        expect(listener.error).toBe('');
        expect(x.job.status).toBe('queued');
        x.reopen();
        if (mode.startsWith('owner')) {
            x.job.existingPR = true;
            delete x.job.admittedAssignees;
        }
        const atReceipt = mode.endsWith('receipt read'), before = x.f.state.mutations.length;
        let reads = 0, changed = false;
        const execute = x.delivery.execute;
        x.delivery.execute = async (program, args, options) => {
            if (args[1] === 'graphql' && options?.readOnly && options.input?.includes('updatedAt optionId')) {
                if ((atReceipt && card.status === 'progress' && options.input.includes('assignees(first:100)')) || (!atReceipt && ++reads === 2)) {
                    if (mode.startsWith('owner')) x.f.state.issue.assignees = [];
                    if (mode.startsWith('HEAD')) x.f.state.local.head = '1'.repeat(40);
                    if (mode.startsWith('dirty')) x.f.state.local.dirty = true;
                    changed = true;
                }
            }
            return execute(program, args, options);
        };
        await x.perform();
        x.reopen();
        expect(changed).toBe(true);
        expect(x.job.status).toBe('blocked');
        expect(x.job.refusalPickup?.dispatched).toBeFalsy();
        expect(x.run).toHaveBeenCalledTimes(1);
        expect(x.f.state.mutations).toHaveLength(before + Number(atReceipt));
        const effect = x.store.getEffect('harness:' + x.job.id + ':refusal-pickup:0:lane:' + card.id);
        if (atReceipt) {
            expect(card.status).toBe('progress');
            expect(effect).toMatchObject({ status: 'verified', receipt: { item: card.id, option: 'progress' } });
        } else {
            expect(card.status).toBe('ready');
            expect(effect?.dispatchedAt).toBeFalsy();
        }
    } finally { x.upstream.close(); }
});

test('a later ordinary implement park gets its own pickup after a refusal pickup was spent', async () => {
    const x = refusalFixture();
    try {
        const card = x.f.state.cards[0];
        x.job.automaticStatus = 'Ready'; card.status = 'ready';
        await x.perform(); x.reopen(); x.closed(x.proposed);
        const first = x.job.steps[0], refusal = first.implementRefusal!;
        const origin = { claim: refusal.claim, workers: refusal.workers, writer: first.workerId };
        const original = structuredClone(first.result);
        card.status = 'ready';
        await x.poll();
        expect(x.job.status).toBe('queued');

        x.raw.approach = structuredClone(x.job.approach);
        x.raw.blocker = 'A later ordinary decision needs the owner.';
        await x.perform();
        x.reopen();
        expect(x.job.parked).toMatchObject({ stage: 'implement', published: true, reason: x.raw.blocker });
        expect(x.job.parked?.refusalStep).toBeUndefined();
        expect(x.job.refusalPickup).toBeUndefined();
        await expect(repeatRefusal(x.delivery, x.job, origin, original)).resolves.toBe(true);
        expect(x.run).toHaveBeenCalledTimes(2);
        expect(x.job.steps).toHaveLength(2);

        card.status = 'ready';
        await x.poll();
        expect(x.job.status).toBe('queued');
        await x.perform();
        expect(x.run).toHaveBeenCalledTimes(3);
        expect(x.job.steps[0].result).toEqual(original);
        expect(x.job.steps[0].implementRefusal?.resumed).toBe(true);
    } finally { x.upstream.close(); }
});

test.each(['before move', 'after move'])('a displaced linked implementation pickup preserves its queued successor %s', async boundary => {
    const x = refusalFixture();
    try {
        await x.perform(); x.reopen(); x.closed(x.proposed);
        const card = x.f.state.cards[0];
        card.status = 'ready';
        await x.poll(); x.reopen();
        expect(x.job.status).toBe('queued');
        x.job.existingPR = true; x.job.pr = 42;
        let successor: typeof x.job | undefined;
        const mutations = x.f.state.mutations.length, execute = x.delivery.execute;
        x.delivery.execute = async (program, args, options) => {
            const response = await execute(program, args, options);
            if (!successor && args[1] === 'graphql' && options?.input?.includes('assignees(first:100)') &&
                card.status === (boundary === 'before move' ? 'ready' : 'progress')) {
                x.store.finishClaim(currentAssignment()!.claim.id, 'completed');
                const updatedAt = '2026-11-30T01:23:45Z';
                Object.assign(x.job, { stage: 'review', status: 'queued', detail: 'Review owns this candidate',
                    updatedAt, stop: { at: updatedAt, kind: 'hold' } });
                x.store.save();
                successor = structuredClone(x.job);
            }
            return response;
        };
        await claimedDelivery(x.store, x.job, () => x.delivery.step(x.job, x.stores));
        expect(successor).toBeDefined();
        expect(x.job).toEqual(successor);
        expect(x.run).toHaveBeenCalledTimes(1);
        expect(x.f.state.mutations).toHaveLength(mutations + Number(boundary === 'after move'));
    } finally { x.upstream.close(); }
});

test.each(['lane move', 'worker launch'])('checkout branch advancing during the final Git read holds %s', async boundary => {
    const x = refusalFixture();
    try {
        await x.perform(); x.reopen(); x.closed(x.proposed);
        const card = x.f.state.cards[0];
        card.status = 'ready'; await x.poll(); x.reopen();
        const mutations = x.f.state.mutations.length, execute = x.delivery.execute;
        let revisions = 0, armed = false, changed = false;
        x.delivery.execute = async (program, args, options) => {
            if (args[1] === 'graphql' && options?.readOnly && options.input?.includes('updatedAt optionId')) {
                if (boundary === 'lane move' && ++revisions === 2 || boundary === 'worker launch' &&
                    card.status === 'progress' && options.input.includes('assignees(first:100)')) armed = true;
            }
            if (armed && !changed && program === 'git') {
                if (args[0] === 'rev-parse' && args[1] === 'HEAD') {
                    const stale = await execute(program, args, options);
                    x.f.state.local.head = '1'.repeat(40); changed = true;
                    return stale;
                }
                if (args.includes('--porcelain=v2')) { x.f.state.local.head = '1'.repeat(40); changed = true; }
            }
            return execute(program, args, options);
        };
        await x.perform(); x.reopen();
        expect(changed).toBe(true);
        expect(x.job.status).toBe('blocked');
        expect(x.run).toHaveBeenCalledTimes(1);
        expect(x.f.state.mutations).toHaveLength(mutations + Number(boundary === 'worker launch'));
    } finally { x.upstream.close(); }
});
