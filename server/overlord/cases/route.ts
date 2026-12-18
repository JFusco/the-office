import { changeOverlordPause } from '../../../src/contracts/overlord-cases';
import { declaredWithin } from '../../office/http/declared-length';
import { json } from '../../office/http/responses';
import type { Store } from '../../store/store';
import { setPaused } from './pause';
import { projectCases } from './projection';

/** This browser route can only change the observation pause. No command or evidence is accepted here. */
export async function casesRoute(req: Request, stores: ReadonlyMap<string, Store>) {
    if (req.method === 'POST') {
        if (!declaredWithin(req, 2048)) return json({ error: 'Invalid request size' }, 400);
        const parsed = changeOverlordPause.safeParse(await req.json().catch(() => null));
        if (!parsed.success) return json({ error: 'Invalid case control' }, 400);
        const { project, id, revision, paused } = parsed.data;
        const store = stores.get(project);
        if (!store || store.project.id !== project || !setPaused(store, id, revision, paused))
            return json({ error: 'Case changed. Refresh before continuing.' }, 409);
    } else if (req.method !== 'GET') return json({ error: 'GET or POST required' }, 405);
    const cases = [...stores.values()].flatMap(projectCases);
    cases.sort((a, b) => Date.parse(b.at) - Date.parse(a.at) || a.id.localeCompare(b.id));
    return json({ cases });
}
