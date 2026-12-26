import type { Review } from './review/selection';
import { dirname, join } from 'node:path';
import { codexHome } from './codex-home';
import type { Provider } from '../../telemetry/subscription/boundary';
import { CODEX_DEFAULT_EFFORT, CODEX_DEFAULT_MODEL } from '../../telemetry/model-routes';
import { DEVELOPER_EFFORT, DEVELOPER_MODEL } from '../claude';
import { codexDiscussionArguments } from '../codex';
import { codexNotifyArguments } from '../codex-notify';
import { assertWorkerSchema } from '../structured-output';

export const schema = { type: 'object', additionalProperties: false, required: ['answer'],
    properties: { answer: { type: 'string' } } };
export interface Context {
    provider: Provider;
    home: string;
    user: string;
    root: string;
    session: string;
    tag: string;
    review?: Review;
}

export function environment(ctx: Context) {
    const { provider, home, user, root } = ctx;
    const env: Record<string, string> = { HOME: home, USER: user, PATH: '/usr/bin:/bin:/usr/sbin:/sbin',
        TMPDIR: join(root, 'temp'), LANG: 'en_US.UTF-8' };
    if (ctx.review?.recovery?.isolatedCodex) {
        env.CODEX_HOME = codexHome(ctx);
        env.HOME = dirname(env.CODEX_HOME);
    }
    if (provider === 'claude') Object.assign(env, {
        CLAUDE_CODE_TMPDIR: env.TMPDIR, CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: '1', CLAUDE_CODE_DISABLE_REFUSAL_FALLBACK: '1',
        CLAUDE_CODE_DISABLE_MODEL_ACCESS_FALLBACK: '1', DISABLE_AUTOUPDATER: '1',
    });
    return env;
}

export function argumentsFor(ctx: Context, operation: 'status' | 'run') {
    const { provider, root, session } = ctx;
    if (provider === 'claude') {
        const common = ['--model', DEVELOPER_MODEL, '--effort', DEVELOPER_EFFORT, '--safe-mode', '--restricted',
            '--strict-mcp-config', '--no-chrome', '--settings', '{"disableAllHooks":true,"fastMode":false,"forceLoginMethod":"claudeai"}',
            '--tools', '', '--permission-mode', 'plan', '--permission-prompts', 'none'];
        // Read assistant text from the event stream. A schema would add a tool.
        return operation === 'status' ? [...common, 'auth', 'status', '--json'] :
            [...common, '--print', '--verbose', '--output-format', 'stream-json', '--no-session-persistence',
                '--session-id', session, '--max-turns', '1', '--disable-slash-commands'];
    }
    const auth = ['-c', 'forced_login_method="chatgpt"', '-c', 'cli_auth_credentials_store="file"',
        '-c', 'model_provider="openai"', ...codexNotifyArguments('codex')];
    if (operation === 'status') return ['login', 'status', ...auth];
    assertWorkerSchema('codex', schema);
    const route = { model: CODEX_DEFAULT_MODEL, effort: CODEX_DEFAULT_EFFORT };
    const args = codexDiscussionArguments(join(root, 'output.json'), join(root, 'empty'), route);
    const disabled = ['plugins', 'hooks', 'skill_mcp_dependency_install', 'code_mode', 'js_repl'];
    return [...args, ...auth, '--no-subagents', '-c', 'project_doc_max_bytes=0', '-c', 'features.memories=false', ...disabled.flatMap(name => ['-c', 'features.' + name + '=false']), '-'];
}
