import ts from 'typescript';
import { contractGlobals } from './contract-globals';
import { dependencyOf, type Dependency } from './dependencies';
import { providerWrite } from './provider-writes';

function definitions(file: ts.SourceFile) {
    return file.statements.flatMap(statement => {
        if (ts.isImportDeclaration(statement) || ts.isExportDeclaration(statement) || ts.isImportEqualsDeclaration(statement))
            return [];
        if (ts.isVariableStatement(statement)) return statement.declarationList.declarations.map(d => d.name.getText());
        const named = ts.isFunctionDeclaration(statement) || ts.isClassDeclaration(statement)
            || ts.isInterfaceDeclaration(statement) || ts.isTypeAliasDeclaration(statement)
            || ts.isEnumDeclaration(statement) || ts.isModuleDeclaration(statement);
        const name = named ? statement.name?.getText() ?? 'default' : '';
        return [ts.SyntaxKind[statement.kind] + ' ' + name];
    });
}

export function moduleFacts(path: string, text: string) {
    const file = ts.createSourceFile(path, text, ts.ScriptTarget.Latest, true);
    if ('parseDiagnostics' in file && Array.isArray(file.parseDiagnostics) && file.parseDiagnostics.length)
        throw new Error('Malformed source ' + path);
    const dependencies: Dependency[] = [];
    const writes: { operation: string; line: number }[] = [];
    const bodies: { body: string; line: number }[] = [];
    const test = path.startsWith('tests/') || path.endsWith('.test.cjs');
    const lines = text ? text.trimEnd().split(/\r?\n/).length : 0;
    let behavior = false, branches = 0, any = 0, testCase = false;
    const line = (node: ts.Node) => file.getLineAndCharacterOfPosition(node.getStart()).line + 1;
    function visit(node: ts.Node) {
        const dependency = dependencyOf(node);
        if (dependency) dependencies.push(dependency);
        if (test) {
            if (ts.isCallExpression(node) && /^(it|test)(?:$|\.(?:each|concurrent|sequential|runIf|skipIf)\b)/.test(node.expression.getText())) testCase = true;
        } else {
            if (node.kind === ts.SyntaxKind.AnyKeyword) any++;
            if (ts.isIfStatement(node) || ts.isCaseClause(node) || ts.isConditionalExpression(node)
                || ts.isIterationStatement(node, false) || ts.isCatchClause(node)) branches++;
            if (ts.isFunctionLike(node) && 'body' in node && node.body) {
                behavior = true;
                if (ts.isBlock(node.body) && node.body.statements.length >= 3 && node.body.getWidth() >= 150)
                    bodies.push({ body: node.body.getText(), line: line(node) });
            }
            if (ts.isCallExpression(node) && path.startsWith('server/')) {
                const operation = providerWrite(node);
                if (operation) writes.push({ operation, line: line(node) });
            }
        }
        ts.forEachChild(node, visit);
    }
    visit(file);
    return {
        path, lines, dependencies, behavior, any, branches, writes, bodies, test, testCase,
        globals: path.startsWith('src/contracts/') ? contractGlobals(file) : [],
        definitions: path === 'src/shared.ts' ? definitions(file) : [],
    };
}
