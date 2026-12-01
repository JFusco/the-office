import { expect, test } from 'vitest';
import { candidateOwner } from '../../../server/maintenance/candidate-ownership';

const state = (jobs: any[]) => ({ coordination: { jobs } } as any);

test('a configured hold owns the issue', () => {
    expect(candidateOwner(state([]), { 'GH-112': 'Wait for stable 3.1.' }, 112)).toBe('GH-112 is held: Wait for stable 3.1.');
});

test('an unsettled delivery job owns the issue; settled jobs do not', () => {
    expect(candidateOwner(state([{ id: 'a67', key: 'GH-112', status: 'blocked', stage: 'implement' }]), {}, 112)).toBe('GH-112 is owned by delivery job a67 (blocked at implement)');
    expect(candidateOwner(state([{ id: 'x', key: 'GH-112', status: 'cancelled', stage: 'lead-pr' }, { id: 'y', key: 'GH-112', status: 'completed', stage: 'closeout' }]), {}, 112)).toBe('');
    expect(candidateOwner(state([{ id: 'z', key: 'GH-1120', status: 'working', stage: 'implement' }]), {}, 112)).toBe('');
});

test('an issue not yet created is never owned', () => {
    expect(candidateOwner(state([{ id: 'z', key: 'GH-0', status: 'working', stage: 'implement' }]), { 'GH-0': 'x' }, 0)).toBe('');
});
