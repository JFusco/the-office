import { z } from 'zod';
import type { Store } from '../../store/store';
import { digest } from '../../store/readback-evidence';
import { CMS_COVERAGE_SOURCE } from '../../../src/contracts/cms-source-coverage';
import { cmsIssueOwner } from './owner';
import { githubNodeId, githubObjectId, type CmsSourceHandoffPolicy } from './policy';

const instant = z.iso.datetime({ precision: 3 });
const sha256 = z.string().regex(/^[a-f0-9]{64}$/);
const positive = z.number().int().positive();
const captureEvidence = z.strictObject({
    run: positive, attempt: positive, artifactId: positive, archiveSha256: sha256,
    producerCommit: githubObjectId, checkRunId: positive, registryBlob: githubObjectId, lockBlob: githubObjectId,
    registeredCapturedAt: instant, comparisonCapturedAt: instant, registeredSha256: sha256, comparisonSha256: sha256,
});

const observation = z.strictObject({
    binding: sha256,
    issueNumber: positive,
    issueNode: githubNodeId,
    owner: cmsIssueOwner.strict(),
    verifiedAt: instant,
    capture: captureEvidence,
});
export type CmsHandoffObservation = z.infer<typeof observation>;

export function cmsHandoffSubject(store: Pick<Store, 'project'>) {
    return digest([store.project.id, store.project.repository, CMS_COVERAGE_SOURCE.id, CMS_COVERAGE_SOURCE.url, CMS_COVERAGE_SOURCE.report]);
}

export function cmsIssueBinding(store: Pick<Store, 'project'>, policy: CmsSourceHandoffPolicy) {
    return digest([cmsHandoffSubject(store), policy.repositoryId, policy.issueNumber, policy.issueNode]);
}

function decode(body: string): CmsHandoffObservation | undefined {
    try { return observation.parse(JSON.parse(body)); } catch { return undefined; }
}

export function cmsHandoffHistory(store: Store, subject: string): CmsHandoffObservation[] {
    const rows = store.db.prepare('SELECT body FROM cms_source_handoff_observations WHERE project_id=? AND subject=? ORDER BY run,attempt')
        .all(store.project.id, subject) as { body: string }[];
    return rows.flatMap(row => decode(row.body) ?? []);
}

/** Must be called inside the final Store transaction after independent source and owner evidence. */
export function recordCmsHandoff(store: Store, subject: string, value: CmsHandoffObservation) {
    const checked = observation.parse(value);
    const { run, attempt } = checked.capture;
    const row = store.db.prepare('SELECT body FROM cms_source_handoff_observations WHERE project_id=? AND subject=? AND run=? AND attempt=?')
        .get(store.project.id, subject, run, attempt) as { body: string } | undefined;
    if (row) {
        const saved = decode(row.body);
        if (!saved || saved.binding !== checked.binding || saved.issueNumber !== checked.issueNumber || saved.issueNode !== checked.issueNode ||
            digest(saved.owner) !== digest(checked.owner) || digest(saved.capture) !== digest(checked.capture)) return;
        return { observation: saved, duplicate: true };
    }
    store.db.prepare('INSERT INTO cms_source_handoff_observations (project_id,subject,run,attempt,body) VALUES (?,?,?,?,?)')
        .run(store.project.id, subject, run, attempt, JSON.stringify(checked));
    return { observation: checked, duplicate: false };
}
