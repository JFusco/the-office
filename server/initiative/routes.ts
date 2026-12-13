import { json } from '../office/http/responses';
import { changeTeam } from './commands';
import { teamView } from './view';
import type { Store } from '../store/store';
import { controlFor } from './records';
import { sanitizeObject } from '../office/security';
import { z } from 'zod';

export async function initiativeRoute(req: Request, url: URL, store: Store) {
    const db = controlFor(store);
    if (!db) return json({error:'Team store unavailable'},503);
    if (url.searchParams.get('project') !== store.project.id) return json({error:'Choose an exact project'},400);
    if (req.method === 'POST') {
        if (store.state.mode === 'demo') return json({error:'Changes are disabled during the tour'},403);
        if (!req.headers.get('content-type')?.startsWith('application/json')) return json({error:'JSON required'},415);
        const bytes = new Uint8Array(await req.arrayBuffer());
        if (bytes.length > 4096) return json({error:'Request too large'},413);
        try { changeTeam(store,db,JSON.parse(new TextDecoder().decode(bytes))); }
        catch (error) {
            if (error instanceof SyntaxError || error instanceof z.ZodError) return json({error:'Invalid team command'},400);
            return json({error:error instanceof Error ? error.message : 'Command failed'},409);
        }
    } else if (req.method !== 'GET') return json({error:'GET or POST required'},405);
    return json(sanitizeObject(teamView(store,db,url.searchParams.get('preview')==='1')));
}
