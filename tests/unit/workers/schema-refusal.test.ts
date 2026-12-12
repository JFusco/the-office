import { expect, test } from 'vitest';
import { schemaRefusal } from '../../../server/workers/schema-refusal';

const message = "Invalid schema for response_format 'codex_output_schema': oneOf is not permitted";
const failure = JSON.stringify({ type: 'turn.failed', error: { message: JSON.stringify({ error: { message } }) } });
const claude = (type: string, metadata = {}) => JSON.stringify({ ...metadata, type: 'assistant', isApiErrorMessage: true, message: {
    content: [{ type: 'text', text: 'API Error: 400 ' + JSON.stringify({ error: { type, message: 'output_config.format.schema: Invalid schema' } }) }],
} });

test('only the provider protocol can attest to an invalid request', () => {
    expect(schemaRefusal('codex', failure)).toBe(true);
    expect(schemaRefusal('claude', claude('invalid_request_error'))).toBe(true);
    expect(schemaRefusal('claude', claude('authentication_error'))).toBe(false);
    expect(schemaRefusal('codex', message)).toBe(false);
    expect(schemaRefusal('codex', JSON.stringify({ type: 'item.completed', item: { type: 'agent_message', text: message } }))).toBe(false);
    expect(schemaRefusal('codex', JSON.stringify({ type: 'item.started', item: { type: 'command_execution' } }) + '\n' + failure)).toBe(false);
    expect(schemaRefusal('codex', JSON.stringify({ type: 'error', message: 'Quota reached. ' + message }))).toBe(false);
    expect(schemaRefusal('claude', failure)).toBe(false);
    expect(schemaRefusal('codex', failure + '\ntruncated')).toBe(false);
});

test('Claude terminal diagnostics must agree with the preceding schema event', () => {
    const assistant = claude('invalid_request_error');
    const terminal = (details = {}) => assistant + '\n' +
        JSON.stringify({ type: 'result', is_error: true, subtype: 'error_during_execution', ...details });
    const schema = 'output_config.format.schema: Invalid schema';
    expect(schemaRefusal('claude', terminal())).toBe(true);
    expect(schemaRefusal('claude', terminal({ errors: [schema], result: schema }))).toBe(true);
    expect(schemaRefusal('claude', terminal({ errors: ['Usage limit reached'] }))).toBe(false);
    expect(schemaRefusal('claude', terminal({ errors: [schema], result: 'Authentication required' }))).toBe(false);
    expect(schemaRefusal('claude', terminal({ errors: ['output_format.schema: Unsupported schema'] }))).toBe(false);
});

test('explicit authentication and capacity metadata rule out a schema refusal', () => {
    const codex = (event = {}, outer = {}, envelope = {}, provider = {}) => JSON.stringify({
        ...event, type: 'turn.failed', error: { ...outer, message: JSON.stringify({ ...envelope, error: { ...provider, message } }) },
    });
    const invalid = { type: 'invalid_request_error', code: 'invalid_json_schema' };
    expect(schemaRefusal('codex', codex({}, {}, { type: 'error', status: 400 }, invalid))).toBe(true);
    expect(schemaRefusal('codex', codex({ status: 401 }))).toBe(false);
    expect(schemaRefusal('codex', codex({}, { type: 'authentication_error' }))).toBe(false);
    expect(schemaRefusal('codex', codex({}, { code: 'rate_limit_exceeded' }))).toBe(false);
    expect(schemaRefusal('codex', codex({}, {}, { status: 429 }, invalid))).toBe(false);
    expect(schemaRefusal('codex', codex({}, {}, { status: 400 }, { ...invalid, code: 'invalid_api_key' }))).toBe(false);
    expect(schemaRefusal('claude', claude('invalid_request_error', { error: 'authentication_failed' }))).toBe(false);
});
