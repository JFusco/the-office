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
    const parts: string[] = [], contexts: { label: string; lines: string[] }[] = [];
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
            const label = `Run ${run}, attempt ${attempt}, entry ${JSON.stringify(entry.display)}\n`;
            const neighbors = new Set<number>();
            let labeled = false;
            for (const i of failures) {
                const prefix = (labeled ? '' : label) + '> ';
                const capacity = remaining - Buffer.byteLength(prefix) - 1;
                const line = Buffer.from(lines[i]);
                // A full error marker must fit. Cropping the exit-code marker could change its meaning.
                const marker = lines[i].match(failedStep)![0];
                if (capacity < Buffer.byteLength(marker)) { truncated = true; continue; }
                let end = Math.min(capacity, line.length);
                if (end < line.length) {
                    truncated = true;
                    while (end && (line[end] & 0xc0) === 0x80) end--;
                }
                const quoted = prefix + line.subarray(0,end).toString() + '\n';
                parts.push(quoted); remaining -= Buffer.byteLength(quoted); labeled = true;
                for (const n of [i-1,i+1]) if (n >= 0 && n < lines.length && !failedStep.test(lines[n])) neighbors.add(n);
            }
            if (neighbors.size) contexts.push({ label, lines: [...neighbors].map(n => lines[n]) });

        }
    } catch { return gap('invalid-entry-content'); }
    if (!parts.length) return gap('missing-failed-step-text');
    // Neighboring text uses only space that no entry's explicit failure evidence needed.
    for (const {label,lines} of contexts) {
        let labeled = false;
        for (const line of lines) {
            const quoted = (labeled ? '' : label) + '> ' + line + '\n', size = Buffer.byteLength(quoted);
            if (size > remaining) { truncated = true; continue; }
            parts.push(quoted); remaining -= size; labeled = true;
        }
    }
    return { disposition: 'excerpts' as const, reason: truncated ? 'truncated-failure-excerpts' : 'failure-excerpts',
        text: parts.join('') };
}
