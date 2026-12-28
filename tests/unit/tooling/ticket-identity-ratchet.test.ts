import { readdirSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { expect, test } from 'vitest';
import { RESUME_ROUTES } from '../../../server/incidents/repair/resume-routes';
import pinned from './ticket-identity-pins.json' with { type: 'json' };

/**
 * The process rule: no ticket-specific process when a shared mechanism can carry the task.
 * These pins hold the counts as they stood when the rule gained a check. A count may fall;
 * lower its pin in the same change. A count that rises, or a new file that gains one, fails here.
 */
const root = fileURLToPath(new URL('../../../', import.meta.url));

const kinds = ['uuid', 'ticket', 'project'] as const;
type Kind = typeof kinds[number];
const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;
const TICKET_KEY = /\bGH-\d+\b/g;
const EQUALITY_OPERATORS = [
    ts.SyntaxKind.EqualsEqualsToken,
    ts.SyntaxKind.EqualsEqualsEqualsToken,
    ts.SyntaxKind.ExclamationEqualsToken,
    ts.SyntaxKind.ExclamationEqualsEqualsToken,
];

function countTicketKeys(node: ts.Node): number {
    if (!ts.isStringLiteral(node) && !ts.isTemplateLiteralToken(node)) return 0;
    return node.text.match(TICKET_KEY)?.length ?? 0;
}

/** The operand beneath parentheses, a non-null assertion or a type assertion. */
function unwrap(operand: ts.Expression): ts.Expression {
    while (ts.isParenthesizedExpression(operand) || ts.isNonNullExpression(operand) || ts.isAsExpression(operand)) operand = operand.expression;
    return operand;
}

function operandName(operand: ts.Expression): string {
    if (ts.isPropertyAccessExpression(operand)) return operand.name.text;
    return ts.isIdentifier(operand) ? operand.text : '';
}

function isProjectId(operand: ts.Expression): boolean {
    return /^[pP]roject(?:Id)?$/.test(operandName(operand))
        || (ts.isPropertyAccessExpression(operand) && operand.name.text === 'id'
            && /^[pP]roject$/.test(operandName(unwrap(operand.expression))));
}

function countProjectComparisons(node: ts.Node): number {
    if (!ts.isBinaryExpression(node) || !EQUALITY_OPERATORS.includes(node.operatorToken.kind)) return 0;
    const left = unwrap(node.left);
    const right = unwrap(node.right);
    return (isProjectId(left) && ts.isStringLiteralLike(right)) || (isProjectId(right) && ts.isStringLiteralLike(left)) ? 1 : 0;
}

function matchCount(kind: Kind, source: string, path = 'source.ts'): number {
    if (kind === 'uuid') return source.match(UUID)?.length ?? 0;

    const countNode = kind === 'ticket' ? countTicketKeys : countProjectComparisons;
    let count = 0;
    function visit(node: ts.Node): void {
        count += countNode(node);
        ts.forEachChild(node, visit);
    }
    visit(ts.createSourceFile(path, source, ts.ScriptTarget.Latest));
    return count;
}

function sourceFiles(dir: string): string[] {
    return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
        const path = join(dir, entry.name);
        return entry.isDirectory() ? sourceFiles(path) : entry.isFile() ? [path] : [];
    });
}

function counts(kind: Kind): Record<string, number> {
    const found: Record<string, number> = {};
    for (const path of sourceFiles(join(root, 'server')).sort()) {
        const count = matchCount(kind, readFileSync(path, 'utf8'), path);
        if (count) found[relative(root, path).split(sep).join('/')] = count;
    }
    return found;
}

/** Every file over its pin, and every pin a fallen count has left slack in. */
function compare(found: Record<string, number>, pins: Record<string, number>) {
    const over = Object.entries(found).filter(([file, count]) => count > (pins[file] ?? 0))
        .map(([file, count]) => `${file}: found ${count}, pinned ${pins[file] ?? 0}`);
    const slack = Object.entries(pins).filter(([file, pin]) => (found[file] ?? 0) < pin)
        .map(([file, pin]) => `${file}: found ${found[file] ?? 0}, pinned ${pin}`);
    return { over, slack };
}

function ticketJobFields(): number {
    const path = join(root, 'src/shared.ts');
    const file = ts.createSourceFile(path, readFileSync(path, 'utf8'), ts.ScriptTarget.Latest);
    const job = file.statements.find((node): node is ts.InterfaceDeclaration => ts.isInterfaceDeclaration(node) && node.name.text === 'TicketJob');
    if (!job) throw new Error('src/shared.ts no longer declares the TicketJob interface');
    return job.members.length;
}

