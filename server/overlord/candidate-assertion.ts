import { posix } from 'node:path';
import type * as TS from 'typescript';
import type { ProposedFile } from './candidate-files';

function requireShape(value: unknown): asserts value {
    if (!value) throw Error('Use one declarative Vitest assertion on an approved display selector or raw stylesheet');
}

/** Never execute a model-written runner. Only an imported selector with literal inputs (or raw CSS)
 * may be compared against a literal. The original red cannot run a proposed implementation. */
export async function assertionTitle(file: ProposedFile, files: ProposedFile[]) {
    requireShape(Buffer.byteLength(file.text) <= 16 * 1024);
    const ts = (await import('typescript')).default;
    const parsed = ts.createSourceFile(file.path, file.text, ts.ScriptTarget.ESNext, true, ts.ScriptKind.TS);
    const { diagnostics } = ts.transpileModule(file.text, { fileName: file.path, reportDiagnostics: true });
    requireShape(!diagnostics?.length && parsed.statements.length === 3);
    const [a, b, last] = parsed.statements;
    requireShape(ts.isImportDeclaration(a) && ts.isImportDeclaration(b) && !a.attributes && !b.attributes &&
        !a.importClause?.isTypeOnly && !b.importClause?.isTypeOnly && ts.isStringLiteral(a.moduleSpecifier) &&
        ts.isStringLiteral(b.moduleSpecifier) && ts.isExpressionStatement(last));
    const [vitest, display] = a.moduleSpecifier.text === 'vitest' ? [a, b] : [b, a];
    const named = vitest.importClause?.namedBindings;
    requireShape(ts.isStringLiteral(vitest.moduleSpecifier) && vitest.moduleSpecifier.text === 'vitest' &&
        !vitest.importClause?.name && named && ts.isNamedImports(named) && named.elements.length === 2 &&
        named.elements.every(e => !e.propertyName && !e.isTypeOnly) && named.elements.map(e => e.name.text).sort().join() === 'expect,test');
    requireShape(ts.isStringLiteral(display.moduleSpecifier));
    const path = display.moduleSpecifier.text;
    const matches = files.filter(f => f.path !== file.path && posix.relative(posix.dirname(file.path),
        f.path.endsWith('.css') ? f.path + '?raw' : f.path.replace(/\.tsx?$/, '')) === path);
    requireShape(matches.length === 1);
    const css = matches[0].path.endsWith('.css'), clause = display.importClause, value = clause?.namedBindings;
    const selector = css ? !value && clause?.name?.text : !clause?.name && value && ts.isNamedImports(value) &&
        value.elements.length === 1 && !value.elements[0].isTypeOnly && value.elements[0].name.text;
    requireShape(selector && !['test', 'expect', 'undefined'].includes(selector));

    const literal = (node: TS.Expression): boolean => ts.isStringLiteral(node) || ts.isNumericLiteral(node) ||
        [ts.SyntaxKind.TrueKeyword, ts.SyntaxKind.FalseKeyword, ts.SyntaxKind.NullKeyword].includes(node.kind) ||
        ts.isIdentifier(node) && node.text === 'undefined' ||
        ts.isPrefixUnaryExpression(node) && node.operator === ts.SyntaxKind.MinusToken && ts.isNumericLiteral(node.operand) ||
        ts.isArrayLiteralExpression(node) && node.elements.every(literal) ||
        ts.isObjectLiteralExpression(node) && node.properties.every(p => ts.isPropertyAssignment(p) &&
            (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) && p.name.text !== '__proto__' && literal(p.initializer));
    const invoke = (node: TS.Expression, name: string): node is TS.CallExpression => ts.isCallExpression(node) &&
        !node.questionDotToken && ts.isIdentifier(node.expression) && node.expression.text === name;
    const test = last.expression;
    requireShape(invoke(test, 'test') && test.arguments.length === 2);
    const [title, fn] = test.arguments;
    requireShape(ts.isStringLiteral(title) && title.text.trim() && ts.isArrowFunction(fn) && fn.parameters.length === 0);
    const body = fn.body;
    const assertion = ts.isBlock(body) ? body.statements.length === 1 && ts.isExpressionStatement(body.statements[0])
        && body.statements[0].expression : body;
    requireShape(assertion && ts.isCallExpression(assertion) && !assertion.questionDotToken &&
        ts.isPropertyAccessExpression(assertion.expression) && !assertion.expression.questionDotToken &&
        ['toEqual', 'toStrictEqual', 'toBe', 'toContain'].includes(assertion.expression.name.text) &&
        assertion.arguments.length === 1 && literal(assertion.arguments[0]));
    const expect = assertion.expression.expression;
    requireShape(invoke(expect, 'expect') && expect.arguments.length === 1);
    const actual = expect.arguments[0];
    requireShape(css ? ts.isIdentifier(actual) && actual.text === selector : invoke(actual, selector) && actual.arguments.every(literal));
    return title.text;
}
