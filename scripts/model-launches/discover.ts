import ts from 'typescript';
import { createHash } from 'node:crypto';

export interface Site { file: string; line: number; kind: string; key: string }

// Keep arguments (including potential literal prompts) out of reports. A changed
// destination or forwarding expression must go back through manual classification.
function fingerprint(expression: string) {
    return createHash('sha256').update(expression).digest('hex').slice(0, 16);
}

// Include decisions made before a call (even when the forwarding expression stays unchanged).
const policy = /^server\/(?:workers\/(?:worker-runtime|worker-profiles|process|launch-policy|bound-writer|codex|claude|slack-desktop-tools|spawn-command|quota\/[^/]+)|telemetry\/model-routes|office\/service-health|scheduling\/scheduled-work|features\/review-(?:evidence|run)|github\/metered-runner)\.ts$/;
const sdk = /^(?:@openai\/|openai$|@anthropic-ai\/|@xai-org\/|@ai-sdk\/|ai$|@google\/genai|@deepseek-ai\/|ollama$)/;
const endpoint = /(?:api\.(?:openai|anthropic|deepseek|x\.ai)\b|\/(?:v1|v1beta)\/(?:chat\/completions|responses|messages|models\/[^/]+:generateContent)\b)/i;
const cli = /(?:^|[\\/])(?:codex|claude|grok|dsh|ollama)(?:\.exe)?$/i;
const binary = /(?:^|[\s/\\'"=])(?:codex|claude|grok|dsh|ollama)(?:\.exe)?(?:\s|$|['"])/i;
const native = /^(?:spawnChild|execFileSync|execFile|execSync|spawn|spawnSync|fork|execa|execaCommand|spawnCommand)$/;
const wrappers = /^(?:execute|command)$/;
const ordinary = new Set(['git', 'gh', 'twg', 'az', 'tar', 'unzip', 'plutil', 'security', 'launchctl', 'rm', '/bin/ps']);
const net = /^(?:fetch|axios|WebSocket|request|get|post)$/;

export function discover(file: string, source: string) {
    const sites: Site[] = [];
    const add = (line: number, kind: string, key: string) => {
        const site = { file, line, kind, key };
        sites.push(site);
        return site;
    };
    if (!/\.[cm]?[jt]sx?$/.test(file)) {
        const text = file.endsWith('package.json') ? JSON.stringify(JSON.parse(source).scripts ?? {}) : source;
        // Workflows include inline shell and github-script. Account for indirect
        // command changes even where no provider name appears in the script.
        if (/\.ya?ml$/.test(file) || file.endsWith('package.json') || file.startsWith('.husky/') || /\.(?:ba|z)?sh$/.test(file)) {
            add(1, 'entry', fingerprint(text));
        } else {
            add(1, 'foreign', fingerprint(text));
        }
        return sites;
    }
    if (policy.test(file)) add(1, 'policy', fingerprint(source));
    const tree = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
    const aliases = new Set<string>();
    const forwarding: [wrapper: string, callee: string][] = [];
    const definitions = new Map<string, string[]>();
    const workersByKey = new Map<string, { site: Site; call: ts.Node }[]>();
    function remember(name: string, value: ts.Expression) {
        const values = definitions.get(name) ?? [];
        values.push(value.getText(tree));
        definitions.set(name, values);
    }
    // A variable can change destination without any edit at the call.
    function withSelection(key: string, expression?: ts.Expression) {
        if (!expression) return key;
        const values = definitions.get(expression.getText(tree));
        return values ? key + '/' + fingerprint(values.join('\n')) : key;
    }
    // Index aliases and local forwarding functions before resolving their callers.
    function index(node: ts.Node) {
        if (ts.isVariableDeclaration(node) && node.initializer && ts.isIdentifier(node.name))
            remember(node.name.text, node.initializer);
        if (ts.isVariableDeclaration(node) || ts.isParameter(node)) {
            const init = node.initializer?.getText(tree);
            const wrapped = init && /^promisify\(\s*(\w+)\s*\)$/.exec(init)?.[1];
            if (init && /(?:^|\.)(?:spawn|spawnSync|execFile|execFileSync|exec|fork|command|spawnCommand|fetch)$/.test(init)
                || wrapped && (native.test(wrapped) || wrapped === 'exec'))
                aliases.add(node.name.getText(tree));
        }
        if (ts.isBindingElement(node) && /^(?:exec|spawn|fork|command|execute)/.test(node.propertyName?.getText(tree) ?? ''))
            aliases.add(node.name.getText(tree));
        if (ts.isImportSpecifier(node) && /^(?:exec|spawn|fork|command|execute)/.test(node.propertyName?.text ?? ''))
            aliases.add(node.name.text);
        if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.EqualsToken)
            remember(node.left.getText(tree), node.right);
        if (ts.isCallExpression(node)) {
            const target = node.expression.getText(tree);
            const callee = target.split('.').at(-1)!;
            const direct = native.test(callee) || wrappers.test(callee) || target === 'exec';
            const first = node.arguments[0];
            if (first && (direct || ts.isIdentifier(node.expression))) {
                let fn: ts.Node | undefined = node.parent;
                while (fn && !ts.isFunctionLike(fn)) fn = fn.parent;
                if (fn && ts.isFunctionLike(fn) && fn.parameters.some(p => p.name.getText(tree) === first.getText(tree))) {
                    const name = fn.name ?? (ts.isVariableDeclaration(fn.parent) ? fn.parent.name : undefined);
                    if (name && ts.isIdentifier(name)) {
                        if (direct) aliases.add(name.text);
                        else forwarding.push([name.text, callee]);
                    }
                }
            }
        }
        ts.forEachChild(node, index);
    }
    index(tree);
    let aliasCount: number;
    do {
        aliasCount = aliases.size;
        for (const [wrapper, callee] of forwarding)
            if (aliases.has(callee)) aliases.add(wrapper);
    } while (aliases.size > aliasCount);
    if ((tree as ts.SourceFile & { parseDiagnostics: ts.Diagnostic[] }).parseDiagnostics.length)
        throw Error('Cannot inspect malformed source: ' + file);
    function visit(node: ts.Node) {
        const emit = (kind: string, key: string) => add(tree.getLineAndCharacterOfPosition(node.getStart(tree)).line + 1, kind, key);
        // Keep sample evidence attached to an actual production decision.
        if (ts.isFunctionDeclaration(node) && node.name && /^server\/workers\/(?:claude|codex|bound-codex)\.ts$/.test(file)
            && /^(?:claudeArguments|claudeDiscussionArguments|codexArguments|codexDiscussionArguments|boundCodexArguments)$/.test(node.name.text))
            emit('adapter', node.name.text + '/' + fingerprint(node.getText(tree)));
        if (ts.isIfStatement(node) && (file === 'server/workers/claude.ts' && node.expression.getText(tree) === 'resumeSession'
            || file === 'server/workers/codex.ts' && node.expression.getText(tree).startsWith('sourceReviewDeny')
            || file === 'server/workers/worker-profiles.ts' && /'(?:brain-maintenance|slack-|transition|qa)'/.test(node.expression.getText(tree))))
            emit('adapter', fingerprint(node.getText(tree)));
        if (ts.isStringLiteralLike(node) || ts.isTemplateHead(node) || ts.isTemplateTail(node)) {
            if (endpoint.test(node.text) || sdk.test(node.text) && (ts.isImportDeclaration(node.parent) || ts.isCallExpression(node.parent) || ts.isExportDeclaration(node.parent))) emit('provider', fingerprint(node.text));
            if (/^(node:)?child_process$/.test(node.text)) emit('transport', 'import');
            if (binary.test(node.text) && /(?:^|\s)(?:exec|--print|-p|--headless|--single)(?:\s|$)/.test(node.text))
                emit('provider', fingerprint(node.text));
        }
        // Include the choice behind a forwarded variable, not just spawn(program, args).
        if (ts.isVariableDeclaration(node) && node.initializer && (/^(?:program|executable|binary)$/.test(node.name.getText(tree))
            || /^(?:args|claude|route|binding)$/.test(node.name.getText(tree)) && file === 'server/workers/worker-runtime.ts'))
            emit('selector', fingerprint(node.initializer.getText(tree)));
        if (ts.isCallExpression(node) || ts.isNewExpression(node)) {
            const target = node.expression.getText(tree);
            const name = ts.isElementAccessExpression(node.expression)
                ? node.expression.argumentExpression.getText(tree).replace(/['"]/g, '')
                : target.split('.').at(-1)!;
            const alias = aliases.has(target);
            const args = node.arguments ?? [];
            const first = args[0];
            const literal = first && ts.isStringLiteralLike(first) ? first.text : undefined;
            const signature = () => withSelection(fingerprint(node.getText(tree)), first);
            if ((name === 'run' || target.endsWith("['run']") || target.endsWith('["run"]')) && (/(?:agents|workers|runtime)\b/i.test(target) ||
                file === 'server/workers/agents.ts' || literal && /^(?:developer|lead|pm|qa|it|cto|knowledge|analyst)$/.test(literal))) {
                const opts = args[3];
                const route = [node.expression,first,opts].map(a => a?.getText(tree)).join('\n');
                const stage = opts && ts.isObjectLiteralExpression(opts) && opts.properties.find(p => p.name?.getText(tree) === 'stage');
                const value = stage && ts.isPropertyAssignment(stage) && ts.isStringLiteral(stage.initializer) ? stage.initializer.text : '';
                const role = literal && /^(developer|lead|pm|qa|it|cto|knowledge|analyst)$/.test(literal) ? literal : 'selected';
                const read = opts && ts.isObjectLiteralExpression(opts) && opts.properties.find(p => p.name?.getText(tree) === 'readOnly');
                const access = !opts || ts.isObjectLiteralExpression(opts) && !read && !opts.properties.some(ts.isSpreadAssignment)
                    ? 'default' : read && ts.isPropertyAssignment(read) && read.initializer.kind === ts.SyntaxKind.TrueKeyword ? 'read' : 'selected';
                const key = [role, /^[a-z-]{1,60}$/.test(value) ? value : 'selected', access, withSelection(withSelection(fingerprint(route), first), opts)].join('/');
                const group = workersByKey.get(key) ?? [];
                group.push({ site: emit('worker', key), call: node });
                workersByKey.set(key, group);
            } else if (native.test(name) || alias || wrappers.test(name) && first && !ts.isObjectLiteralExpression(first)
                || name === 'exec' && (target === 'exec' || /^(?:cp|child|process|require)/i.test(target) || /^\w+\.exec$/.test(target) && /child_process/.test(source) || literal && binary.test(literal))
                || ts.isParenthesizedExpression(node.expression) && /\b(?:spawnCommand|spawnSync|execFileSync|child_process)\b/.test(target) || name === 'Worker' || name === 'run' && literal && binary.test(literal)) {

                if (native.test(name) || alias && !wrappers.test(name) || !literal || !ordinary.has(literal) || args.some(a => /\bshell:\s*true/.test(a.getText(tree))))
                    emit('process', signature());
            } else if (net.test(name) && (/^(fetch|axios|WebSocket)$/.test(name) || /^(https?|axios|request)\b/.test(target))
                && !/^(?:officeUrl\(|['"`]\/api\/)/.test(first?.getText(tree) ?? '')) {
                emit('network', withSelection(fingerprint(target + '\n' + (first?.getText(tree) ?? '')), first));
            } else if (/(?:responses|messages|completions)\.create$|^(?:generateText|streamText|OpenAI|Anthropic)$/.test(target)
                || literal && binary.test(literal) && (cli.test(literal) && target !== 'require' && (/launch|invoke|dispatch|run/i.test(target) || /[\\/]/.test(literal) || args.length > 1 && !/^(?:includes|has|push|add|set)$/.test(name)) || args.length > 1 && ts.isArrayLiteralExpression(args[1]) || /\s(?:exec|--print|-p)\b/.test(literal))) {
                emit('provider', signature());
            }
        }
        ts.forEachChild(node, visit);
    }
    visit(tree);
    // Shared route expressions can reach different triggers. For those calls,
    // include the enclosing function name and distinguish branches within it.
    for (const group of workersByKey.values()) {
        if (group.length < 2) continue;
        for (const { site, call } of group) {
            let name: ts.Node | undefined;
            for (let parent = call.parent; parent && !name; parent = parent.parent) {
                if (ts.isFunctionLike(parent))
                    name = parent.name ?? (ts.isVariableDeclaration(parent.parent) ? parent.parent.name : undefined);
            }
            site.key += '/' + fingerprint((name?.getText(tree) ?? '') + '\n' + call.getText(tree));
        }
    }
    return sites;
}