const lowerable = (what: string, slack: string[]) => {
    if (slack.length) console.warn(`${what} fell below its pin; lower tests/unit/tooling/ticket-identity-pins.json:\n${slack.join('\n')}`);
};

test.each(kinds)('server code gains no %s literal that names one ticket, job or project', kind => {
    const { over, slack } = compare(counts(kind), pinned[kind]);
    lowerable(kind, slack);
    expect(over, 'Carry the task on a shared mechanism instead of naming one ticket, job or project (wiki/guides/office-process.md).').toEqual([]);
});

test('TicketJob gains no field', () => {
    const fields = ticketJobFields();
    if (fields < pinned.ticketJobFields) lowerable('TicketJob', [`src/shared.ts: found ${fields}, pinned ${pinned.ticketJobFields}`]);
    expect(fields, 'A new TicketJob field needs its pin raised on purpose, with the reason in the pull request.').toBeLessThanOrEqual(pinned.ticketJobFields);
});

test('no resume route is added', () => {
    const added = Object.keys(RESUME_ROUTES).filter(route => !pinned.resumeRoutes.includes(route));
    const removed = pinned.resumeRoutes.filter(route => !(route in RESUME_ROUTES));
    lowerable('RESUME_ROUTES', removed.map(route => `${route}: no longer a route`));
    expect(added, 'A new resume route needs its pin added on purpose, with the reason in the pull request.').toEqual([]);
});

test('the comparison reports what rose and what fell', () => {
    expect(compare({ 'a.ts': 2, 'b.ts': 1, 'new.ts': 1 }, { 'a.ts': 1, 'b.ts': 3, 'gone.ts': 2 })).toEqual({
        over: ['a.ts: found 2, pinned 1', 'new.ts: found 1, pinned 0'],
        slack: ['b.ts: found 1, pinned 3', 'gone.ts: found 0, pinned 2'],
    });
});

test('the patterns match an identity and pass a generic form', () => {
    expect(matchCount('uuid', "job: '65adb429-9566-45ea-823d-0ed564b5927d'")).toBe(1);
    expect(matchCount('ticket', "key === 'GH-23' || keys.includes(\"GH-100\")")).toBe(2);
    expect(matchCount('ticket', 'const label = `GH-23 ${n} GH-100 ${n} GH-140`; const key = `GH-273`')).toBe(4);
    expect(matchCount('ticket', "// 'GH-140'")).toBe(0);
    expect(matchCount('ticket', '/GH-140/')).toBe(0);
    expect(matchCount('ticket', 'const key = `GH-${n}`')).toBe(0);
    expect(matchCount('project', "store.project.id !== 'cms-field-vocabulary' || projectId === \"brain\" || project === 'brain'")).toBe(3);
    expect(matchCount('project', "state.project?.id === 'brain'")).toBe(1);
    expect(matchCount('project', "state.project!.id === 'brain'")).toBe(1);
    expect(matchCount('project', "(store.project as OfficeProject).id === 'brain'")).toBe(1);
    expect(matchCount('project', "'brain' === project.id")).toBe(1);
    expect(matchCount('project', "project.id === 'Team_A'")).toBe(1);
    expect(matchCount('project', "projectId !== 'string'")).toBe(1);
    expect(matchCount('project', "project.id == 'brain'")).toBe(1);
    expect(matchCount('project', "project.id != 'brain'")).toBe(1);
    expect(matchCount('project', "typeof project === 'string'")).toBe(0);
    expect(matchCount('project', 'project.id === other.id')).toBe(0);
});

test('an embedded ticket key puts an unpinned file over its limit', () => {
    const path = 'server/example.ts';
    const count = matchCount('ticket', "const note = 'Keep the GH-140 candidate'", path);
    expect(count).toBe(1);
    expect(compare({ [path]: count }, {}).over).toEqual([`${path}: found 1, pinned 0`]);
});

test('the server scan includes configuration and JavaScript files', () => {
    const config = 'server/office/historical-installation.json';
    const worker = 'server/knowledge/artifacts/extract-worker.mjs';
    expect(sourceFiles(join(root, 'server'))).toEqual(expect.arrayContaining([join(root, config), join(root, worker)]));
    expect(counts('uuid')[config]).toBe(1);
    expect(pinned.uuid[config]).toBe(1);
});
