import { crc32, inflateRawSync } from 'node:zlib';
import { stripVTControlCharacters } from 'node:util';
import { sanitize } from '../../../office/security';
import { workflowZipEntries } from '../../recovery/workflow-audit/zip-inventory';
import { logArchiveLimit } from '../../recovery/workflow-audit/transport';

const textLimit = 32 * 1024, expandedLimit = 4 * logArchiveLimit;
const failedStep = /^(?:\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z +)?(?:##\[error\]|Error: Process completed with exit code [1-9]\d*\.? *$)/;
/** All archive structure and actual expansion are checked before any excerpt becomes PM input. */
export function workflowLogExcerpts(bytes: Buffer, run: number, attempt: number) {
    const gap = (reason: string) => ({ disposition: 'gap' as const, reason, text: reason });
    const entries = bytes.length <= logArchiveLimit && workflowZipEntries(bytes);
    if (!entries) return gap('malformed-or-oversize-archive');
    let expanded = 0, remaining = textLimit, truncated = false;
    const parts: string[] = [];
    try {
        for (const entry of entries) {
            if (entry.flags & ~0x080e || ![0, 8].includes(entry.method) || entry.uncompressed > logArchiveLimit ||
                entry.uncompressed + expanded > expandedLimit) return gap('unsupported-or-over-limit-entry');
            const compressed = bytes.subarray(entry.dataStart, entry.dataEnd);
            const data = entry.method === 0 ? compressed : inflateRawSync(compressed, { maxOutputLength: Math.min(logArchiveLimit, expandedLimit - expanded) || 1 });
            expanded += data.length;
            if (data.length !== entry.uncompressed || crc32(data) !== entry.crc || expanded > expandedLimit) return gap('invalid-entry-content');
            if (!/\.txt$/i.test(entry.display)) continue;
            const text = sanitize(stripVTControlCharacters(new TextDecoder('utf-8', { fatal: true }).decode(data))).replace(/[^\S\n]+/g, ' ');
            const lines = text.split('\n');
            const failures = lines.flatMap((line, i) => failedStep.test(line) ? [i] : []);
            if (!failures.length) continue;
            const selected = new Set<number>();
            for (const i of failures) for (let n = Math.max(0,i-1); n <= Math.min(lines.length-1,i+1); n++) selected.add(n);
            const label = `Run ${run}, attempt ${attempt}, entry ${JSON.stringify(entry.display)}\n`;
            const excerpt = label + [...selected].map(n => '> ' + lines[n]).join('\n') + '\n';
            const encoded = Buffer.from(excerpt);
            if (encoded.length > remaining) truncated = true;
            if (remaining) {
                let end = Math.min(remaining, encoded.length);
                while (end < encoded.length && end && (encoded[end] & 0xc0) === 0x80) end--;
                parts.push(encoded.subarray(0, end).toString()); remaining -= end;
            }
        }
    } catch { return gap('invalid-entry-content'); }
    if (!parts.length) return gap('missing-failed-step-text');
    return { disposition: 'excerpts' as const, reason: truncated ? 'truncated-failure-excerpts' : 'failure-excerpts',
        text: parts.join('') };
}
