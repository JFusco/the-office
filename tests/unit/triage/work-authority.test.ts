import { afterEach, expect, test } from 'vitest';
import { githubTriageFixture } from '../../fixtures/github-assignment-poll';
import { cleanupFakes } from '../delivery/support/fake-github';
import { noticeState } from '../../../server/conversations/notifications';
import { Conversations } from '../../../server/conversations/conversations';
import { scheduledWork } from '../../../server/scheduling/scheduled-work';
import { Scheduler } from '../../../server/scheduling/scheduler';
import { officeCapacity } from '../../../server/office/projects';
import type { MergeNotice } from '../../../src/shared';

afterEach(cleanupFakes);

test('an older dormant merge notice cannot win scheduler selection ahead of an independent completion notice', async () => {
    const { office } = githubTriageFixture(), { store, engine } = office;
    const notices = noticeState(store);
    const older = { id: 'unrelated-old-merge', status: 'queued', createdAt: '2026-10-30T10:00:00Z', kind: 'merge' } as MergeNotice;
    const independent = { id: 'authorized-goal', status: 'queued', createdAt: '2026-10-31T10:00:00Z', kind: 'goal' } as MergeNotice;
    notices.entries = [older, independent];
    store.state.scheduler!.noticeClaims = 3;
    const called: string[] = [];
    office.pump = async (selection) => {
        if (typeof selection === 'string' || !selection) throw new Error('Expected a selected notice');
        called.push(selection.id);
        independent.status = 'sent';
    };
    const items = scheduledWork({ store, engine, coordinator: office, conversations: new Conversations(store, engine, store.dataRoot) },
        office.dependencyStores(), store.clock.now(), 'delivery');
    expect(items.find(item => item.work.id === older.id)?.eligibility.state).toBe('waiting');
    expect(items.find(item => item.work.id === older.id)?.claimEligible?.()).toBe(false);
    await new Scheduler(officeCapacity(), store.clock).pump([{ store, items }]);
    expect(called).toEqual([independent.id]);
    expect(store.state.events.some(event => event.kind === 'scheduler-stalled')).toBe(false);
});
