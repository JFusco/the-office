import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';
import { REQUIREMENTS, requirementKey } from '../../../../../server/overseer/guest/battery/requirements';

test('the guide’s qualification table names every requirement and nothing else', () => {
    const guide = readFileSync(join(process.cwd(), 'docs/overseer.md'), 'utf8');
    const start = guide.indexOf('| Requirement | Prior evidence |');
    expect(start).toBeGreaterThan(0);
    const table = guide.slice(start, guide.indexOf('\n\n', start));
    const named = [...table.matchAll(/`((?:BND|TDN|RDR)-[A-Z-]+(?::(?:claude|codex))?)`/g)].map(match => match[1]);
    expect(named.sort()).toEqual(REQUIREMENTS.map(requirementKey).sort());
    expect(table).toContain('| Development result |');
    expect(table).toContain('| Receipt result |');
    expect(table).toMatch(/RDR-CODEX-SANDBOX:codex.*#811/);
});
