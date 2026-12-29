import { basename, resolve } from 'node:path';
import { z } from 'zod';
import { redactEvidence } from '../../../incidents/redact-evidence';
import type { Selection } from './paired-selection';

const position = z.object({ line: z.int().positive(), column: z.int().positive(), nesting: z.int().nonnegative() });
const ancestry = z.object({ ancestorTitles: z.array(z.string().max(512)).max(32) });
const success = z.object({ file: z.string(), title: z.string(), status: z.literal('passed') });

/** Validate the reduced records again when reopening a sealed receipt. */
export function verifiedCases(selection: Selection, observed: unknown) {
    const selected = selection.runner === 'node' ? success.extend(position.shape).strict() : success.extend(ancestry.shape).strict();
    const rows = z.array(selected).length(2).parse(observed);
    if (rows.some(row => 'ancestorTitles' in row && row.ancestorTitles.some(name => redactEvidence(name) !== name)))
        throw Error('Unsafe test suite name');
    for (const [index, item] of selection.cases.entries())
        if (rows[index].file !== item.file || rows[index].title !== item.title) throw Error('Paired regression case changed');
    return rows;
}

const summary = z.object({ type: z.literal('test:summary'), data: z.object({
    file: z.string().optional(), success: z.literal(true),
    counts: z.object({ tests: z.int(), passed: z.int(), failed: z.literal(0), cancelled: z.literal(0) }),
}) });
const pass = z.object({ type: z.literal('test:pass'), data: position.extend({
    file: z.string(), name: z.string(), details: z.object({ type: z.enum(['test', 'suite']) }),
    skip: z.unknown().optional(), todo: z.unknown().optional(),
}) });
const plan = z.object({ type: z.literal('test:plan'), data: position.extend({ file: z.string(), count: z.int().positive() }) });

// Node reports a failing TODO as test:fail, with no failure in the run totals.
// Count it when checking completeness and duplicates. It can never verify a case.
const deferred = z.object({ type: z.literal('test:fail'), data: pass.shape.data.extend({
    todo: z.union([z.literal(true), z.string()]),
}) });
function nodeCases(cwd: string, raw: unknown) {
    const result = z.array(z.discriminatedUnion('type', [summary, plan, pass, deferred])).safeParse(raw);
    if (!result.success) throw Error('Invalid Node test events');
    const records = result.data, total = records.at(-1);
    if (total?.type !== 'test:summary' || total.data.file ||
        records.filter(e => e.type === 'test:summary' && !e.data.file).length !== 1) throw Error('Incomplete Node test events');
    const { tests, passed } = total.data.counts;
    const rows = records.flatMap((event, index) => {
        if (event.type === 'test:summary' || event.type === 'test:plan' || event.data.details.type !== 'test') return [];
        const { file, name, skip, todo, line, column, nesting } = event.data;
        const previous = records[index - 1];
        // Node emits a parent's subtest plan immediately before its result, at the child's depth.
        const parent = previous?.type === 'test:plan' && previous.data.nesting === nesting + 1 &&
            previous.data.file === file && previous.data.line === line && previous.data.column === column;
        // Node can name an empty file after its archive-relative CLI argument, including subdirectories.
        const placeholder = nesting === 0 && line === 1 && column === 1 &&
            (resolve(cwd, name) === file || name === basename(file));
        return [{ file, title: name, passed: skip === undefined && todo === undefined,
            leaf: !parent && !placeholder, location: { line, column, nesting } }];
    });
    if (tests !== rows.length || passed !== rows.filter(row => row.passed).length) throw Error('Incomplete Node test events');
    return rows.filter(row => row.leaf);
}

function vitestCases(raw: unknown) {
    const result = z.object({
        success: z.literal(true), numFailedTests: z.literal(0), numFailedTestSuites: z.literal(0),
        numTotalTests: z.int(), numPassedTests: z.int(), testResults: z.array(z.object({
            name: z.string(), status: z.literal('passed'), assertionResults: z.array(ancestry.extend({
                title: z.string(), status: z.enum(['passed', 'skipped', 'todo']), duration: z.number().nonnegative().optional(),
            })),
        })),
    }).safeParse(raw);
    if (!result.success) throw Error('Invalid Vitest report');
    const report = result.data;
    const rows = report.testResults.flatMap(f => f.assertionResults.map(a => ({
        file: f.name, title: a.title, passed: a.status === 'passed', executed: a.duration !== undefined,
        location: { ancestorTitles: a.ancestorTitles },
    })));
    if (report.numTotalTests !== rows.length || report.numPassedTests !== rows.filter(row => row.passed).length)
        throw Error('Incomplete Vitest report');
    return rows;
}

/** Count every matching leaf before looking at its status. A skipped duplicate is still ambiguous. */
export function observedCases(cwd: string, selection: Selection, raw: unknown) {
    const rows = selection.runner === 'node' ? nodeCases(cwd, raw) : vitestCases(raw);
    return verifiedCases(selection, selection.cases.map(({ file, title }) => {
        const matches = rows.filter(r => r.file === resolve(cwd, file) && r.title === title);
        const match = matches[0];
        if (matches.length !== 1 || !match.passed || ('executed' in match && !match.executed))
            throw Error(`Expected one passing leaf for ${file} titled "${title}"`);
        return { file, title, status: 'passed', ...match.location };
    }));
}
