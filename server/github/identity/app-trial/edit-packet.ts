import { z } from 'zod';
import type { OfficeProject } from '../../../../src/shared';
import type { DescriptionRevision, PatchTarget } from '../../../../src/contracts/pr-metadata';
import { isDeepStrictEqual } from 'node:util';
import { sanitizeObject } from '../../../office/security';
import { digest } from '../../../store/readback-evidence';
import type { QualifyEntry } from '../app-config';
import { canonicalDigest } from '../route-entry';
import { PR_EDIT_TRIAL_OPERATION } from '../trial-grant';
import { changeDigest } from '../write-boundary';
import { PullFacts, trialIdentity, type TrialBinding } from './trial-packet';
import { refuse } from './trial-refusal';

const positive = z.number().int().positive();
/** The pull request's edit history as `descriptionRevision` fingerprints it: empty for a never-edited description. */
const Revision = z.strictObject({
    sha256: z.string().regex(/^[a-f0-9]{64}$/), edits: z.number().int().min(0).max(100),
    lastEditId: z.string().min(1).max(100).nullable(), lastEditedAt: z.string().min(1).max(40).nullable(),
});
/**
 * The pull request description trial's public approval packet, keyed by `edit` so it never parses as a comment
 * packet: the pull request's own facts, the one issue it natively closes (read under the App token before the PATCH),
 * the approved current title, body and edit history, and the changed body. Bodies are short: the whole command must
 * stay within the Office's 4,096-byte request limit.
 */
export const EditTrialPacket = z.strictObject({
    ...trialIdentity,
    edit: z.strictObject({
        pull: PullFacts,
        issue: positive,
        before: z.strictObject({ title: z.string().min(1).max(200), body: z.string().max(1000), revision: Revision }),
        body: z.string().min(1).max(1000),
    }),
});
export type EditTrialPacket = z.infer<typeof EditTrialPacket>;

/** Key order fixed: Effects compares a saved payload as text. The approved change digest binds every field. */
export interface EditPayload {
    number: number; issue: number; body: string;
    pull: { id: number; nodeId: string; head: { sha: string; ref: string }; base: { ref: string } };
}
export interface BoundEditTrial extends TrialBinding {
    packet: EditTrialPacket;
    route: 'pr-edit';
    kind: 'pr';
    operation: typeof PR_EDIT_TRIAL_OPERATION;
    payload: EditPayload;
    edit: EditTrialPacket['edit'];
}

/** The pre-state a description trial binds: the live title, body and whole edit-history fingerprint. */
export const editPreState = (before: { title: string; body: string; revision: DescriptionRevision }) =>
    ({ title: before.title, body: before.body, revision: { sha256: before.revision.sha256, edits: before.revision.edits, lastEditId: before.revision.lastEditId, lastEditedAt: before.revision.lastEditedAt } });

/**
 * What the packet alone binds, pure: this project and repository, a body that changes the description, a pre-state
 * digest over the approved title, body and history, and an intended change equal to the approved digest.
 */
export function bindEditPacket(project: Pick<OfficeProject, 'id' | 'provider' | 'repository'>, packet: EditTrialPacket): BoundEditTrial {
    const { edit } = packet, number = edit.pull.number, target = `https://github.com/${packet.repository}/pull/${number}`;
    if (project.provider !== 'github' || project.id !== packet.projectId || project.repository !== packet.repository)
        refuse('the project or repository is not the approved one');
    if (edit.body === edit.before.body) refuse('the approved body does not change the description');
    if (packet.beforeDigest !== canonicalDigest(editPreState(edit.before))) refuse('the pre-state digest does not bind the approved title, body and edit history');
    const payload: EditPayload = { number, issue: edit.issue, body: edit.body,
        pull: { id: edit.pull.id, nodeId: edit.pull.nodeId, head: { sha: edit.pull.head.sha, ref: edit.pull.head.ref }, base: { ref: edit.pull.base.ref } } };
    // The store redacts credential-like text in a saved intent, and the claim dispatches the saved payload.
    if (!isDeepStrictEqual(sanitizeObject(payload), payload)) refuse('the approved body holds text the Office redacts when it saves an intent');
    if (changeDigest({ id: packet.effectId, operation: PR_EDIT_TRIAL_OPERATION, target, payload }) !== packet.expectedDigest)
        refuse('the body or pull request does not match the approved change');
    const entry: QualifyEntry = { mode: 'qualify', effectId: packet.effectId, installationId: packet.installationId, repositoryId: packet.repositoryId,
        adapter: PR_EDIT_TRIAL_OPERATION, target, beforeDigest: packet.beforeDigest, expectedDigest: packet.expectedDigest };
    return { packet, entry, route: 'pr-edit', kind: 'pr', number, operation: PR_EDIT_TRIAL_OPERATION, target, payload, edit };
}

/** The patch observation target: the approved pull request, its title kept and its body changed. */
export function editPatchTarget(trial: BoundEditTrial): PatchTarget {
    const { pull, before, body } = trial.edit;
    return { repository: trial.packet.repository, number: trial.number, url: trial.target, base: pull.base.ref, branch: pull.head.ref, head: pull.head.sha,
        beforeSha256: digest({ title: before.title, body: before.body }), selectedSha256: digest({ title: before.title, body }), bodyChanged: true };
}
