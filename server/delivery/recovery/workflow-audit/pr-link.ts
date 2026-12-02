import { savedAuthor } from '../../../github/identity/office-authors';
import { digest } from '../../../store/readback-evidence';
import { workKey, type EffectIntent, type TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';

function validDraftBody(body: string, job: TicketJob, marker: string, url: string) {
    // Match the complete current and historical comment templates in linkDraftIssue.
    const prefix = `${marker}: Draft PR ${url} is linked to this issue. `;
    const suffix = 'Sam will check PR readiness; maintainer merge and release gates still apply.';
    if (body === prefix + suffix) return true;
    if (!body.startsWith(prefix) || !body.endsWith(suffix)) return false;
    const legacy = body.slice(prefix.length, -suffix.length).match(/^Team-selected checks cover ([a-f0-9]{40}); (?:the retained independent review and validation apply\.|review=(?:none|focused|full), validation=(?:developer-checks|independent-checks|browser)\. \S(?:[\s\S]{0,2998}\S)?) $/);
    return legacy !== null && (job.head === legacy[1] || job.steps.some(step => step.result.commit === legacy[1]));
}

export function historicalPrLink(store: Store, job: TicketJob) {
    const repository = store.project.repository, issue = Number(job.key.slice(3));
    const pr = job.pr, url = 'https://github.com/' + repository + '/pull/' + pr;
    const unavailable = { reason: 'pr-link-unavailable' } as const;
    if (!Number.isSafeInteger(pr) || !pr || pr < 1 || job.prUrl !== url) return unavailable;
    const work = { projectId: store.project.id, kind: 'delivery' as const, id: job.id };
    if (job.existingPR) {
        const a = job.admission;
        return a?.kind === 'linked-pr' && a.projectId === work.projectId && a.jobId === job.id && a.key === job.key &&
            Number.isFinite(Date.parse(a.at)) && a.at === job.requestedAt && a.reference === url
            ? { value: { kind: 'linked-pr' as const, id: a.jobId, sha256: digest(a) } } : unavailable;
    }
    const key = 'draft-link-comment:' + pr, base = 'harness:' + job.id + ':' + key;
    const rows = store.db.prepare('SELECT body FROM effects WHERE work_key=? AND substr(id,1,?)=? LIMIT 65')
        .all(workKey(work), base.length, base) as { body: string }[];
    const intents: EffectIntent[] = rows.map(row => JSON.parse(row.body)).filter(intent => intent.id === base || /^:retry-[1-9]\d*$/.test(intent.id.slice(base.length)));
    if (rows.length === 65 || intents.some(intent => ['prepared', 'dispatching', 'uncertain'].includes(intent.status))) return unavailable;
    const verified = intents.filter(intent => intent.status === 'verified');
    if (verified.length !== 1) return unavailable;
    const [e] = verified;
    const target = 'https://github.com/' + repository + '/issues/' + issue, marker = 'Office delivery ' + job.id;
    const payload = e.payload as Record<string, unknown> | null;
    const receipt = e.receipt as Record<string, unknown> | null;
    if (e.target !== target || e.attemptId !== job.id || !e.work || workKey(e.work) !== workKey(work) ||
        e.operation !== 'github-issue-comment' || (e.expectedState as { key?: unknown } | null)?.key !== key ||
        payload?.issue !== issue || payload.pr !== pr || payload.marker !== marker ||
        typeof payload.body !== 'string' || !validDraftBody(payload.body, job, marker, url) ||
        payload.author !== savedAuthor(e) || !/^[\w-]+(?:\[bot\])?$/.test(payload.author) ||
        typeof receipt?.id !== 'number' || !Number.isSafeInteger(receipt.id) || receipt.id < 1 || receipt.url !== target + '#issuecomment-' + receipt.id) return unavailable;
    return { value: { kind: 'draft-link-effect' as const, id: e.id, sha256: digest(e) } };
}
