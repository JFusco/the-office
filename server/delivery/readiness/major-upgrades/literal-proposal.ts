/** One historical response format embedded a single multiline source verbatim.
 * Only the final text value can be literal. Parse the exact header as JSON and
 * never infer escapes, splice files or change test bytes. */
export function literalProposal(raw: string) {
    const marker = ',"text":"', end = '"}]}';
    const i = raw.indexOf(marker);
    if (i < 0 || i !== raw.lastIndexOf(marker) || !raw.endsWith(end) ||
        Buffer.byteLength(raw) > 32768) return;
    const prefix = raw.slice(0, i + marker.length);
    const text = raw.slice(prefix.length, -end.length);
    if (!text.includes('\n') || /"\s*(?:\}|,\s*"[^"\n]+"\s*:)/.test(text)) return;
    try {
        const header = JSON.parse(prefix + end);
        if (JSON.stringify(header) !== prefix + end || !Array.isArray(header.files) ||
            header.files.length !== 1 || header.files[0]?.text !== '') return;
        header.files[0].text = text;
        return header;
    } catch { return; }
}

export function proposalBody(raw: string) {
    try { return JSON.parse(raw); }
    catch (error) {
        const literal = literalProposal(raw);
        if (!literal) throw error;
        return literal;
    }
}
