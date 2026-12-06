import { expect, test } from 'vitest';
import { assertOwnership } from '../../../../server/jira-azure/implementation-continuation/intent';

test.each([
    { complete: true, fresh: true, ownership: { status: 'owned' } },
    { complete: false, fresh: true, ownership: { status: 'owned' } },
    { complete: true, fresh: false, ownership: { status: 'owned' } },
])('a live session shown working the ticket stops saved work: %j', async read => {
    const keys: string[] = [];
    await expect(assertOwnership('GH-12', async key => { keys.push(key); return read; })).rejects.toThrow('Another live session owns this ticket');
    expect(keys).toEqual(['GH-12']);
});

test.each([
    { complete: true, fresh: true, ownership: { status: 'clear' } },
    { complete: true, fresh: true, ownership: { status: 'uncertain' } },
    { complete: false, fresh: true, ownership: { status: 'unavailable' } },
    { complete: true, fresh: false, ownership: { status: 'unavailable' } },
    { complete: true, fresh: true, ownership: { status: 'not-requested' } },
    { complete: false, fresh: false },
])('missing, expired or uncertain coverage is not a competing writer: %j', async read => {
    await expect(assertOwnership('GH-12', async () => read)).resolves.toBeUndefined();
});

test('a read that fails is reported, never taken as clear', async () => {
    await expect(assertOwnership('GH-12', async () => { throw new Error('inventory offline'); })).rejects.toThrow('inventory offline');
});
