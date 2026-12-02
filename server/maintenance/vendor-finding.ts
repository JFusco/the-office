import { createHash } from 'node:crypto';
import { z } from 'zod';

const text = z.string().trim().min(1);
export const vendorFinding = z.object({
    issue: z.number().int().nonnegative(), sourceId: text,
    // Codex sees the plain output string. Office applies URL validation first.
    sourceUrl: z.string().url().pipe(z.string()), locator: text,
    passage: text, profile: text, change: text, checks: z.array(text).min(1), lockDecision: text,
    title: text, labels: z.array(text).min(1),
}).strict();
export type VendorFinding = z.infer<typeof vendorFinding>;

const normalized = (value: string) => value.normalize('NFC').trim().replace(/\s+/gu, ' ');

/** The quoted source change and profile identify the finding even if next week's issue wording changes. */
export function vendorIssueDraft(finding: VendorFinding) {
    const identity = [finding.sourceId, finding.passage, finding.profile].map(normalized);
    const marker = '<!-- office-cms-finding:' + createHash('sha256').update(JSON.stringify(identity)).digest('hex') + ' -->';
    const body = [
        '## Summary', finding.change,
        '## Context', `Official source: ${finding.sourceId}\n\n${finding.sourceUrl}\n\nLocator: ${finding.locator}`,
        '## Details', `Affected profile: ${finding.profile}\n\n` + finding.passage.split('\n').map(line => '> ' + line).join('\n'),
        '## Expected Outcome', finding.change + '\n\n**Acceptance Criteria**\n\n' + finding.checks.map(check => '- [ ] ' + check).join('\n'),
        '## Additional Notes', `Source-lock decision: ${finding.lockDecision}`, marker,
    ].join('\n\n');
    return { marker, title: finding.title, body, labels: [...new Set(finding.labels)].sort(), assignees: [] };
}

/** A passage must match a whole paragraph, including every line of a block quote. */
export function vendorIssueEvidence(body: string, finding: VendorFinding, marker: string) {
    const sections = body.replace(/\r\n/g, '\n').split(/\n[ \t]*\n|\n(?=- \[[ xX]\] )/);
    const blocks = new Set(sections.map(block => normalized(block.replace(/^- \[[ xX]\] /, ''))));
    const has = (value: string, prefix = '') => blocks.has(normalized(value)) || blocks.has(normalized(prefix + value));
    const quotes = sections.filter(block => block.startsWith('>')).map(block => normalized(block.replace(/^> ?/gm, '')));
    const passage = quotes.length ? quotes.includes(normalized(finding.passage)) : has(finding.passage);
    const identity = passage && has(finding.sourceId, 'Official source: ') && has(finding.profile, 'Affected profile: ');
    const markers = body.split(/\r?\n/).filter(line => line.startsWith('<!-- office-cms-finding:'));
    const marked = markers.includes(marker);
    const confirmed = markers.length ? marked && markers.length === 1
        : finding.checks.every(check => has(check)) && has(finding.lockDecision, 'Source-lock decision: ');
    return { candidate: marked || identity, exact: identity && has(finding.sourceUrl) && confirmed };
}
