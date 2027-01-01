import ts from 'typescript';

function literal(node?: ts.Node) {
    return node && ts.isStringLiteralLike(node) ? node.text : '';
}

// Candidate operations, not a call graph. A transport helper may be invoked inside Effects.
export function providerWrite(call: ts.CallExpression): string | undefined {
    const [program, options] = call.arguments;
    const method = /^(POST|PUT|PATCH|DELETE)$/i;
    if (ts.isIdentifier(call.expression) && call.expression.text === 'fetch' && options && ts.isObjectLiteralExpression(options)) {
        for (const field of options.properties) {
            if (ts.isPropertyAssignment(field) && field.name.getText().replace(/['"]/g, '') === 'method'
                && method.test(literal(field.initializer))) return 'fetch ' + literal(field.initializer).toUpperCase();
        }
    }
    if (!options || !ts.isArrayLiteralExpression(options)) return;
    const args = options.elements.map(literal);
    if (literal(program) === 'git' && args.includes('push')) return 'git push';
    if (literal(program) !== 'gh') return;
    if (args[0] === 'api') {
        if (args.some((arg, i) => (['-X', '--method'].includes(arg) && method.test(args[i + 1]))
            || /^(?:-X|--method=)(POST|PUT|PATCH|DELETE)$/i.test(arg))) return 'gh api write';
        if (args[1] !== 'graphql' && !args.some(arg => /^(--method|[-]X)/.test(arg))
            && args.some(arg => /^(-f|-F|--input|--field|--raw-field)(=|$)/.test(arg))) return 'gh api implicit POST';
        if (args[1] === 'graphql' && args.some(arg => /\bmutation\b/.test(arg))) return 'gh graphql mutation';
    }
    if (/^(pr|issue|release|repo|project)$/.test(args[0]) &&
        /^(create|edit|merge|close|comment|review|delete|ready|reopen|item-edit)$/.test(args[1]))
        return 'gh ' + args[0] + ' ' + args[1];
}
