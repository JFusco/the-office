import { expect, test } from 'vitest';
import ts from 'typescript';
import { providerWrite } from '../../../../scripts/architecture/provider-writes';
import { moduleFacts } from '../../../../scripts/architecture/module-facts';

test('marks executable literal write candidates and ignores prompt text and explicit reads', () => {
    const { writes } = moduleFacts('server/a.ts', [
        'const prompt = "run git push and gh pr create";',
        "await execute('gh', ['api', path, '-X', 'GET']);",
        "await execute('gh', ['api', path, '--method', 'PATCH']);",
        "await execute('git', ['push', 'origin', name]);",
        "await fetch(url, {method:'post'});",
        "await execute('gh', ['pr','create']);",
        "await execute('gh', ['api', path, '-f', 'body=text']);",
        "await execute('gh', ['api', path, '--method','GET','-F','per_page=2']);",
    ].join('\n'));
    expect(writes.map(w => w.line)).toEqual([3,4,5,6,7]);
});

test('a mutation is distinct from a GraphQL query and a runner with computed arguments', () => {
    const file = ts.createSourceFile('calls.ts', [
        "execute('gh', ['api', 'graphql', '-f', 'query=mutation { save }']);",
        "execute('gh', ['api', 'graphql', '-f', 'query=query { viewer }']);",
        "execute('gh', args);",
    ].join('\n'), ts.ScriptTarget.Latest, true);
    const calls = file.statements.flatMap(item =>
        ts.isExpressionStatement(item) && ts.isCallExpression(item.expression) ? [providerWrite(item.expression)] : []);
    expect(calls).toEqual(['gh graphql mutation', undefined, undefined]);
});
