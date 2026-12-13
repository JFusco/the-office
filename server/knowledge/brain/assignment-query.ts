import type { BrainNote } from './reader';

/** Extract only public technology names and problem categories. Never forward task prose. */
const vocabulary = new Set(('react next vue angular typescript javascript vite webpack pnpm npm node vitest jest playwright cypress graphql ' +
    'contentful contentstack sitecore optimizely drupal wordpress sanity umbraco kentico xmcloud vercel supabase tailwind css html ' +
    'accessibility wcag keyboard aria hydration browser storage migration rendering routing redirects caching schema sql sqlite ' +
    'storybook forms tokens figma components responsive images typography fonts api sdk delivery authoring localization preview ' +
    'authentication oauth permissions concurrency subprocesses dependencies lockfile git github actions husky commitlint workflow ' +
    'timeout quota rate-limit memory-leak deployment pipeline lint validation build unit-test regression conflict').split(' '));
const common = new Set(['api','sdk','delivery','validation','build','workflow','preview','permissions','browser','github']);
export interface AssignmentHints { topic?: string; versions?: string[]; paths?: string[] }
const tokens = (text:string) => text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
export function assignmentQuery(stage:string, task:string, hints:AssignmentHints) {
    if (/^(?:github-)?(?:slack-.*|.*readback|merge|closeout|intake|assignment-review)$/.test(stage)) return;
    const first = task.split('\n',1)[0].slice(0,400);
    if ((stage === 'it-investigation' || stage === 'conversation' && task.includes('\n')) && !hints.topic) return;
    const source = (hints.topic ?? first).slice(0,600) + ' ' + (hints.paths ?? []).slice(0,60).join(' ');
    const terms = [...new Set(tokens(source).filter(word => vocabulary.has(word)))].slice(0,12);
    const specific = terms.filter(word => !common.has(word));
    if (!specific.length) return;
    const purpose = /review/.test(stage) ? 'review' : /validate|qa|retest/.test(stage) ? 'testing' :
        /repair|update-base|investigation/.test(stage) ? 'troubleshooting' : '';
    return { query: [...terms,purpose].join(' ').trim(), specific };
}

export function relevantNote(note:BrainNote, specific:string[]) {
    const index = new Set(tokens([note.title,note.path,note.summary,note.applicability].join(' ')));
    return specific.some(term => index.has(term));
}
