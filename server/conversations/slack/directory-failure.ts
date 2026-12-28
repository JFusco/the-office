/** Only classify failures from directory tool calls. Never pass provider text into a notice or log. */
export function directoryFailure(failure: unknown): Error {
    // The bridge may wrap the connector's response in an RPC error or a failed tool result.
    const auth = /\b(?:token_revoked|invalid_auth|token_expired|not_authed|401\s+unauthorized)\b/i;
    try {
        // Inspect decoded strings so line breaks in a diagnostic remain whitespace.
        let rejected = false;
        JSON.stringify(failure, (_key, value) => {
            if (typeof value === 'string' && auth.test(value)) rejected = true;
            return value;
        });
        if (rejected)
            return new Error('Slack directory authentication failed. Restore the Office connector before retrying. A successful retry can send the notice.');
    } catch { /* Malformed provider data gets the same private fallback. */ }
    return new Error('Slack directory unavailable or interrupted.');
}
