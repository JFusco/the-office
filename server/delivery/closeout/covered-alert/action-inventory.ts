import { digest } from '../../../store/readback-evidence';

export interface NativeAction {
    id: string;
    kind: string;
    input: string;
    output: string;
}
const passiveEvents = new Set(['task_started', 'task_complete', 'token_count', 'thread_settings_applied']);
const passiveItems = new Set(['reasoning', 'message', 'additional_tools']);
const passiveRecords = new Set(['session_meta', 'turn_context', 'world_state', 'token_usage_record']);

/** Only complete, understood native action records can be submitted for independent assessment. */
export function actionInventory(records: readonly any[]): NativeAction[] {
    const inputs = new Map<string, { kind: string; input: string }>(),
        outputs = new Map<string, string>();
    const actions: NativeAction[] = [];
    const cells = new Set<string>(),
        waits = new Map<string, string>();
    const continuing = new Set<string>(),
        finished = new Set<string>();
    for (const row of records) {
        const p = row.payload;
        if (passiveRecords.has(row.type)) continue;
        if (row.type === 'response_item') {
            if (passiveItems.has(p.type)) continue;
            if (['function_call', 'custom_tool_call'].includes(p.type)) {
                if (!p.call_id || !p.name || inputs.has(p.call_id)) throw new Error('Ambiguous native call.');
                if (p.name === 'wait') {
                    const cell = String(JSON.parse(p.arguments).cell_id);
                    if (!cells.has(cell)) throw new Error('A wait has no attributable native cell.');
                    waits.set(p.call_id, cell);
                }
                inputs.set(p.call_id, { kind: p.name, input: digest(p) });
            } else if (['function_call_output', 'custom_tool_call_output'].includes(p.type)) {
                const text =
                    typeof p.output === 'string'
                        ? p.output
                        : Array.isArray(p.output) &&
                            p.output.every((v: any) => v.type === 'input_text' && typeof v.text === 'string')
                          ? p.output.map((v: { text: string }) => v.text).join('\n')
                          : undefined;
                if (!inputs.has(p.call_id) || outputs.has(p.call_id) || text === undefined)
                    throw new Error('Missing or ambiguous native call result.');
                const cell = /^Script running with cell ID ([\w-]+)/m.exec(text)?.[1];
                const waited = waits.get(p.call_id);
                if (waited && cell !== waited && !/^Script completed\b/m.test(text))
                    throw new Error('Unverified native cell completion.');
                if (waited && !cell) cells.delete(waited);
                if (cell) cells.add(cell);
                outputs.set(p.call_id, digest(p));
                for (const match of text.matchAll(/running with session ID (\d+)/gi)) continuing.add(match[1]);
            } else throw new Error('Unaccounted native response item.');
            continue;
        }
        if (row.type !== 'event_msg') throw new Error('Unaccounted native record.');
        if (passiveEvents.has(p.type)) continue;
        if (p.type !== 'item_completed' || !p.item) throw new Error('Unaccounted native event.');
        const item = p.item;
        if (['UserMessage', 'AgentMessage', 'Reasoning'].includes(item.type)) continue;
        if (!item.id) throw new Error('Missing native operation identifier.');
        if (item.type === 'CommandExecution') {
            if (
                !['completed', 'failed'].includes(item.status) ||
                !Number.isInteger(item.exit_code) ||
                typeof item.aggregated_output !== 'string'
            )
                throw new Error('Missing terminal command outcome.');
            if (item.process_id != null) finished.add(String(item.process_id));
        } else if (item.type !== 'Extension' || item.kind !== 'web.search' || !Array.isArray(item.results)) {
            throw new Error('Unaccounted native operation.');
        }
        const { aggregated_output, results, exit_code, status, duration, ...issued } = item;
        actions.push({ id: 'event:' + item.id, kind: item.type, input: digest(issued), output: digest(item) });
    }
    for (const [id, call] of inputs) {
        const output = outputs.get(id);
        if (!output) throw new Error('Native call lacks a result.');
        actions.push({ id: 'call:' + id, ...call, output });
    }
    if (
        cells.size ||
        [...continuing].some((pid) => !finished.has(pid)) ||
        !actions.length ||
        actions.length > 1500 ||
        new Set(actions.map((a) => a.id)).size !== actions.length
    )
        throw new Error('Incomplete native operation inventory.');
    return actions;
}
