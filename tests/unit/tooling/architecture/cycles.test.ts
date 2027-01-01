import { expect, test } from 'vitest';
import { cycles } from '../../../../scripts/architecture/cycles';

test('separates disjoint cycles, a self-import and ordinary caller paths', () => {
    const graph = new Map([
        ['main', ['a', 'external']], ['a',['b']], ['b',['c','a']], ['c',['c','d']],
        ['d',['e']], ['e',['d']], ['other',['d','b']],
    ]);
    expect(cycles(graph)).toEqual([['d','e'],['c'],['a','b']]);
});
