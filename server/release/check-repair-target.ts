import { z } from 'zod';
import { readActiveRelease } from './active-release';
import { pinnedController, readControllerPin } from './controller-pin';
import type { DeployContext } from './deploy-context';
import type { DeployFacts } from './deploy-facts';
import { standingStop } from './deploy-stop';
import { RepairBinding } from './repair-binding';
import { repairHistory } from './repair-history';
import { ServiceHealth } from './service-http';

const health = ServiceHealth.extend({ release: z.object({ status: z.literal('verified'), commit: z.string(),
    hash: z.string(), manifestDigest: z.string(), operation: z.string() }) });

/** Called within deployment exclusion, again during the fence Effect's preflight (including journal resume). */
export async function checkRepairTarget(ctx: DeployContext, input: RepairBinding, target: string, controller: string, frozen?: DeployFacts) {
    const plan = RepairBinding.parse(input);
    const active = readActiveRelease(ctx.dataRoot);
    if (!active || target !== plan.merge || readControllerPin(ctx.dataRoot)?.commit !== controller || standingStop(ctx.dataRoot))
        throw Error('Repair lacks the expected pin, release or clearance');
    const state = await repairHistory(ctx.execute, plan, active.commit);
    const current = health.parse(await ctx.office.health());
    const again = readActiveRelease(ctx.dataRoot);
    if (!again || current.release.commit !== active.commit || current.release.operation !== active.operation ||
        active.hash !== current.loadedHash || active.hash !== current.release.hash || active.manifestDigest !== current.release.manifestDigest ||
        JSON.stringify(again) !== JSON.stringify(active) || readControllerPin(ctx.dataRoot)?.commit !== controller || standingStop(ctx.dataRoot))
        throw Error('The pinned controller or verified running release changed');
    pinnedController(ctx.dataRoot, controller);
    if (state === 'included') throw Error('Verified running history already includes this merge. Check current recovery without deploying.');
    if (current.busy || current.fence.status !== 'open' || current.serviceInstanceId !== plan.instance ||
        frozen && (current.pid !== frozen.source.pid || current.loadedHash !== frozen.source.loadedHash ||
            frozen.source.commit !== plan.source || frozen.source.serviceInstanceId !== plan.instance ||
            frozen.controller !== controller || frozen.target.commit !== plan.merge))
        throw Error('Repair needs the exact idle, unfenced source instance');
}
