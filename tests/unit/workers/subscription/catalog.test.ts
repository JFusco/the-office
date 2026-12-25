import { expect, it } from 'vitest';
import { fixture, nativeLimit } from './fixture';

function withCatalog() {
    const test = fixture('codex');
    const fn = (name: string) => ({
        type: 'function', name, description: 'Synthetic function', strict: false,
        parameters: { type: 'object', properties: {}, required: [], additionalProperties: false },
    });
    const exec = {
        type: 'custom', name: 'exec', description: 'Synthetic declaration',
        format: { type: 'grammar', syntax: 'lark', definition: 'synthetic' },
    };
    const catalog = { type: 'response_item', payload: {
        type: 'additional_tools', id: 'catalog', role: 'developer',
        tools: [
            { type: 'namespace', name: 'functions', description: '', tools: [exec, fn('wait'), fn('request_user_input_async')] },
            { type: 'namespace', name: 'clock', description: '', tools: [fn('sleep')] },
        ],
    } };
    test.state.log.splice(2, 0, catalog);
    return test;
}

it('distinguishes the pinned initial Codex catalog from tool activity', async () => {
    const { state, run, claim } = withCatalog();
    state.log.splice(4, 0, {type: 'event_msg', payload: {type: 'item_completed', item: {type: 'UserMessage'}}});
    expect(await run()).toBe('completed');
    expect(state.launches).toHaveLength(1);
    claim().close();
});

it.each(['no assistant activity', 'a completed agent message', 'a native error'])(
    'checks a named Codex refusal with the initial catalog and %s', async activity => {
        const { state, run, claim } = withCatalog();
        state.rows.splice(2, state.rows.length - 2, { type: 'turn.failed', error: { message: "You've hit your usage limit." } });
        state.log.splice(4);
        state.onRun = nativeLimit;
        const clean = activity === 'no assistant activity';
        if (activity === 'a native error') state.log.push({ type: 'event_msg', payload: { type: 'error' } });
        if (activity === 'a completed agent message') state.log.push({ type: 'event_msg', payload: { type: 'item_completed', item: { type: 'AgentMessage' } } });
        expect(await run()).toBe(clean ? 'limit' : 'held');
        expect(state.launches).toHaveLength(1);
        if (clean) claim().close();
        else expect(claim).toThrow('Outstanding launch');
    },
);

it.each(['late', 'duplicate', 'missing id', 'wrong role', 'malformed namespace', 'unknown tool', 'arguments',
    'call', 'custom call', 'output', 'event tool', 'model conflict', 'completion error', 'execution event'])(
    'holds Codex evidence with %s', async fault => {
        const { state, run, claim } = withCatalog();
        const rows = state.log, catalog = rows[2], entry = catalog.payload.tools[0].tools[1];
        if (fault === 'late') rows.splice(3, 0, ...rows.splice(2, 1));
        if (fault === 'duplicate') rows.splice(3, 0, catalog);
        if (fault === 'missing id') delete catalog.payload.id;
        if (fault === 'wrong role') catalog.payload.role = 'assistant';
        if (fault === 'malformed namespace') catalog.payload.tools[0].tools = [];
        if (fault === 'unknown tool') entry.name = 'unexpected';
        if (fault === 'arguments') entry.arguments = '{}';
        if (fault === 'model conflict') rows[4].payload.model = 'other';
        if (fault === 'completion error') rows[5].payload.error = 'interrupted';
        if (fault === 'event tool') rows.splice(4, 0, {type:'event_msg',payload:{type:'item_completed',item:{type:'CommandExecution'}}});
        if (fault === 'execution event') rows.splice(4, 0, {type:'event_msg',payload:{type:'exec_command_begin'}});
        if (['call','custom call','output'].includes(fault)) rows.splice(4, 0, {type:'response_item',payload:{
            type: fault === 'call' ? 'function_call' : fault === 'output' ? 'function_call_output' : 'custom_tool_call',
        }});
        expect(await run()).toBe('held');
        expect(state.launches).toHaveLength(1);
        expect(claim).toThrow('Outstanding launch');
    },
);

it.each(['missing answer', 'missing completion', 'duplicate completion', 'duplicate agent message'])(
    'holds a successful stream with %s in the native Codex receipt', async fault => {
        const { state, run, claim } = withCatalog();
        const log = state.log, last = log.at(-1);
        if (fault === 'missing answer') delete last.payload.last_agent_message;
        if (fault === 'missing completion') log.pop();
        if (fault === 'duplicate completion') log.push(last);
        if (fault === 'duplicate agent message') {
            const agent = { type: 'event_msg', payload: { type: 'item_completed', item: { type: 'AgentMessage',
                content: [{ type: 'Text', text: state.rows[2].item.text }] } } };
            log.splice(4, 0, agent, agent);
        }
        expect(await run()).toBe('held');
        expect(state.holds).toEqual(['Codex receipt']);
        expect(claim).toThrow('Outstanding launch');
    },
);

it.each(['matching', 'conflicting text', 'empty', 'wrong kind', 'missing text'])(
    'checks completed agent content alongside the Codex answer with %s', async fault => {
        const { state, run, claim } = withCatalog();
        const answer = state.rows[2].item.text;
        const content: Record<string, unknown>[] = [{ type: 'Text', text: answer }];
        if (fault === 'conflicting text') content[0].text = 'other';
        if (fault === 'empty') content.pop();
        if (fault === 'wrong kind') content[0].type = 'Other';
        if (fault === 'missing text') delete content[0].text;
        state.log.splice(4, 0,
            { type: 'response_item', payload: { type: 'message', role: 'assistant',
                content: [{ type: 'output_text', text: answer }] } },
            { type: 'event_msg', payload: { type: 'item_completed', item: { type: 'AgentMessage', content } } });
        const ok = fault === 'matching';
        expect(await run()).toBe(ok ? 'completed' : 'held');
        expect(state.holds).toEqual(ok ? [] : ['Codex receipt']);
        if (ok) claim().close();
        else expect(claim).toThrow('Outstanding launch');
    },
);
