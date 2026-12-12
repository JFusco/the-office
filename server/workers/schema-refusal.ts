const schemaErrorCode = /^(?:invalid_request(?:_error)?|invalid_(?:json_)?schema)$/;
const codexSchema = /^Invalid schema for response_format ['"]codex_output_schema['"]:/;
const claudeSchema = /^(output_(?:config\.format|format)\.schema): (?:Invalid|Unsupported)\b/i;
const claudeApiError = /^API Error: 400\s*/;

type ErrorMetadata = {
    type?: string; error?: unknown; code?: string; status?: number | string; status_code?: number | string;
    statusCode?: number | string; codex_error_info?: string;
};

/** Omitted metadata is common. When supplied, it must agree with a rejected request. */
function schemaErrorMetadata(meta: ErrorMetadata | null | undefined, protocolEvent = false): boolean {
    if (!meta) return true;
    return [meta.status, meta.status_code, meta.statusCode].every(status => status == null || [400, 422, '400', '422'].includes(status)) &&
        [protocolEvent ? undefined : meta.type, meta.code, typeof meta.error === 'string' ? meta.error : undefined]
            .every(value => value == null || value === 'error' || typeof value === 'string' && schemaErrorCode.test(value)) &&
        (meta.codex_error_info == null || ['other', 'badRequest', 'bad_request'].includes(meta.codex_error_info));
}

function claudeError(text: string): string | undefined {
    const envelope = JSON.parse(text.replace(claudeApiError, ''));
    const error = envelope?.error;
    if (schemaErrorMetadata(envelope) && schemaErrorMetadata(error) &&
        error?.type === 'invalid_request_error' && typeof error.message === 'string') return error.message;
}

const schemaPath = (text: string) => claudeSchema.exec(text)?.[1].toLowerCase();

/** A provider protocol error before work, never text from a tool, assistant, stderr or saved
 * result. Ambiguous streams, including ones which performed an action, prove no rejection. */
export function schemaRefusal(program: string, stdout: string): boolean {
    if (program !== 'claude' && program !== 'codex') return false;
    let refused = false, claudePath: string | undefined;
    for (const line of stdout.split('\n')) {
        if (!line.trim()) continue;
        try {
            const event = JSON.parse(line);
            if (!schemaErrorMetadata(event, true) || !schemaErrorMetadata(event.error)) return false;
            if (program === 'codex') {
                if (['thread.started', 'turn.started'].includes(event.type) && !refused) continue;
                if (!['error', 'turn.failed'].includes(event.type)) return false;
                let message = event.error?.message ?? event.message;
                if (typeof message !== 'string') return false;
                if (message.trimStart().startsWith('{')) {
                    const envelope = JSON.parse(message);
                    if (!schemaErrorMetadata(envelope) || !schemaErrorMetadata(envelope?.error)) return false;
                    message = envelope?.error?.message;
                }
                if (typeof message !== 'string' || !codexSchema.test(message)) return false;
            } else {
                if (event.type === 'system' && event.subtype === 'init' && !refused) continue;
                if (event.type === 'result' && event.is_error === true && event.subtype === 'error_during_execution' && claudePath) {
                    if (event.errors != null && !Array.isArray(event.errors)) return false;
                    const reasons = [...(event.errors ?? []), ...(event.result == null || event.result === '' ? [] : [event.result])];
                    if (reasons.some(text => typeof text !== 'string' ||
                        (schemaPath(text) ?? schemaPath(claudeError(text) ?? '')) !== claudePath)) return false;
                    continue;
                }
                if (event.type !== 'assistant' || event.isApiErrorMessage !== true || event.message?.content?.length !== 1) return false;
                const block = event.message.content[0];
                if (block.type !== 'text' || typeof block.text !== 'string') return false;
                const path = schemaPath(claudeError(block.text) ?? '');
                if (!path || claudePath && claudePath !== path) return false;
                claudePath = path;
            }
            refused = true;
        } catch { return false; }
    }
    return refused;
}
