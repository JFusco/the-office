import type { Ticket, TicketJob } from '../../src/shared';
import type { Store } from '../store/store';
import type { command } from '../workers/process';
import { approvedDelivery } from '../features/delivery-binding';
import type { KnowledgeContext } from './context';
import type { AssignmentHints } from './brain/assignment-query';

const sha = /^[a-f0-9]{40}$/;
const safe = (path:string) => path.length <= 240 && !/[\x00-\x1f\\]/.test(path) &&
    !path.split('/').some(p=>!p || p === '..' || p === '.' || p === '.git');
const packages = /^(react|react-dom|next|vue|typescript|vite|vitest|playwright|@playwright\/test|graphql|contentful|@sitecore\/[\w-]+|@optimizely\/[\w-]+)$/;
function versions(text:string) {
    if (text.length > 150000) return [];
    const {dependencies, devDependencies} = JSON.parse(text);
    return Object.entries({...devDependencies,...dependencies}).flatMap(([name,v]) =>
        packages.test(name) && typeof v === 'string' && /^\d+\.\d+\.\d+$/.test(v) ? [name+'@'+v] : []).slice(0,24);
}

/** Read immutable Git objects from the registered repository only. Hints never authorize file access. */
export async function deliveryHints(store: Store, record: TicketJob | Ticket, title: string, execute: typeof command,
    context: Pick<KnowledgeContext, 'stores'> | undefined): Promise<AssignmentHints> {
    // A disconnected runtime or an existing recovery assignment owns no new briefing reads.
    if (context?.stores.get(store.project.id) !== store ||
        'implementationContinuation' in record && record.implementationContinuation) return {};
    const revision = () => 'head' in record ? record.head : record.commit;
    const origin = () => 'head' in record ? record.candidateBase : record.changeScope?.base;
    const head = revision(), base = origin(), stage = record.stage;
    const hints: AssignmentHints = {topic: String(title ?? '').slice(0,400)};
    const current = () => head === revision() && base === origin() && stage === record.stage;
    if (record.featureBinding) {
        try {
            const {feature,approval} = approvedDelivery(store,record.featureBinding);
            if (feature.baseline?.sha === approval.baselineSha && feature.baseline.repository === store.project.repository)
                hints.paths = feature.baseline.scope.filter(safe).slice(0,150);
        } catch { /* Existing delivery gates own the approval decision. */ }
    }
    if (!/^(implement|plan|review|code-review|repair|repair-review|scope-repair|update-base|lead-pr|validate|qa|retest|staging-qa)$/.test(stage)) return hints;
    const ref = sha.test(head) ? head : base;
    if (!ref || !sha.test(ref)) return hints;
    const read = (...args:string[]) => execute('git',args,{cwd:store.project.repo,readOnly:true,timeout:3000,
            env:{GIT_NO_LAZY_FETCH:'1', GIT_NO_REPLACE_OBJECTS:'1'}});
    if (base && sha.test(base) && ref !== base && !['plan','implement'].includes(stage)) {
        try {
            const diff = await read('diff','--no-ext-diff','--no-textconv','--no-renames','--name-only','-z',base+'...'+ref,'--');
            if (diff.endsWith('\0') && diff.length < 65536)
                hints.paths = diff.slice(0,-1).split('\0').filter(safe).slice(0,150);
        } catch { /* Keep the approved scope if the comparison is unavailable. */ }
    }
    try { hints.versions = versions(await read('show',ref+':package.json')); }
    catch { /* Packages may be absent or their versions unresolved. */ }
    return current() ? hints : {};
}
