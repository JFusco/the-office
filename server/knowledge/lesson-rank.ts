import type { Lesson } from '../../src/contracts/knowledge';
import type { AssignmentHints } from './brain/assignment-query';

const normal = (value:string) => value.replace(/\\/g,'/').replace(/^\.\//,'').replace(/\/$/,'');
const words = (s:string) => s.toLowerCase().match(/[\p{L}\d_-]{4,}/gu) ?? [];
export function lessonRank(input:AssignmentHints, specific:(l:Lesson)=>number) {
    const paths = (input.paths ?? []).map(normal);
    const terms = new Set(words([input.topic ?? '', ...paths].join(' ').replace(/[-_]/g,' ')).filter(t=>!/^(this|with|that|from|when|into|have|will|should|their)$/.test(t)));
    function priority(l:Lesson): [number,string] {
        if (!specific(l)) return [0,'General guidance'];
        if (l.paths.some(p=>paths.some(f=>f===normal(p)||f.startsWith(normal(p)+'/')))) return [5,'Stage and path'];
        const relevant = words([l.when,l.statement,l.check].join(' ').replace(/[-_]/g,' ')).some(t=>terms.has(t));
        if (relevant && l.scope==='project') return [4,'Project and topic'];
        if (l.checkedStage || l.automatic) return [3,'Checked method'];
        if (relevant) return [2,'Shared topic'];
        return [1,'Stage'];
    }
    const cache = new Map<Lesson,[number,string]>();
    const rank = (l:Lesson) => {
        const result = cache.get(l) ?? priority(l);
        cache.set(l,result);
        return result;
    };
    return { reason:(l:Lesson)=>rank(l)[1], compare:(a:Lesson,b:Lesson) => rank(b)[0]-rank(a)[0] ||
        Number(a.scope==='office')-Number(b.scope==='office') || b.createdAt.localeCompare(a.createdAt) || a.id.localeCompare(b.id) };
}
