import { expect, test, vi } from 'vitest';
import { localRead, readOffice } from '../../../server/overlord/read-office';
import { fixture } from './fixture';

test('pins local GETs and rejects redirects and error responses', async () => {
    const request = vi.fn<typeof fetch>().mockResolvedValue(new Response('denied', { status: 403 }));
    await expect(localRead(4318, request)('/api/health')).rejects.toThrow();
    expect(request).toHaveBeenCalledWith('http://127.0.0.1:4318/api/health', expect.objectContaining({ redirect: 'error' }));
});

test('release mismatch, lock transition and incomplete owner reads cannot select a repair', async () => {
    const { active, info, source, item } = fixture();
    expect((await readOffice(source)).selected).toBe(item.id);
    expect((await readOffice({ ...source, locked: vi.fn().mockReturnValueOnce(false).mockReturnValue(true) })).selected).toBeNull();
    expect((await readOffice({ ...source, owners: async () => { throw Error('private'); } })).reason).toBe('ownership check unavailable');
    info.readiness[0].ownershipFresh = false;
    expect((await readOffice(source)).selected).toBeNull();
    active.hash = 'mismatch';
    expect((await readOffice(source)).reason).toContain('unverified');
});
