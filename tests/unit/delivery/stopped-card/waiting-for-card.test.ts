import { expect, test } from 'vitest';
import { waitingForCard } from '../../../../server/delivery/stopped-card/waiting-for-card';

const card = (phase: 'pending' | 'moved' | 'commented' | 'released') => ({ id: 'c', stop: '', stage: 'draft', reason: '', repository: 'x', phase });

test('only a queued job whose stopped card is not yet released waits for it', () => {
    for (const phase of ['pending', 'moved', 'commented'] as const) expect(waitingForCard({ status: 'queued', stoppedCard: card(phase) }), phase).toBe(true);
    expect(waitingForCard({ status: 'queued', stoppedCard: card('released') })).toBe(false);
    expect(waitingForCard({ status: 'queued' })).toBe(false);
    expect(waitingForCard({ status: 'blocked', stoppedCard: card('commented') })).toBe(false);
});
