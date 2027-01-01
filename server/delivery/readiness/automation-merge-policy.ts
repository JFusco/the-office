import { refusal as dependabotRefusal } from '../intake/dependabot/qualify';
import { pinCourier } from '../intake/dependency-bots/pin-courier';
import { LinkObservationConflict } from '../repairs/bot-redo/link-wait';
import type { GitHubDelivery } from '../pipeline/github-delivery';
import type { TicketJob } from '../../../src/shared';

/** Existing native bot qualification remains authoritative; titles alone never waive review. */
export async function automationMergePolicy(delivery: GitHubDelivery, job: TicketJob, pr: any): Promise<string | null> {
    const { store } = delivery;
    const records = store.state.coordination?.adoptions?.filter(a => a.pr === job.pr && `GH-${a.issue}` === job.key && a.status === 'adopted') || [];
    if (records.length !== 1 || !job.existingPR) return null;
    const bot = records[0].bot || 'dependabot';
    if (!['dependabot', 'pin-courier'].includes(bot)) return null;
    if (pr.number !== job.pr || !/^[a-f0-9]{40}$/.test(pr.head?.sha || '') || pr.head.sha !== job.head || pr.base?.ref !== store.project.target || pr.base?.repo?.full_name !== store.project.repository)
        throw Error('Automation PR head or target changed');
    if (bot === 'dependabot' && pr.user?.login !== 'dependabot[bot]') throw Error('Dependabot author changed');
    const refusal = await (bot === 'dependabot' ? dependabotRefusal(store, delivery.execute, pr) : pinCourier.refusal(store, delivery.execute, pr));
    if (refusal) {
        const detail = `Automation merge is blocked: ${refusal}`;
        if (bot === 'pin-courier') throw new LinkObservationConflict(detail);
        throw new Error(detail);
    }
    return bot;
}
