import { createRequire } from 'node:module';
import { expect, test } from 'vitest';

const { checkPairs } = createRequire(import.meta.url)('../../../../scripts/architecture/instruction-pairs.mjs');
const files: Record<string, string> = {
    'AGENTS.md': '[Backend](server/AGENTS.md) [Frontend](src/AGENTS.md)',
    'CLAUDE.md': '<!-- wiki-skill:start -->\n@AGENTS.md\n<!-- wiki-skill:end -->\nFallback',
    'server/AGENTS.md': 'Backend', 'server/CLAUDE.md': '@AGENTS.md',
    'src/AGENTS.md': 'Frontend', 'src/CLAUDE.md': '@AGENTS.md',
};
function check(changes: Record<string, string | undefined>) {
    const tree = { ...files, ...changes };
    return checkPairs(Object.keys(tree), (name: string) => tree[name]);
}
test('the three required scopes share their agreement with Claude', () => {
    expect(check({})).toEqual([]);
    expect(check({ 'src/AGENTS.md': undefined })).toEqual(['Missing or empty src/AGENTS.md']);
    expect(check({ 'server/CLAUDE.md': '<!-- @AGENTS.md -->' })[0]).toContain('server/CLAUDE.md');
    expect(check({ 'CLAUDE.md': '@src/AGENTS.md' })[0]).toContain('must start');
});
test('another scope needs both a sibling import and a root link', () => {
    expect(check({ 'server/qa/AGENTS.md': 'QA' })).toHaveLength(2);
});
