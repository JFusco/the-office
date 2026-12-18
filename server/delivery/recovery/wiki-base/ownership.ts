import type { TicketJob, WorkEligibility } from '../../../../src/shared';
import type { Store } from '../../../store/store';
import type { SessionBridge } from '../../../workers/session-bridge';
import { assessDeliveryAuthority } from '../../harness/delivery-authority';

type Inventory = Pick<SessionBridge,'forProject'> | undefined;
const reason = 'The issue and PR both require fresh, clear ownership';

export class WikiOwnershipWait extends Error {
    constructor() { super(reason); }
}

/** Use the Office's shared inventory. The scheduler must not start its own session scan. */
export function wikiOwnersClear(store: Store, job: TicketJob, bridge: Inventory, ownId?: string) {
    return [job.key,'GH-' + job.pr].every(key => {
        const view = bridge?.forProject(store,key,ownId);
        return view?.fresh && view.complete && view.project === store.project.id &&
            view.key === key && view.ownership.status === 'clear';
    });
}

export function wikiWriterWait(store: Store, job: TicketJob, bridge: Inventory): WorkEligibility | null {
    if (job.status !== 'queued' || job.stage !== 'update-base' || !job.baseRefreshResume?.wikiBase ||
        wikiOwnersClear(store,job,bridge,job.id)) return null;
    return {state:'waiting',reason,owner:'Office',nextCheckAt:null};
}

/** A race after claim but before dispatch must preserve the returned card and the original decision. */
export function retainWikiWait(store: Store, job: TicketJob, error: unknown) {
    if (!(error instanceof WikiOwnershipWait) || job.stage !== 'update-base' || !job.baseRefreshResume?.wikiBase ||
        job.stoppedCard?.phase !== 'released' || !assessDeliveryAuthority(store,job).authorized) return false;
    job.status = 'queued';
    job.detail = reason;
    return true;
}
