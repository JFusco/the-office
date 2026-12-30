import { expect, test } from 'vitest';
import { qualityEntry, qualityInputs } from '../../../../server/delivery/repairs/quality-script';

test('binds one pinned checkout and one literal bash entry point', () => {
    const checkout = { uses: 'actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1', with: { 'persist-credentials': false } };
    const step = { run: 'bash --noprofile --norc -- scripts/quality.sh' };
    const job = { 'runs-on': 'ubuntu-latest', steps: [checkout, step] };
    const workflow = { name: 'Quality', on: ['push'], permissions: { contents: 'read' }, jobs: { quality: job } };
    expect(qualityEntry(workflow)).toBe('scripts/quality.sh');
    for (const change of [{ env: {} }, { on: 'workflow_run' }, { permissions: 'read-all' }, { defaults: {} },
        { jobs: { quality: { ...job, steps: [step, checkout] } } }])
        expect(() => qualityEntry({ ...workflow, ...change })).toThrow();
    for (const change of [{ shell: 'bash' }, { run: step.run + ' && npm publish' },
        { name: '$' + '{{ secrets.TOKEN }}' }, { run: step.run.replace('scripts', '..') }])
        expect(() => qualityEntry({ ...workflow, jobs: { quality: { ...job, steps: [checkout, { ...step, ...change }] } } })).toThrow();
});
test('accepts bounded literal tests and returns every input', () => {
    expect(qualityInputs('set -eu\ntest -f package.json\ntest -s sub/file.md\ntest -r a')).toEqual(['package.json', 'sub/file.md', 'a']);
});
test.each(['', 'test -f ../file', 'test -r a; curl', 'test -f file\r', 'test -f a\nsource b',
    'test -s $(env)', 'test -f a|bash', 'test -f a\n'.repeat(33), 'test -f $TOKEN', 'npm install', 'test -f link/../other'])
('refuses unsupported shell %s', line => {
    expect(() => qualityInputs('set -eu\n' + line)).toThrow();
});
