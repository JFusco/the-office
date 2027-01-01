import { expect, test } from 'vitest';
import { resolver } from '../../../../scripts/architecture/dependencies';
import { moduleFacts } from '../../../../scripts/architecture/module-facts';

test('detects loading forms and explicitly erased syntax', () => {
    const refs = moduleFacts('src/panel.ts', [
        "import './init'; import { type A } from './a'; import B, { type C } from './b';",
        "export type * from './c'; export {type D} from './d'; export * from './all';",
        "type T = import('./shape').Type; import X = require('./x');",
        "const m = require('./m'); void import('./lazy');",
    ].join('\n')).dependencies;
    expect(refs.filter(r => !r.typeOnly && !r.lazy).map(r => r.specifier)).toEqual(['./init','./b','./all','./x','./m']);
    expect(refs.filter(r => r.lazy).map(r => r.specifier)).toEqual(['./lazy']);
});
test('resolves aliases, .js specifiers and directory imports inside the given snapshot', () => {
    const resolve = resolver(new Map([
        ['tsconfig.json', '{"compilerOptions":{"moduleResolution":"Bundler","paths":{"@/*":["server/*"]}}}'],
        ['server/read.ts', ''], ['server/config/index.ts', ''],
    ]));
    expect(resolve('src/a.ts', '@/read')).toBe('server/read.ts');
    expect(resolve('src/a.ts', '../server/read.js')).toBe('server/read.ts');
    expect(resolve('src/a.ts', '../server/config')).toBe('server/config/index.ts');
    expect(resolve('src/a.ts', 'react')).toBeUndefined();
});
