import ts from 'typescript';
import type { Snapshot } from './snapshot';

export interface Dependency { specifier: string; lazy: boolean; typeOnly: boolean }

export function dependencyOf(node: ts.Node): Dependency | undefined {
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) {
        if (!node.moduleSpecifier || !ts.isStringLiteralLike(node.moduleSpecifier)) return;
        const clause = ts.isImportDeclaration(node) ? node.importClause : undefined;
        const bindings = ts.isExportDeclaration(node) ? node.exportClause : clause?.namedBindings;
        const allTypes = bindings && !ts.isNamespaceImport(bindings) && !ts.isNamespaceExport(bindings)
            && bindings.elements.length > 0 && bindings.elements.every(item => item.isTypeOnly);
        const typeOnly = ts.isExportDeclaration(node) ? node.isTypeOnly : clause?.isTypeOnly;
        return { specifier: node.moduleSpecifier.text, lazy: false, typeOnly: !!(typeOnly || (!clause?.name && allTypes)) };
    }
    if (ts.isImportEqualsDeclaration(node) && ts.isExternalModuleReference(node.moduleReference)
        && ts.isStringLiteralLike(node.moduleReference.expression))
        return { specifier: node.moduleReference.expression.text, lazy: false, typeOnly: node.isTypeOnly };
    if (!ts.isCallExpression(node) || !node.arguments[0] || !ts.isStringLiteralLike(node.arguments[0])) return;
    const lazy = node.expression.kind === ts.SyntaxKind.ImportKeyword;
    const requireCall = ts.isCallExpression(node.expression) && ts.isIdentifier(node.expression.expression)
        && node.expression.expression.text === 'createRequire';
    if (lazy || requireCall || (ts.isIdentifier(node.expression) && node.expression.text === 'require'))
        return { specifier: node.arguments[0].text, lazy, typeOnly: false };
}

// Resolution must see the files and path aliases from the same side of the diff.
export function resolver(files: Snapshot) {
    const config = ts.parseConfigFileTextToJson('tsconfig.json', files.get('tsconfig.json') ?? '{}');
    if (config.error) throw new Error('Cannot parse tsconfig.json');
    const { options, errors } = ts.convertCompilerOptionsFromJson(config.config.compilerOptions ?? {}, '/');
    if (errors.length) throw new Error(ts.flattenDiagnosticMessageText(errors[0].messageText, '\n'));
    const host = {
        getCurrentDirectory: () => '/',
        fileExists: (path: string) => files.has(path.slice(1)),
        readFile: (path: string) => files.get(path.slice(1)),
    };
    const cache = ts.createModuleResolutionCache('/', path => path, options);
    return (path: string, specifier: string) => {
        const match = ts.resolveModuleName(specifier, '/' + path, options, host, cache).resolvedModule;
        return match?.resolvedFileName.slice(1);
    };
}
