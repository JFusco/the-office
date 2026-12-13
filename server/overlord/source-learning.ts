import { isDeepStrictEqual } from 'node:util';
import type { SourceRecheck } from '../../src/contracts/source-recheck';
import type { OfficeSnapshot } from '../../src/shared';
import { sourceRechecked } from '../maintenance/source-recheck';
import { digest } from '../store/readback-evidence';
import type { RecoveryCase } from './recovery-cases';

/** Only the typed facts accepted by the shared read can accompany its learning event.
 * Never open a packet here or forward source text, artifact paths or an earlier model's account. */
export function sourceLearning(state: OfficeSnapshot, batch: RecoveryCase[], proof: string | undefined) {
    if (!proof || !batch.length || new Set(batch.map(item => item.id)).size !== batch.length) return;
    let scope: Omit<SourceRecheck, 'proof'> | undefined;
    const proofs: string[] = [];
    for (const item of batch) {
        if (item.route !== 'source' || item.projectId !== state.project?.id || !sourceRechecked(state, item.id)) return;
        const receipt = state.maintenance?.runs.find(run => run.id === item.id)?.sourceRecheck;
        if (!receipt) return;
        const { proof: bound, ...comparison } = receipt;
        if (scope && !isDeepStrictEqual(scope, comparison)) return;
        scope = comparison;
        proofs.push(bound);
    }
    if (!scope || digest(proofs) !== proof) return;
    const issues = [...new Set(scope.gaps.map(gap => gap.issue))].sort((a, b) => a - b);
    if (issues.length > scope.issueCount) return;
    const shown = issues.slice(0, 12);
    return {
        method: 'One fresh read-only comparison verified against the open scanner issues and latest scan.',
        packetId: scope.packetId, sha256: scope.sha256, scan: scope.latest.run, attempt: scope.latest.attempt,
        issueCount: scope.issueCount, baselineGapIssues: shown, omittedGapIssues: issues.length - shown.length,
        sourceReview: 'Outstanding. Check each missing baseline before using the affected comparison.',
        originalFailuresPreserved: true,
    };
}
