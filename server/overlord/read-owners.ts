import { z } from 'zod';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import type { ObservedIncident } from './check-incidents';

const owned = z.record(z.string().regex(/^inc-[a-f0-9]{16}$/), z.string().regex(/^[a-zA-Z0-9._-]{1,64}$/));
const pages = z.array(z.array(z.object({
    number: z.int().positive(), title: z.string(), body: z.string().nullable(),
}))).min(1);

/** A mention is enough to defer, never enough to adopt a repair or bind a fix. */
export async function readOwners(items: ObservedIncident[], local: unknown, read: (args: string[]) => Promise<string>) {
    const owners = new Map(Object.entries(owned.parse(local)));
    const listing = await read(['api', '--hostname', 'github.com', '--method', 'GET', '--paginate', '--slurp',
        'repos/' + OFFICE_REPOSITORY + '/issues?state=open&per_page=100']);
    const open = pages.parse(JSON.parse(listing)).flat();
    for (const item of items) {
        if (owners.has(item.id)) continue;
        const refs = open.filter(issue => [issue.title, issue.body ?? ''].some(text =>
            text.includes(item.id) || text.includes(item.fingerprint)));
        if (refs.length) owners.set(item.id, refs.length === 1 ? '#' + refs[0].number : 'multiple references');
    }
    return owners;
}
