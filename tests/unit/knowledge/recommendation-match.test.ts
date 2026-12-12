import { expect, test } from 'vitest';
import { improvementKey, instructionKey, relatedInstruction } from '../../../server/knowledge/recommendation-match';
import { learningLesson } from './knowledge-fixture';

test('identity includes destination, action and checks, with no filename case folding', () => {
    const item = { cause: 'drift', change: 'Fix A', regression: 'Exercise a change', acceptance: ['green', 'synced'] };
    const key = improvementKey('one', item);
    expect(improvementKey('one', { ...item, acceptance: [...item.acceptance].reverse() })).toBe(key);
    expect(improvementKey('two', item)).not.toBe(key);
    expect(improvementKey('one', { ...item, change: 'Fix a' })).not.toBe(key);
    expect(improvementKey('one', { ...item, acceptance: ['green'] })).not.toBe(key);
    const original = learningLesson('first', { paths: ['a', 'b'] });
    const other = { ...original, id: 'other', paths: ['b', 'a'] };
    expect(relatedInstruction('one', original, other)).toBe('same');
    expect(instructionKey('one', original)).not.toBe(instructionKey('two', original));
    expect(relatedInstruction('one', original, { ...other, paths: ['b'] })).toBeUndefined();
    expect(relatedInstruction('one', original, { ...other, check: 'Another command' })).toBe('review');
});

test('a shared file alone does not combine unrelated recommendations', () => {
    const original = learningLesson('a', { statement: 'Run scripts/docs/generate.cjs after integration' });
    expect(relatedInstruction('one', original, { ...original, statement: 'Document scripts/docs/generate.cjs options' })).toBeUndefined();
});

test('pathless reordering flags a review while sharing a tool does not', () => {
    const a = learningLesson('a', { statement: 'Before committing regenerate the catalog with pnpm wiki' });
    const b = { ...a, statement: 'Regenerate the catalog with pnpm wiki before committing' };
    expect(relatedInstruction('one', a, b)).toBe('review');
    expect(instructionKey('one', a)).not.toBe(instructionKey('one', b));
    expect(relatedInstruction('one', { ...a, statement: 'Run pnpm wiki' },
        { ...b, statement: 'Document pnpm lint options' })).toBeUndefined();
});

test('historical action-only lessons compare safely without adopting modern applicability', () => {
    const historical = learningLesson();
    Reflect.deleteProperty(historical, 'when');
    Reflect.deleteProperty(historical, 'check');
    const modern = learningLesson();
    expect(instructionKey('one', historical)).toBe(instructionKey('one', { ...historical, when: '', check: '' }));
    expect(relatedInstruction('one', historical, modern)).toBe('review');
});
