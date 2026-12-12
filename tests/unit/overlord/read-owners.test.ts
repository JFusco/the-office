import { expect, test } from 'vitest';
import { checkIncidents } from '../../../server/overlord/check-incidents';
import { readOwners } from '../../../server/overlord/read-owners';
import { issue } from './fixture';

test('look for open issues and PRs across pages and respect an explicit session owner', async () => {
    const item = issue();
    const read = async (args: string[]) => {
        expect(args).toContain('GET');
        expect(args).toContain('--paginate');
        expect(args.at(-1)).toContain('/issues?state=open');
        return JSON.stringify([[], [{ number: 1, title: 'Existing PR', body: item.fingerprint }]]);
    };
    expect((await readOwners([item], {}, read)).get(item.id)).toBe('#1');
    expect((await readOwners([item], { [item.id]: 'Claude' }, read)).get(item.id)).toBe('Claude');
    await expect(readOwners([item], {}, async () => '{}')).rejects.toThrow();
    await expect(readOwners([item], { [item.id]: '../untrusted' }, read)).rejects.toThrow();
});

test('multiple open references defer an otherwise eligible incident', async () => {
    const item = issue();
    const owners = await readOwners([item], {}, async () => JSON.stringify([[
        { number: 1, title: 'Existing issue', body: item.fingerprint },
        { number: 2, title: item.fingerprint + ' existing PR', body: null },
    ]]));
    expect(owners.get(item.id)).toBe('multiple references');
    const report = checkIncidents([item], new Set(['alpha']), owners);
    expect(report.selected).toBeNull();
    expect(report.rows[0]).toMatchObject({ candidate: false, owner: 'multiple references' });
});
