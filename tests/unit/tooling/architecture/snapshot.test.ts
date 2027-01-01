import { expect, test } from 'vitest';
import { committedFiles, comparisonBase, renames } from '../../../../scripts/architecture/snapshot';

test('reads UTF-8 blobs by byte count, including unusual paths, and fails on incomplete data', () => {
    const tree = '100644 blob aa\ttsconfig.json\0' + '100644 blob bb\tserver/one\nname.ts\0';
    const objects = 'aa blob 2\n{}\nbb blob 3\n€\n';
    const fake = (args: string[]) => Buffer.from(args[0] === 'ls-tree' ? tree : objects);
    expect(committedFiles(fake, 'test').get('server/one\nname.ts')).toBe('€');
    expect(() => committedFiles(args => args[0] === 'ls-tree' ? fake(args) : Buffer.alloc(0), 'test')).toThrow();
});
test('a missing or ambiguous base fails, and moves are keyed by destination', () => {
    const sha = 'a'.repeat(40);
    for (const result of ['', sha + '\n' + sha])
        expect(() => comparisonBase(() => Buffer.from(result), 'origin/main')).toThrow('one merge base');
    expect(renames(() => Buffer.from('R100\0old.ts\0new.ts\0'), sha).get('new.ts')).toBe('old.ts');
});
