import { createHash } from 'node:crypto';
import { z } from 'zod';

const text = z.string().trim().min(1);
export const vendorFinding = z.object({
    issue: z.number().int().nonnegative(), sourceId: text, sourceUrl: z.string().url(), locator: text,
    passage: text, profile: text, change: text, checks: z.array(text).min(1), lockDecision: text,
    title: text, labels: z.array(text).min(1),
}).strict();
export type VendorFinding = z.infer<typeof vendorFinding>;

/** The quoted source change and profile identify the finding even if next week's issue wording changes. */
export function vendorIssueDraft(finding: VendorFinding) {
    const normalized = (value: string) => value.normalize('NFC').trim().replace(/\s+/gu, ' ');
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
