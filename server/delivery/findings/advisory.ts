import { handsOff } from '../harness/scope';
import type { Store } from '../../store/store';
import type { Finding } from '../../../src/shared';

/** What a passed result's stop says when open findings veto it; the blocking finding IDs follow it. */
export const OPEN_FINDINGS_STOP = 'The passed result has open findings that block it';

/**
 * In hands-off projects a model's outcome decides; open findings on a passed result are advisory.
 * Elsewhere the original finding gate applies, except that an implement writer's own findings marked
 * advisory do not block its passed result while its approach keeps a technical review (`accept-stage-result.ts`),
 * and a finding another stage settles does not block either (`unowned-findings.ts`).
 */
export function findingsBlock(store: Pick<Store, 'project'>, findings: Finding[], isBlocking: (finding: Finding) => boolean): boolean {
    return !handsOff(store) && findings.some(isBlocking);
}
