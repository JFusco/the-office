import { expect, test } from 'vitest';
import { actionInventory } from '../../../../../server/delivery/closeout/covered-alert/action-inventory';
const call = { type: 'response_item', payload: { type: 'function_call', call_id: 'a', name: 'exec' } };
const output = {
    type: 'response_item',
    payload: { type: 'function_call_output', call_id: 'a', output: 'Process running with session ID 321' }
};
const terminal = {
    type: 'event_msg',
    payload: {
        type: 'item_completed',
        item: { type: 'CommandExecution', id: 'op', process_id: '321', exit_code: 1, status: 'failed', aggregated_output: 'failed' }
    }
};
test('requires every native action, paired output and terminal process outcome', () => {
    expect(actionInventory([call, output, terminal]).map((a) => a.id)).toEqual(['event:op', 'call:a']);
    for (const records of [
        [call],
        [output],
        [call, output],
        [call, output, terminal, terminal],
        [call, output, terminal, { type: 'other', payload: {} }]
    ]) {
        expect(() => actionInventory(records)).toThrow();
    }
});
