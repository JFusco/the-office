import { execFileSync } from 'node:child_process';
import type { Store } from '../store/store';
import { holdReason } from '../office/project-holds';
import { safePath } from './paths';

export const gitRead = (root: string, args: string[]) => execFileSync('git', ['-C',root,...args], {
    encoding:'utf8', timeout: 3000, maxBuffer: args[0] === 'ls-tree' ? 8 * 1024 * 1024 : 256 * 1024, stdio: ['ignore','pipe','ignore'],
}).trim();

/** Only real references survive. A matched reference proves existence, not the employee's interpretation. */
export function verifiedReferences(store: Store, refs: string[], git = gitRead, base?: string) {
    const { state, project } = store;
    return [...new Set(refs)].flatMap(ref => {
        if (state.goals?.some(g => g.id === ref && g.mapping !== 'unmapped') ||
            state.knowledge?.lessons.some(l => l.status === 'active' && l.id === ref) ||
            state.coordination?.jobs?.some(j => j.key === ref && !j.improvementId && !holdReason(project,j.key))) return [ref];
        if (!safePath(ref)) return [];
        try {
            const sha = base;
            if (sha && /^[a-f0-9]{40}$/.test(sha) && git(project.repo,['cat-file','-t',sha + ':' + ref]) === 'blob') return [ref + '@' + sha];
        } catch { /* a missing checkout cannot confirm a source */ }
        return [];
    });
}
