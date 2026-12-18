import { resolve } from 'node:path';
import { homedir } from 'node:os';
import { digest, readArtifact } from '../../store/readback-evidence';
import { redactEvidence } from '../../incidents/redact-evidence';
import type { Store } from '../../store/store';
import type { TicketJob } from '../../../src/shared';

const safe = (text: string) => text && !text.includes(homedir()) && !text.includes('\0') && redactEvidence(text) === text;

/** Keep only bounded, unredacted content the model can safely reproduce. Never substitute sanitized PR bytes. */
export function reviewCopy({ title, body }: { title: string; body: string }) {
    if (typeof title === 'string' && typeof body === 'string' && title.length <= 1024 && body.length <= 24000 &&
        safe(title) && safe(body)) return { title, body };
}

/** Historical parks retain the content digest. A matching, owned draft can supply the missing bytes. */
function historicalCopy(store: Store, job: TicketJob) {
    try {
        const file = resolve(store.dataRoot, 'ticket-work', job.id, 'pr.json');
        const { bytes } = readArtifact(store, file);
        const { title, body } = JSON.parse(bytes.toString('utf8'));
        return reviewCopy({ title: title.trim(), body });
    } catch { return; }
}

export function descriptionContext(store: Store, job: TicketJob) {
    const metadata = job.parked?.metadata, review = job.reviewContext;
    if (!metadata || !review || review.head !== job.head || !/^[a-f0-9]{40}$/.test(review.baseSha)) return;
    const content = metadata.reviewed ? reviewCopy(metadata.reviewed) : historicalCopy(store, job);
    if (!content || digest(content) !== metadata.pr.contentSha256) return;
    const checks = job.steps.flatMap(({ stage, result }, step) =>
        result.outcome !== 'passed' || result.commit !== job.head ? [] :
            result.evidence.flatMap((item, index) => item.kind === 'checks' && item.commit === job.head && item.summary?.trim()
                ? [{ id: step + '/' + index, stage, summary: redactEvidence(item.summary.replaceAll(homedir(), '<home>')).slice(0, 1024) }]
                : [])).slice(0, 24);
    if (checks.length) return { ...content, head: job.head, base: review.baseSha, checks };
}
