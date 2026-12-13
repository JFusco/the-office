import { expect, test, vi } from 'vitest';
import { localRead, readOffice } from '../../../server/overlord/read-office';
import { fixture } from './fixture';

test('duplicate readiness for the same project cannot vouch for a drive', async () => {
    const { info, source } = fixture();
    Object.assign(info, { repairResumes: { enabled: true } });
    info.readiness.push({ projectId: 'alpha', ownershipFresh: false });
    expect(await readOffice(source)).toMatchObject({ selected: null, recovery: { targets: [] } });
    info.readiness.reverse();
    expect(await readOffice(source)).toMatchObject({ selected: null, recovery: { targets: [] } });
});

test('an old, invalid or disabled service switch allows observation only', async () => {
    const { info, source, item } = fixture();
    for (const repairResumes of [undefined, { enabled: false }, { enabled: true, invalid: true }, { enabled: 1 }]) {
        Object.assign(info, { repairResumes });
        expect(await readOffice(source)).toMatchObject({ selected: item.id, recovery: null });
    }
});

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
