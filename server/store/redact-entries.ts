import { redactedText } from '../office/security';

/** One entry of an object as last redacted: its serialised text and the redacted text stored for it. */
export interface RedactedEntry { raw: string; redacted: string }
export interface RedactedEntries { redacted: string; entries: Map<string, RedactedEntry>; chars: number }

/** A serialised key shorter than this is redacted whole: splitting it costs more than it saves. */
export const LARGE_KEY_CHARS = 100_000;

const plain = (value: unknown): value is Record<string, unknown> => {
    if (typeof value !== 'object' || value === null) return false;
    const prototype: unknown = Object.getPrototypeOf(value);
    return prototype === Object.prototype || prototype === null;
};

/**
 * The redacted text of a plain object, redacting only the entries whose serialised text differs from `before`
 * and reusing the remembered redacted text of the rest. Redaction changes each string value on its own
 * (`security.ts`), so the entries joined are exactly what redacting the whole object gives.
 *
 * `raw` is the text already serialised for `value`. Returns undefined, for the caller to redact `raw` whole,
 * when `value` is not a plain object, has a `toJSON` of its own (which would also run for the one-entry wrapper
 * used here), or its entries serialised one at a time are not exactly `raw` (a value that changes between two
 * reads). `chars` counts the text actually redacted.
 */
export function redactEntries(value: unknown, raw: string, before?: ReadonlyMap<string, RedactedEntry>): RedactedEntries | undefined {
    if (!plain(value)) return undefined;
    const serializer = Object.getOwnPropertyDescriptor(value, 'toJSON');
    if ('toJSON' in value && (!serializer || !('value' in serializer) || typeof serializer.value === 'function')) return undefined;
    const found: { head: string; raw: string }[] = [];
    // Compare the wrapper's entries in place, without allocating a second full copy of the object.
    if (!raw.startsWith('{')) return undefined;
    let at = 1;
    for (const name of Object.keys(value)) {
        const descriptor = Object.getOwnPropertyDescriptor(value, name);
        if (!descriptor || !('value' in descriptor)) return undefined;
        const text = JSON.stringify({ [name]: descriptor.value });
        if (text === '{}') continue;
        if (found.length && raw[at++] !== ',') return undefined;
        const head = JSON.stringify(name) + ':';
        if (!text.startsWith(head, 1) || !raw.startsWith(head, at)) return undefined;
        const entry = text.slice(head.length + 1, -1);
        if (!raw.startsWith(entry, at + head.length)) return undefined;
        at += head.length + entry.length;
        found.push({ head, raw: entry });
    }
    if (at !== raw.length - 1 || raw[at] !== '}') return undefined;
    const entries = new Map<string, RedactedEntry>();
    let chars = 0;
    const redacted = found.map(entry => {
        const last = before?.get(entry.head);
        let text = last?.redacted;
        if (text === undefined || last?.raw !== entry.raw) {
            text = redactedText(JSON.parse(entry.raw));
            chars += text.length;
        }
        entries.set(entry.head, { raw: entry.raw, redacted: text });
        return entry.head + text;
    });
    return { redacted: `{${redacted.join(',')}}`, entries, chars };
}
