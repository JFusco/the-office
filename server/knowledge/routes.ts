import { previewEnabled, previewStore, suggestionPage, supportsPreview } from './preview-store';
import { initiativeRoute } from '../initiative/routes';
import { CommittedBrain } from './brain/reader';
import { retrieve } from './retrieval';
import { committedKnowledgeMap } from './map/committed-map';
import { committedNotePage } from './brain/note-page';
import { knowledgeActivityPage } from './activity/page';
import type { BrainReader } from './brain/reader';
import type { Store } from '../store/store';
import { json } from '../office/http/responses';
import { assignmentLookups } from './lookup/assignments';
import { assignmentKnowledge } from './assignment-view';

export async function knowledgeRoute(req: Request, url: URL, stores: Map<string, Store>, project: string, brain: BrainReader = new CommittedBrain()): Promise<Response | undefined> {
    if (!url.pathname.startsWith('/api/knowledge/')) return;
    if (url.pathname === '/api/knowledge/lookup') return assignmentLookups.route(req,url);
    if (!stores.has(project)) return json({ error: 'Unknown project' }, 404);
    if (url.pathname === '/api/knowledge/team') return initiativeRoute(req,url,stores.get(project)!);
    const context = { stores, brain };
    const privateJson = (value: unknown, status = 200) => new Response(JSON.stringify(value), { status, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'private, no-store' } });
    if (req.method !== 'GET') return privateJson({ error: 'GET required' },405);
    if (url.pathname === '/api/knowledge/brain-suggestions') {
        if (!previewEnabled()) return privateJson({ error: 'Preview unavailable' }, 404);
        const selected = url.searchParams.get('project') || '';
        const offset = url.searchParams.get('offset') ?? '0';
        const available = [...stores.values()].filter(supportsPreview);
        if (!available.length || (selected && !available.some(store => store.project.id === selected)) ||
            ['offset', 'project'].some(key => url.searchParams.getAll(key).length > 1) || !/^\d{1,4}$/.test(offset))
            return privateJson({ error: 'Invalid preview filter' }, 400);
        return privateJson(suggestionPage(available.map(previewStore), selected, Number(offset)));
    }
    if(url.pathname==='/api/knowledge/note'){const raw=url.searchParams.get('offset')||'0';if(!/^\d{1,7}$/.test(raw))return privateJson({error:'Invalid note section'},400);const note=await committedNotePage(brain,url.searchParams.get('snapshot')||'',url.searchParams.get('path')||'',url.searchParams.get('sha256')||'',Number(raw));return note?privateJson(note):privateJson({error:'Committed note unavailable at this revision'},404);}
    if (url.pathname === '/api/knowledge/assignment') {const index=url.searchParams.get('lookup');if(index!==null&&!/^(?:[1-9]|1[0-9]|20)$/.test(index))return privateJson({error:'Invalid lookup page'},400);const detail=assignmentKnowledge(context,project,url.searchParams.get('id')||'',index===null?undefined:Number(index));return detail?privateJson(detail):privateJson({error:'Assignment knowledge unavailable in this scope'},404);}
    if (url.pathname === '/api/knowledge/search') {
        const query = url.searchParams.get('q') || ''; if (query.length > 2000) return privateJson({ error: 'Query exceeds 2000 characters' }, 400);
        return privateJson(await retrieve(context, project, query));
    }
    if (url.pathname === '/api/knowledge/map') {const scope=url.searchParams.get('scope')||'project';if(!['project','global'].includes(scope))return privateJson({error:'Invalid map scope'},400);const focus=url.searchParams.get('focus')||'', offset=Number(url.searchParams.get('offset')||0);
        if(focus.length>2048||!Number.isSafeInteger(offset)||offset<0)return privateJson({error:'Invalid connection page'},400);
        return privateJson(await committedKnowledgeMap(context,project,scope==='global',focus,offset));}
    if (url.pathname === '/api/knowledge/activity') return privateJson(await knowledgeActivityPage(context, project));
    return json({ error: 'Unknown knowledge route' }, 404);
}
