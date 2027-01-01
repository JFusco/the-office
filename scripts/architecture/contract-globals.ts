import ts from 'typescript';

const browser = new Set(['window', 'document', 'navigator', 'localStorage', 'sessionStorage', 'location']);

// Bind the contract in isolation so a parameter called "document" isn't a browser dependency.
export function contractGlobals(file: ts.SourceFile) {
    const options = { noResolve: true, noLib: true, types: [] };
    const host = ts.createCompilerHost(options);
    host.getSourceFile = name => name === file.fileName ? file : undefined;
    const checker = ts.createProgram([file.fileName], options, host).getTypeChecker();
    const found = new Set<string>();
    function visit(node: ts.Node) {
        if (ts.isIdentifier(node) && browser.has(node.text)) {
            const parent = node.parent;
            if (ts.isPropertyAccessExpression(parent) && parent.name === node) {
                if (parent.expression.getText() === 'globalThis') found.add(node.text);
            } else if (ts.isShorthandPropertyAssignment(parent)) {
                if (!checker.getShorthandAssignmentValueSymbol(parent)) found.add(node.text);
            } else if (!checker.getSymbolAtLocation(node)) found.add(node.text);
        }
        ts.forEachChild(node, visit);
    }
    visit(file);
    return [...found];
}
