import { SLACK_DESKTOP_FEATURES } from './slack-desktop-tools';
import type { command } from './process';
import type { BoundWriter } from './bound-writer';

/** Child-only restrictions. Preserve inherited host policies and the ordinary writable CLI approval preset. */
export async function boundCodexArguments(binding: Pick<BoundWriter,'cwd' | 'outputs'>, execute: typeof command) {
    const features = [...SLACK_DESKTOP_FEATURES,'multi_agent','multi_agent_v2','apps','plugins','hooks','skill_mcp_dependency_install'];
    const restrictions = features.flatMap(feature => ['-c',`features.${feature}=false`]);
    // An empty mcp_servers table merges with user config. Disable each configured server individually.
    const output = await execute('codex',['mcp','list','--json',...restrictions],{cwd:binding.cwd,readOnly:true,timeout:15000});
    let servers: unknown;
    try { servers = JSON.parse(output); }
    catch { throw new Error('Cannot parse the bound writer tool inventory'); }
    if (!Array.isArray(servers) || servers.length > 256 || servers.some(s => typeof s?.name !== 'string' ||
        !/^[a-zA-Z0-9_-]{1,128}$/.test(s.name) || typeof s.enabled !== 'boolean')) throw new Error('Cannot establish the bound writer tool inventory');
    // Keep the CLI startup notice out of the model's strict native turn stream.
    return ['-c','suppress_unstable_features_warning=true',...restrictions,...servers.filter(s => s.enabled).flatMap(s => ['-c',`mcp_servers.${s.name}.enabled=false`]),
        ...(binding.outputs ? ['--add-dir',binding.outputs] : [])];
}

/** A successful native turn supplies the complete output. A saved or partial answer never completes this writer. */
export function boundCodexResult(raw: string, session: string) {
    const events = raw.split('\n').filter(line => line.trim()).map(line => JSON.parse(line));
    const threads = events.filter(e => e.type === 'thread.started');
    const last = events.at(-1);
    const pending = new Set<string>();
    for (const event of events) {
        if (!['command_execution','mcp_tool_call','web_search'].includes(event.item?.type)) continue;
        if (event.type === 'item.started') pending.add(event.item.id);
        if (event.type === 'item.completed') pending.delete(event.item.id);
    }
    const message = events.filter(e => e.type === 'item.completed' && e.item?.type === 'agent_message').at(-1);
    if (!/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(session) || pending.size || events[1]?.type !== 'turn.started' || threads.length !== 1 || threads[0] !== events[0] || threads[0].thread_id !== session ||
        events.filter(e => e.type === 'turn.started').length !== 1 || events.filter(e => e.type === 'turn.completed').length !== 1 ||
        events.some(e => e.type === 'error' || e.type === 'turn.failed') ||
        last?.type !== 'turn.completed' || typeof message?.item.text !== 'string')
        throw new Error('The bound Codex writer has no single completed native turn');
    return message.item.text as string;
}
