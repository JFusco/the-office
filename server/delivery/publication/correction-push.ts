import { metadataClaim } from './metadata-claim';
import { metadataWorkspace } from './metadata-workspace';
import { readCorrection } from './corrected-metadata';
import { lintPRContent } from './pr-body';
import type { TicketJob } from '../../../src/shared';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import { digest } from '../../store/readback-evidence';
import { assertMetadataBinding } from './metadata-context';
import { savedMetadataAssessment } from './metadata-assessment';
import { verifyRepairCandidate } from '../repairs/delivery-repairs';

/** Require the exact reviewed selection on both sides of the ordinary guarded branch update. */
export async function correctionPush(delivery: GitHubDelivery, job: TicketJob, remote: string) {
    const r = job.prMetadataRepair!, claim = structuredClone(metadataClaim(delivery, job)), proof = digest(r);
    const guard = () => {
        metadataClaim(delivery, job, claim);
        assertMetadataBinding(delivery, job);
        if (job.prMetadataRepair !== r || digest(r) !== proof || !r.refresh || r.phase !== 'review' || job.stage !== 'draft')
            throw Error('Conflict correction selection changed before publication');
    };
    guard();
    if (remote !== r.refresh!.previous.head && remote !== job.head) throw Error('Unexpected conflict predecessor');
    savedMetadataAssessment(delivery, job);
    const cwd = await metadataWorkspace(delivery, job);
    const content = await readCorrection(delivery, job, remote !== job.head);
    await lintPRContent(delivery.execute, cwd, { ...content, source: 'developer' }, Number(job.key.slice(3)));
    guard();
    return { guard, preflight: async () => {
        guard();
        await readCorrection(delivery, job, true);
        await verifyRepairCandidate(delivery.store.project, job, delivery.execute);
        guard();
    } };
}
