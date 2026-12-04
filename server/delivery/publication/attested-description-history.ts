import { isDeepStrictEqual } from 'node:util';
import { digest } from '../../store/readback-evidence';
import { descriptionRevision, readDescriptionHistory, type DescriptionHistory } from './description-history';
import { assertAttestedSelection } from './attested-metadata-state';
import { matchesBoundDescription } from './description-continuity';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { TicketJob } from '../../../src/shared';
import type { AttestedMetadataRecheck, PRMetadataRepair } from '../../../src/contracts/pr-metadata';

type Binding = PRMetadataRepair['binding'];
type Content = { title: string; body: string };
export function matchesAttestedRevision(history: DescriptionHistory, recheck: AttestedMetadataRecheck): boolean {
    const { selection } = recheck;
    return history.repository === recheck.repository && history.number === selection.pr && history.head === selection.head &&
        history.branch === recheck.branch && history.base === recheck.base && history.state === 'OPEN' &&
        digest({ title: history.title, body: history.body }) === selection.titleBodySha256 &&
        history.revision.sha256 === selection.revisionSha256 && history.revision.lastEditId === selection.editId &&
        history.revision.lastEditedAt === selection.editedAt && !history.edits.some(edit => edit.deletedAt !== null);
}

/** Exactly one new native edit in front of the unchanged attested revision suffices for the coordinated write. */
export function matchesAttestedWrite(history: DescriptionHistory, b: Binding, selected: Content, login: string, dispatched: string): boolean {
    const before = b.staleDescription?.revision;
    if (!before || !matchesBoundDescription(history, { ...b, before: selected }) || history.edits.length !== before.edits + 1 ||
        history.edits.some(edit => edit.deletedAt !== null)) return false;
    const added = history.edits.filter(edit => edit.id === history.revision.lastEditId);
    if (added.length !== 1 || added[0].editor?.login !== login || added[0].id === before.lastEditId ||
        !(Date.parse(added[0].editedAt) > Date.parse(before.lastEditedAt ?? '') &&
          Math.floor(Date.parse(added[0].editedAt) / 1000) >= Math.floor(Date.parse(dispatched) / 1000))) return false;
    const baseline = descriptionRevision({ edits: history.edits.filter(edit => edit.id !== added[0].id),
        lastEditedAt: before.lastEditedAt, includesCreatedEdit: history.includesCreatedEdit });
    return isDeepStrictEqual(baseline, before);
}

/** Checked again at both readiness and merge, where matching the description text alone would miss an edit/restore. */
export async function verifyAttestedPostWrite(delivery: GitHubDelivery, job: TicketJob, repair: PRMetadataRepair): Promise<void> {
    const recheck = assertAttestedSelection(delivery.store, job, repair);
    const selected = repair.assessment?.selected, revision = recheck.postWriteRevision;
    const history = await readDescriptionHistory(delivery.store, delivery.execute, job.pr);
    if (!selected || !revision || !matchesBoundDescription(history, { ...repair.binding, before: selected }) ||
        !isDeepStrictEqual(history.revision, revision) || assertAttestedSelection(delivery.store, job, repair) !== recheck)
        throw new Error('The verified description revision changed before readiness could be accepted');
}
