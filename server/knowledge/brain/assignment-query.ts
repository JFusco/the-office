import type { BrainNote } from './reader';

/** Extract only public technology names and problem categories. Never forward task prose. */
const vocabulary = new Set(('react next vue angular typescript javascript vite webpack pnpm npm node vitest jest playwright cypress graphql ' +
    'contentful contentstack sitecore optimizely drupal wordpress sanity umbraco kentico xmcloud vercel supabase tailwind css html ' +
    'accessibility wcag keyboard aria hydration browser storage migration rendering routing redirects caching schema sql sqlite ' +
    'storybook forms tokens figma components responsive images typography fonts api sdk delivery authoring localization preview ' +
    'publication authentication oauth permissions concurrency subprocesses dependencies lockfile git github actions husky commitlint workflow ' +
    'timeout quota rate-limit memory-leak deployment pipeline lint validation build unit-test regression conflict').split(' '));
const products = new Set('contentful contentstack sitecore optimizely drupal wordpress sanity umbraco kentico xmcloud'.split(' '));
const problems = new Set('publication preview migration localization authoring schema hydration authentication caching redirects'.split(' '));
const common = new Set(['api','sdk','delivery','validation','build','workflow','preview','permissions','browser','github','actions','next','git','tokens','components','forms','unit','test']);
export interface AssignmentHints { administrative?: boolean; topic?: string; versions?: string[]; paths?: string[] }
const tokens = (text:string) => text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
export function assignmentQuery(stage:string, task:string, hints:AssignmentHints) {
    if (hints.administrative && stage !== 'it-investigation') return;
    if (/^(?:github-)?(?:slack-.*|.*readback|merge|closeout|intake|assignment-review)$/.test(stage)) return;
    // A short task title may be supplied directly. Never search a generated prompt or conversation transcript.
    const title = task.length <= 400 && !/[\r\n]/.test(task) ? task : '';
    if ((stage === 'it-investigation' || stage === 'conversation' && task.includes('\n')) && !hints.topic) return;
    const source = (hints.topic ?? title).slice(0,600) + ' ' + (hints.paths ?? []).slice(0,60).join(' ');
    const phrases = ['rate-limit','memory-leak','unit-test'].filter(term => source.toLowerCase().replaceAll(' ','-').includes(term));
    const terms = [...new Set([...phrases, ...tokens(source).filter(word => vocabulary.has(word))])].slice(0,12);
    const specific = terms.filter(word => !common.has(word) || word === 'next' && /\bnext(?:\.js|js|\.config)\b/i.test(source));
    if (!specific.length) return;
    if (specific.some(term => products.has(term)) && terms.includes('preview')) specific.push('preview');
    const purpose = /review/.test(stage) ? 'review' : /validate|qa|retest/.test(stage) ? 'testing' :
        /repair|update-base|investigation/.test(stage) ? 'troubleshooting' : '';
    return { query: [...terms,purpose].join(' ').trim(), specific };
}

export function relevantNote(note:BrainNote, specific:string[]) {
    // A shared protocol or a passing mention in the summary cannot identify a product-specific note.
    const named = specific.filter(term => products.has(term));
    if (named.length) {
        const subject = new Set(tokens(note.title + ' ' + note.path));
        if (!named.some(term => subject.has(term))) return false;
        const topics = specific.filter(term => problems.has(term));
        return !topics.length || topics.some(term => subject.has(term));
    }
    const index = new Set(tokens([note.title,note.path,note.summary,note.applicability].join(' ')));
    return specific.some(term => term.split('-').every(part => index.has(part)));
}
