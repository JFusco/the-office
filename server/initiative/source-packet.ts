import { sanitize } from '../office/security';
import type { Inquiry } from '../../src/contracts/initiative';
import { safePath } from './paths';
import { gitRead } from './citations';

/** Read bounded text blobs from a pinned tree, without exposing an employee's checkout or sessions. */
export function sourcePacket(repo: string, item: Inquiry, read = gitRead) {
    const result: {path:string; excerpt:string}[] = [];
    if (!item.base || !/^[a-f0-9]{40}$/.test(item.base)) return result;
    const preferred = new Set(item.proposal?.paths);
    const terms = item.question.toLowerCase().match(/[a-z]{5,}/g) ?? [];
    const score = (path:string) => preferred.has(path) ? 100 : path === 'README.md' ? 10 :
        terms.filter(t => path.toLowerCase().includes(t)).length;
    let files: string[];
    try {
        files = read(repo,['ls-tree','-r',item.base,'--','README.md','docs','src','lib','test','tests'])
            .split('\n').filter(row => row.startsWith('100644 blob ')).map(row => row.split('\t')[1])
            .filter(path => path && safePath(path) && /\.(md|[cm]?[jt]sx?|py)$/i.test(path) &&
                !/credential|secret|password|token|private|session|fixture|snapshot|\.env/i.test(path));
    } catch { return result; }
    const offset = parseInt(item.id.slice(0,6),16) % files.length || 0;
    const ordered = files.slice(offset).concat(files.slice(0,offset)).sort((a,b)=>score(b)-score(a));
    for (const path of ordered.slice(0,7)) {
        try {
            const text = read(repo,['show',item.base+':'+path]);
            if (text && !text.includes('\0')) result.push({path,excerpt:sanitize(text).slice(0,2600)});
        } catch { /* missing or oversized blobs cannot support claims */ }
        if (result.length === 5) break;
    }
    return result;
}
