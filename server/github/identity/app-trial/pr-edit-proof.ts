import { isDeepStrictEqual } from 'node:util';
import type { EffectIntent } from '../../../../src/shared';
import type { GitHubAppConfig } from '../app-config';
import type { WriteOperation } from '../write-operations';
import { editQualification } from './edit-qualification';
import { scopedReadShortfall } from './scoped-read-report';

/**
 * What promotion of `pr-edit` needs beyond a verified, actor-bearing trial, or undefined when the proof has it (or
 * the route is not `pr-edit`): a configured numeric bot id the proof's writer pinned; a saved qualification that
 * recomputes exactly from the proof's own dispatch observation; and the receipt's report of every App-scoped read
 * `ok` under that writer's installation token. A missing permission therefore stops promotion.
 */
export function prEditProofRefusal(config: GitHubAppConfig, operation: WriteOperation, proof: EffectIntent): string | undefined {
    if (operation !== 'pr-edit') return;
    if (!config.botId || proof.writer?.botId !== config.botId) return 'a pr-edit proof needs the configured numeric bot id';
    const recomputed = editQualification(proof);
    if (!recomputed || !isDeepStrictEqual(recomputed, proof.qualification)) return 'a pr-edit proof is not a dispatch-observed edit by the pinned App bot';
    const shortfall = scopedReadShortfall((proof.receipt as { scopedReads?: unknown } | null)?.scopedReads, `app:${proof.writer.installationId}`);
    if (shortfall) return `a pr-edit proof's App-scoped token did not pass every read: ${shortfall}`;
}
