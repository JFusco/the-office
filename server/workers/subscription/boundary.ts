import { lstatSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { CommandOptions } from '../spawn-command';
import { codexRevision } from './account';
import { argumentsFor, environment, schema, type Context } from './request';

function absent(path: string) {
    if (lstatSync(path, { throwIfNoEntry: false })) throw Error('Unexpected configuration');
}

export function checkDirectory(ctx: Context) {
    const cwd = join(ctx.root, 'empty'), output = join(ctx.root, 'output.json');
    if (realpathSync(cwd) !== cwd || realpathSync(join(ctx.root, 'temp')) !== join(ctx.root, 'temp') ||
        readdirSync(cwd).length || realpathSync(output) !== output || lstatSync(output).nlink !== 1 ||
        readFileSync(output, 'utf8') !== JSON.stringify(schema)) throw Error('Workspace changed');
    for (let dir = ctx.root; ; dir = dirname(dir)) {
        for (const name of ['.git', '.codex', '.claude', '.mcp.json', 'AGENTS.md', 'CLAUDE.md']) absent(join(dir, name));
        if (dir === dirname(dir)) break;
    }
    // Preserve managed policy. This pilot cannot attest to managed overrides.
    const domain = ctx.provider === 'codex' ? 'com.openai.codex.plist' : 'com.anthropic.claudecode.plist';
    absent(join('/Library/Managed Preferences', domain));
    absent(join('/Library/Managed Preferences', ctx.user, domain));
    if (ctx.provider === 'codex') absent('/etc/codex');
    else absent('/Library/Application Support/ClaudeCode');
}

export function boundary(ctx: Context, operation: 'status' | 'run', client: {path: string; verify(): void},
    admit: () => void): NonNullable<CommandOptions['checkLaunch']> {
    let checked = false;
    return (program, args, cwd, env, output, limit) => {
        if (checked || program !== client.path || cwd !== join(ctx.root, 'empty') || output !== undefined || limit !== undefined ||
            !isDeepStrictEqual(args, argumentsFor(ctx, operation)) ||
            !isDeepStrictEqual({ ...env }, { NODE_V8_COVERAGE: undefined, ...environment(ctx) }))
            throw Error('Invalid launch');
        checked = true;
        checkDirectory(ctx);
        if (ctx.review?.recovery?.isolatedCodex) codexRevision(ctx);
        client.verify();
        admit();
    };
}
