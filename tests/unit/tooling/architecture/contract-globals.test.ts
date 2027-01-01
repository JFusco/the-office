import ts from 'typescript';
import { expect, test } from 'vitest';
import { contractGlobals } from '../../../../scripts/architecture/contract-globals';

test('reports browser references, excluding shadowing, properties and type fields', () => {
    const file = ts.createSourceFile('src/contracts/example.ts', [
        'interface Limits { window: number }',
        'const read = (document: string, item: Limits) => document + item.window;',
        'const other = () => globalThis.window.location.href + localStorage.getItem("test");',
    ].join('\n'), ts.ScriptTarget.Latest, true);
    expect(contractGlobals(file)).toEqual(['window', 'localStorage']);
});
