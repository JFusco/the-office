import { resolve } from 'node:path';
import type { LiveSession } from './session-bridge';
import type { SessionScope } from './session-scope';

// Keep provenance for the whole turn, independent of the rolling eight evidence excerpts.
// A command or message demotes a returned link permanently for this turn.
export function recordLink(scope: SessionScope, key: 'issues' | 'prs', number: number, output: boolean) {
    if (!scope[key].includes(number)) {
        scope[key].push(number);
        if (output) (scope.returnedOnly ??= { issues: [], prs: [] })[key].push(number);
    } else if (!output && scope.returnedOnly) {
        scope.returnedOnly[key] = scope.returnedOnly[key].filter(n => n !== number);
    }
}

export function scopeMatches(session: LiveSession, scope: SessionScope, repo: string, issue: number, prs: number[]) {
    const linked = scope.prs.filter(n => prs.includes(n));
    const named = scope.issues.includes(issue);
    if (!named && !linked.length) return false;
    const returned = scope.returnedOnly;
    if (!returned || session.provider !== 'codex' || session.status !== 'active' ||
        session.context?.activity !== 'active' || !session.cwd || session.project === scope.project ||
        resolve(session.cwd) === resolve(repo) || resolve(session.cwd).startsWith(resolve(repo) + '/')) return true;
    return named && !returned.issues.includes(issue) || linked.some(n => !returned.prs.includes(n));
}
