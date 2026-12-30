import type { HumanAction, OfficeSnapshot } from '../shared';
import type { WriterRecoveryView } from '../contracts/writer-restart';
import { snapshotProjectId } from '../office/snapshot-project';
import { actionOwner } from '../work/card-move-owner';
import { parkPickup } from '../work/park-pickup';
import { recordedAction } from '../work/readable-blocker';
import { deliveryAction } from '../work/recorded-action';

type ActionItem = Pick<HumanAction, 'id' | 'status' | 'delivery' | 'nextAction' | 'detail'>;
type ActionSnapshot = Pick<OfficeSnapshot, 'coordination' | 'teamQueue' | 'project'>;

/** A labelled next step the Office wrote on its own line of a delivery item's detail; a park names its pickup lane. */
const SAVED = /^(?:Next needed:|Move the card back to .+ to resume [a-z-]+\.$)/;

export const outboxStop = (item: Pick<HumanAction, 'id'>) => item.id.startsWith('ticket-job:') || item.id.startsWith('assignment:');

/** Current writer actions carry the writer's owner independently of the Outbox sender; a card move is Joe's. */
export function outboxAction(snapshot: ActionSnapshot, item: ActionItem) {
    if (item.delivery) return { recorded: recordedAction(item.delivery.next || item.nextAction), owner: item.delivery.owner };
    const writer = item.status === 'resolved' ? undefined : snapshot.teamQueue?.find(row =>
        row.project === snapshotProjectId(snapshot) && item.id === `ticket-job:${row.job.id}`)?.writerRecovery;
    const recorded = recordedAction(savedAction(snapshot, item, writer));
    return { recorded, owner: writer && recorded === recordedAction(writer.next) ? writer.owner : actionOwner(recorded) };
}

function savedAction(snapshot: ActionSnapshot, item: ActionItem, writer?: WriterRecoveryView): string {
    if (item.nextAction) return item.nextAction;
    if (item.status !== 'resolved' && item.id.startsWith('ticket-job:')) {
        const id = item.id.slice('ticket-job:'.length);
        const job = snapshot.coordination?.jobs?.find(candidate => candidate.id === id);
        const recorded = job ? deliveryAction(job, writer, parkPickup(snapshot)) : '';
        if (recorded) return recorded;
    }
    return (item.detail || '').split('\n').slice(1).map(line => line.trim()).filter(line => SAVED.test(line)).at(-1) || '';
}
