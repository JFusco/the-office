import { expect, test } from 'vitest';
import { observedCases } from '../../../../../server/delivery/readiness/major-upgrades/case-results';
import type { Selection } from '../../../../../server/delivery/readiness/major-upgrades/paired-selection';

const cases = [{ id: 'positive', title: 'supports usage', file: 'one.test.ts' }, { id: 'negative', title: 'rejects invalid', file: 'two.test.ts' }];
const files = cases.map(c => c.file);

test.each(['node', 'vitest', 'vitest-node'] as const)('%s binds each leaf to exactly one passing result in its own file', runner => {
    const selection: Selection = { runner, files, cases };
    const cwd = '/archive';
    const read = (condition: string) => {
        const rows = cases.map(c => ({ ...c, file: cwd + '/' + c.file, status: 'passed' }));
        if (condition === 'duplicate') rows.push({ ...rows[1] });
        if (condition === 'skipped duplicate') rows.push({ ...rows[1], status: 'skipped' });
        if (condition === 'wrong file') rows[1].file = rows[0].file;
        if (condition === 'suffix') rows[1].title = 'not this one - ' + rows[1].title;
        if (condition === 'wrong case') rows[1].title = rows[1].title.toUpperCase();
        if (['skipped', 'todo'].includes(condition)) rows[1].status = condition;
        if (condition === 'sibling') rows.push({ ...rows[1], title: 'a sibling', status: 'failed' });
        if (condition === 'deferred sibling') rows.push({ ...rows[1], title: 'a sibling', status: 'todo' });
        if (condition === 'retried sibling') rows.push({ ...rows[1], title: 'a sibling' });
        const passed = rows.filter(r => r.status === 'passed').length;
        const node = [...rows.map(({ file, title, status }, i) => ({
            type: status === 'failed' || status === 'todo' ? 'test:fail' : 'test:pass',
            data: { file, name: title, line: i + 1, column: 1, nesting: i, details: { type: 'test' },
                ...(status === 'skipped' ? { skip: true } : status === 'todo' ? { todo: 'later' } : {}) },
        })), { type: 'test:summary', data: { success: true, counts: { tests: rows.length, passed, failed: 0, cancelled: 0 } } }];
        const vitest = { success: true, numTotalTests: rows.length, numPassedTests: passed, numFailedTests: 0, numFailedTestSuites: 0,
            testResults: files.map(file => ({ name: cwd + '/' + file, status: 'passed',
                assertionResults: rows.filter(r => r.file === cwd + '/' + file).map(({ title, status }, index) => ({
                    title, status, ancestorTitles: ['suite ' + index],
                    duration: condition === 'typecheck only' ? undefined : 0,
                    failureMessages: condition === 'retried sibling' && title === 'a sibling' ? ['first attempt failed'] : [],
                })),
            })) };
        return observedCases(cwd, selection, runner === 'node' ? node : vitest);
    };
    expect(read('valid')).toMatchObject(cases.map(({ file, title }) => ({ file, title, status: 'passed' })));
    if (runner === 'node') expect(read('deferred sibling')).toEqual(read('valid'));
    else {
        expect(read('retried sibling')).toEqual(read('valid'));
        expect(() => read('typecheck only')).toThrow('Expected one passing leaf');
    }
    for (const mode of ['duplicate', 'skipped duplicate', 'wrong file', 'suffix', 'wrong case', 'skipped', 'todo', 'sibling'])
        expect(() => read(mode), mode).toThrow();
});
