import { afterEach, expect, test } from 'vitest';
import { initialBacklog } from '../../../../server/delivery/board/initial-backlog';
import { moveLane } from '../../../../server/delivery/board/move-lane';
import { cleanupFakes, fakeGitHub } from '../support/fake-github';
afterEach(cleanupFakes);
test('fresh admitted Backlog moves once and preserves a subsequent return', async () => {
    const f = fakeGitHub(), job = f.candidate({ stage: 'implement', head: '', automaticStatus: 'Backlog', status: 'working', admittedAssignees: ['alice'] });
    job.admission!.kind = 'pickup';
    f.state.cards[0].status = 'backlog';
    expect(initialBacklog(f.store.project.id, job)).toBe(true);
    expect(await moveLane(f.store, f.execute, job, 'In progress', () => {})).toBe('In progress');
    f.state.cards[0].status = 'backlog';
    expect(initialBacklog(f.store.project.id, job)).toBe(false);
    await expect(moveLane(f.store, f.execute, job, 'In progress', () => {})).rejects.toThrow();
});
