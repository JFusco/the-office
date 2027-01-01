import { expect, test } from 'vitest';
import { audit, inventory } from '../../../../scripts/architecture/audit';

test('walks a lazy browser import through a script barrel but does not make it a static cycle', () => {
    const result = audit(new Map([
        ['src/main.ts', "import type {A} from '../server/a'; void import('../scripts/barrel')"],
        ['scripts/barrel.ts', "export * from '../server/a'"],
        ['server/a.ts', "import '../src/main';"],
    ]));
    expect([...result.violations]).toEqual(['scripts/barrel.ts loads server/a.ts from browser code. Use import type for types.']);
    expect(result.cycles).toEqual([]);
});
test('flags contract dependencies, catch-all names and layers, and retains file-level diagnostics', () => {
    const report = inventory(audit(new Map([
        ['src/contracts/a.ts', "import type {FC} from 'react'; export const id = document.title;"],
        ['server/Utils/a.ts', ''], ['server/queue/helpers.tsx', ''], ['server/queue/read.ts', ''],
    ])));
    expect(report.violations).toHaveLength(4);
    expect(report.violations.join(' ')).toContain('document');
    expect(report.files).toBe(4);
});
