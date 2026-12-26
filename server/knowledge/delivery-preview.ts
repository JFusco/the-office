import { harperOffer } from './brain/harper-requests';
import type { PendingRetrospective } from '../../src/contracts/knowledge';
import { isSha, originalGit } from '../delivery/publication/original-git';
import { commitChanges } from '../delivery/publication/package-impact';
import type { Store } from '../store/store';
import { command } from '../workers/process';
import type { PrivatePreview } from './brain-suggestion';
import { learningDigest } from './digest';
import { previewEnabled, previewStore, supportsPreview } from './preview-store';

// A mixed change is ineligible. Read only the committed path inventory, never worktree or evidence files.
const code = /^(?:src|server|scripts|tests?|web|packages)\/[\w./-]+\.(?:[cm]?[jt]sx?|css|py)$/;
const restricted = /(?:^|\/)(?:private|inbox|knowledge|official|curation|captures?|transcripts?|records?|recall|fixtures?|vendor|\.state)(?:[./_-]|$)/i;
const sensitive = /\b(?:private|confidential|client|customer|transcript|recall result|captured activity|inbox|curation|catalog refresh|project memory|outbox|pm queue)\b/i;

export async function deliveryPreview(store: Store, pending: PendingRetrospective): Promise<PrivatePreview | undefined> {
    if (!previewEnabled() || !supportsPreview(store) || pending.trigger !== 'completed') return;
    const job = store.state.coordination?.jobs?.find(item => item.id === pending.jobId);
    if (!job || job.status !== 'completed' || !job.pr || job.ciFollowupKey || job.improvementId ||
        !isSha(job.head) || !isSha(job.mergeCommit) || job.stage !== 'closeout') return;
    const { head: candidate, mergeCommit: revision, id: jobId, detail: review } = job;
    const { id: project, repository, repo } = store.project;
    const index = job.steps.map(step => step.stage).lastIndexOf('validate');
    const validation = job.steps[index]?.result;
    const closeout = job.steps.at(-1);
    if (validation?.commit !== candidate || validation.outcome !== 'passed' ||
        !validation.evidence.some(item => item.kind === 'checks' && item.commit === candidate) ||
        closeout?.stage !== 'closeout' || closeout.result.commit !== revision || closeout.result.outcome !== 'passed') return;
    const events = pending.opportunities ?? [];
    // captureLearning numbers accepted steps after insertion. Bind both receipts, including the closeout.
    const receipt = (stage: string, step: number) => {
        const result = job.steps[step].result;
        const digest = learningDigest(result);
        const id = `job:${jobId}:${stage}:${step + 1}:${digest}`;
        return events.find(item => item.id === id && item.digest === digest && item.stage === stage &&
            item.summary === result.summary && item.evidence.some(proof => proof.kind === 'learning' && proof.ref === id));
    };
    const event = receipt('validate', index);
    if (!event || !receipt('closeout', job.steps.length - 1) ||
        events.some(item => item.subject.kind !== 'job' || item.subject.id !== jobId || item.origin !== 'work' ||
            item.disposition !== 'accepted' || sensitive.test(item.summary) || item.evidence.some(proof => sensitive.test(proof.detail)))) return;

    const binding = learningDigest([events, closeout.result]);
    try {
        const records = previewStore(store);
        if (!records.enabled()) return;
        const git = originalGit(command, repo);
        const parents = (await git(['rev-list', '--parents', '-1', revision], { timeout: 5000 })).trim().split(' ');
        if (parents.length !== 3 || parents[0] !== revision || parents[2] !== candidate) return;
        const changes = await commitChanges(git, parents[1], revision);
        if (!changes.length || changes.some(({ path }) => !code.test(path) || restricted.test(path))) return;
        return {
            store: records, offer: harperOffer(store, validation.summary, job.key),
            source: { kind: 'engineering', project, repository, jobId, review, candidate, revision, evidenceId: event.id },
            current: (entry, last) => previewEnabled() && store.project.repo === repo &&
                learningDigest([entry.opportunities, last]) === binding,
        };
    } catch {
        // Missing local history or unavailable preview storage must never consume a Harper retry.
        return;
    }
}
