import { harnessDelivers } from '../../harness/scope';
import { resolve } from 'node:path';
import type { TicketJob, WorkClaim } from '../../../../src/shared';
import { deliveryInputSha256 } from '../../../github/github-context';
import { requireDeliveryAuthority } from '../../harness/delivery-authority';
import type { TechnicalReviewRuntime } from '../../../workers/technical-review-handoff';
import type { GitHubDelivery } from '../github-delivery';
import { technicalReviewAssignmentSchema, type ReviewCompletion } from './assignment';
import { byteDigest, readReviewBytes, storeReviewBytes } from './artifacts';
import { observeReviewCheckout } from './checkout';
import type { ReviewInstructionsSnapshot } from './instructions';
import { recordReviewCompletion, recordReviewManifest, startReviewAttempt } from './receipt-store';
import { claimOwnsReview } from './writer-handoff';

export function createReviewDispatch(delivery: GitHubDelivery, job: TicketJob, inputs: ReviewInstructionsSnapshot) {
    const { store } = delivery, project = store.project.id;
    const writer = job.technicalReviewWriter!;
    let attempt: string | undefined;
    let claim: WorkClaim | undefined;
    let completion: ReviewCompletion | undefined;
    const runtime: TechnicalReviewRuntime = {
        start(id, issuingClaim) {
            if (!issuingClaim || !claimOwnsReview(store, job, issuingClaim, 'review'))
                throw new Error('The registered technical review claim changed');
            startReviewAttempt(store.db, { project, id, job: job.id, claim: issuingClaim.id, created_at: store.clock.now().toISOString() });
            attempt = id;
            claim = issuingClaim;
        },
        async issue({ dir, prompt, schemaPath, attempt: id }) {
            const candidate = await observeReviewCheckout(delivery, writer.candidate);
            if (candidate.checkoutSha256 !== writer.candidate.checkoutSha256) throw new Error('Candidate checkout identity changed');
            if (id !== attempt || !claim || !claimOwnsReview(store, job, claim, 'review') ||
                deliveryInputSha256(store, job.key) !== inputs.humanSha256)
                throw new Error('Technical review assignment or qualified instructions changed');
            if (harnessDelivers(store, job)) requireDeliveryAuthority(store, job);
            const approved = writer.inputs.map(input => ({ id: input.id, path: input.artifact?.path ?? null, required: input.required,
                gap: input.gap ?? (input.artifact ? null : 'missing'), freshDirectoryCapture: input.directoryCapture?.observedAt }));
            const manifestPath = resolve(dir, 'technical-review-assignment.json');
            const fullPrompt = `${prompt()}\nTECHNICAL REVIEW ASSIGNMENT: ${manifestPath}\n` +
                `Read supplied writer evidence through the verified paths below. Original locators are provenance. Use the frozen issue and comments as the instructions. ` +
                `For a fresh directory capture, use the manifest's file paths and digests and verify source provenance independently. Its timestamp is a fresh observation. ` +
                `Report independent provider reads as your own observations. In citedInputIds list only the supplied IDs relied on. ` +
                `For a served Office knowledge lookup, cite lookup:<assignment>:<index> alongside the applicable knowledge citation. ` +
                `Report required gaps explicitly. SUPPLIED INPUTS: ${JSON.stringify(approved)}`;
            const savedPrompt = storeReviewBytes(store.dataRoot, resolve(dir, 'technical-review-prompt.txt'), fullPrompt);
            const schemaBytes = readReviewBytes(store.dataRoot, schemaPath);
            const instructions = storeReviewBytes(store.dataRoot, resolve(dir, 'technical-review-instructions.json'), JSON.stringify(inputs));
            const lessonPath = resolve(dir, 'lessons.json');
            let lessons = null;
            try {
                const bytes = readReviewBytes(store.dataRoot, lessonPath);
                lessons = { path: lessonPath, bytes: bytes.length, sha256: byteDigest(bytes) };
            } catch (error) {
                if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
            }
            const manifest = technicalReviewAssignmentSchema.parse({
                version: 1, stage: 'github-review', project, repository: store.project.repository, ticket: job.key, job: job.id,
                claim: claim.id, attempt: id, issuedAt: store.clock.now().toISOString(), writer, humanSha256: inputs.humanSha256,
                githubSha256: inputs.githubSha256, githubObservedAt: inputs.githubObservedAt, prompt: savedPrompt,
                schema: { path: schemaPath, bytes: schemaBytes.length, sha256: byteDigest(schemaBytes) }, instructions, lessons,
            });
            recordReviewManifest(store.db, project, id, storeReviewBytes(store.dataRoot, manifestPath, JSON.stringify(manifest)));
            return fullPrompt;
        },
        complete(value) {
            if (!attempt) throw new Error('Technical review execution has no issued attempt');
            recordReviewCompletion(store.db, project, attempt, value);
            completion = value;
        },
    };
    return { runtime, attempt: () => attempt, claim: () => claim, completion: () => completion };
}
