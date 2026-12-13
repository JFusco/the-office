import { relevantNote } from './brain/assignment-query';
import { groupRecords, lessonKey } from '../../src/knowledge/lesson-groups';
import { visibleLesson } from './reviewed-groups';
import { installedLesson } from './lesson-procedures';
import type { Lesson } from '../../src/contracts/knowledge';
import type { KnowledgeContext } from './context';
import type { KnowledgeHit, KnowledgeSearch } from '../../src/contracts/knowledge-retrieval';
import { checkedProjectKey, lessonForProject } from './lesson-for-project';
import { digest } from './digest';
import { guidanceExcerpt } from './content/guidance-excerpt';
import { appliesAtStage, appliesToProject, lessonText } from './lesson-selection';
const words = (text: string) => [...new Set(text.toLowerCase().match(/[\p{L}\p{N}_-]{2,}/gu) || [])];
export function officeSearch(context: KnowledgeContext, project: string, query: string, limit = 10, stage?: string): KnowledgeHit[] {
    const store = context.stores.get(project); if (!store) throw Error('Unknown knowledge project');
    const checkedProject = checkedProjectKey(store.project);
    const records: { hit: KnowledgeHit; lesson: Lesson }[] = [];
    for (const lesson of [...(store.state.knowledge?.lessons || []), ...(store.state.knowledge?.officeLessons || [])]) {
        if (lesson.status !== 'active' || lesson.tier === 'hypothesis' || !installedLesson(lesson) ||
            !(stage === undefined ? appliesToProject(store.state.knowledge, lesson, checkedProject) :
                appliesAtStage(store.state.knowledge, lesson, stage, checkedProject))) continue;
        const permitted = lessonForProject(project, lesson), text = `${lessonText(lesson)}\n${lesson.detail}`;
        records.push({ lesson, hit: { reference: { id: `lesson:${lesson.scope}:${lesson.id}`, kind: 'lesson', lesson:{scope:lesson.scope,id:lesson.id,revision:lesson.revision}, version: String(lesson.revision), contentSha256: digest(text) }, title: lesson.statement,
            excerpt: text, citation: permitted.evidence[0]?.url || '', scope: lesson.scope, limitations: ['Advisory guidance; verify against current evidence'] } });
    }
    const terms = words(query);
    const phrase = query.trim().toLowerCase();
    const ranked = records.map(({ hit, lesson }) => {
        const paths = lesson.paths.join(' ').toLowerCase(), title = hit.title.toLowerCase();
        const stages = new Set([lesson.checkedStage, ...lesson.stages]);
        const score = terms.reduce((n, word) => n + (title.includes(word) ? 4 : 0) +
            (hit.excerpt.toLowerCase().includes(word) ? 1 : 0) + (paths.includes(word) ? 3 : 0) +
            (stages.has(word) ? 2 : 0), 0);
        return { hit, lesson, score: score + (phrase && (paths.includes(phrase) || title.includes(phrase)) ? 10 : 0) };
    })
        .filter(r => !terms.length || r.score > 0).sort((a, b) => b.score - a.score || Number(a.lesson.scope==='office') - Number(b.lesson.scope==='office') || a.hit.reference.id.localeCompare(b.hit.reference.id));
    return groupRecords(ranked, row => lessonKey(visibleLesson(row.lesson))).slice(0, limit)
        .map(([{ hit }]) => ({ ...hit, excerpt: hit.excerpt.slice(0, 1000) }));
}
export async function retrieve(context: KnowledgeContext, project: string, query: string, options:{snapshot?:string;technicalOnly?:boolean;stage?:string;versions?:string[];specific?:string[]}={}): Promise<KnowledgeSearch> {
    if (query.length > 2000) throw Error('Knowledge query exceeds 2000 characters');
    let failed = 0, technicalOmitted = 0;
    let snapshot = options.snapshot || null, technical: KnowledgeHit[] = [], technicalStatus: KnowledgeSearch['technicalStatus'] = 'unavailable';
    try {
        snapshot ||= await context.brain.snapshot();
        const notes = await context.brain.search(snapshot, query.trim() || 'project guidance', 5, options.versions);
        for (const note of notes) {
            if (note.compatibility?.status === 'incompatible' || options.specific && !relevantNote(note,options.specific)) continue;
            try {
            const body = await context.brain.read(snapshot, note.path);
            if (body.contentSha256 !== note.contentSha256) throw Error('Brain search/read content mismatch');
            const excerpt = guidanceExcerpt(body.text);
            if (!excerpt) continue;
            const limitations = new Set(note.limitations ?? []);
            if ((note.freshness as {status?:string} | undefined)?.status === 'needs-revalidation') limitations.add('Published guidance needs revalidation');
            if (note.versions?.length && note.compatibility?.status !== 'matched') limitations.add('Version compatibility unconfirmed');
            technical.push({ reference: { id: `brain:${snapshot}:${note.path}`, kind: 'brain', path: note.path, snapshot, contentSha256: body.contentSha256 }, title: note.title,
                excerpt, citation: note.path, scope: 'technical', limitations: [...limitations] });
            } catch { failed++; }
        }
        if (!failed || technical.length) technicalStatus = 'available';
    } catch { technical = []; }
    // Office results are selected after every asynchronous Brain read, from current lessons.
    const office = options.technicalOnly ? [] : officeSearch(context, project, query, undefined, options.stage);
    const result: KnowledgeSearch = { office, technical, snapshot, technicalStatus, ...(failed && technical.length ? {partial:true} : {}), truncated: false };
    while (Buffer.byteLength(JSON.stringify(result)) > 32768) { result.truncated = true; if (technical.length) { technical.pop(); result.technicalOmitted = ++technicalOmitted; } else if (office.length) office.pop(); else break; }
    return result;
}
