import type { Suggestion } from '../../src/contracts/initiative';

export const safePath = (path: string) => /^[\w-][\w.\/-]*$/.test(path) &&
    !path.split('/').some(p => !p || p.startsWith('.') || /^(node_modules|secrets?|credentials?)$/i.test(p));

export function narrowScope(p: Suggestion) {
    if (!p.paths.length || new Set(p.paths).size !== p.paths.length || p.paths.length > 4 || p.paths.some(path => !safePath(path) ||
        /auth|token|secret|credential|permission|policy|deploy|config|migration|schema|package|lockfile|workflow|public-api|office-process|governance|ratchet|contributing|agents|codeowners|security|provider|pipeline|release|billing|database/i.test(path))) return false;
    const tests = p.paths.filter(path => /^tests?\/.+\.(?:[cm]?[jt]sx?|py)$/.test(path));
    if (p.category === 'tests') return tests.length === p.paths.length;
    if (p.category === 'documentation') return p.paths.every(path => /^(docs\/.+|README)\.md$/i.test(path));
    const source = p.paths.filter(path => !/(?:^|[./_-])(?:__tests__|tests?|specs?|fixtures?|mocks?)(?:[./_-]|$)/i.test(path) &&
        /^(src|lib)\/.+\.[cm]?[jt]sx?$/.test(path));
    return p.category === 'bug' && source.length === 1 && tests.length >= 1 && tests.every(path=>/\.[cm]?[jt]s$/.test(path)) && tests.length + 1 === p.paths.length &&
        p.reproduction.trim().length >= 15;
}
