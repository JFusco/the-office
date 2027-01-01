import { expect, test } from 'vitest';
import { moduleFacts } from '../../../../scripts/architecture/module-facts';

test('measures code and ignores comments, type-only files and re-exports', () => {
    expect(moduleFacts('src/shared.ts', 'export type { Entry } from "./entry"; // any'))
        .toMatchObject({ behavior: false, definitions: [], any: 0 });
    const data = moduleFacts('src/shared.ts', 'export interface Work {id:number}\nexport const pick = (x:any) => x ? 1 : 2;');
    expect(data).toMatchObject({ behavior: true, lines: 2, any: 1, branches: 1, definitions: ['InterfaceDeclaration Work', 'pick'] });
    expect(() => moduleFacts('broken.ts', 'export function (')).toThrow('broken.ts');
});
