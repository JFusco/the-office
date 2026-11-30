import { assertRepairOwners, readRepairIssue, repairCreateAuthor, repairOwners } from './repair-ownership';
import { recordedLegacyAssignment } from './legacy-repair-assignment';
import { heldBy } from '../../github/quota-hold';
import { isDeepStrictEqual } from 'node:util';
import { holdsFor } from '../../office/project-holds';
import { candidateOwner } from '../candidate-ownership';
import type { Execute } from '../../delivery/board/project-graphql';
import type { Store } from '../../store/store';
import type { MaintenanceRun } from '../../../src/shared';

type Board = () => Promise<{ error?: string; items: { repository: string; number: number; status: string; url?: string }[] } | null | undefined>;

/** Recheck the exact issue and its recorded humans after the board read. Only a missing phase may continue. */
export async function inspectRepairRoute(store: Store, execute: Execute, run: MaintenanceRun, board: Board, lane: string) {
    const routing = run.blockerFollowup?.routing, recorded = routing?.issue;
    const held = (mismatch: string) => ({ mismatch, continuable: false });
    if (!routing || !recorded) return { mismatch: 'No repair issue is recorded', continuable: true };
    const identity = { ...recorded };
    const pickupMismatch = () => {
        const { enabled, status } = store.state.coordination?.pickup ?? { enabled: true, status: 'Ready' };
        if (!enabled) return 'Pickup is disabled';
        if (status !== lane) return `Pickup now uses ${status} instead of ${lane}`;
        if (routing.lane && routing.lane !== lane || routing.card?.lane && routing.card.lane !== lane) return 'The recorded repair pickup lane changed';
    };
    const before = pickupMismatch();
    if (before) return held(before);
    const required = repairOwners(routing)?.slice();
    const view = required ? await board() : undefined;
    try {
        const issue = await readRepairIssue(store, execute, identity, repairCreateAuthor(store, routing)), after = pickupMismatch();
        if (after) return held(after);
        if (run.blockerFollowup?.routing !== routing || !isDeepStrictEqual(routing.issue, identity) || !isDeepStrictEqual(repairOwners(routing), required))
            return held('The recorded issue or repair ownership changed during read-back');
        const competing = candidateOwner(store.state, holdsFor(store.project), recorded.number);
        if (competing) return held(competing);
        if (!required) return { mismatch: 'No verified repair issue ownership is recorded', continuable: !routing.card };
        const legacy = recordedLegacyAssignment(store, run.id, recorded);
        assertRepairOwners(recorded, issue, required, legacy?.payload.keep);
    } catch (error) {
        if (heldBy(error)) throw error;
        return held(error instanceof Error ? error.message : String(error));
    }
    if (!view || view.error) return held('The pickup board could not be read');
    const cards = view.items.filter(item => item.repository === store.project.repository && item.number === recorded.number);
    if (!cards.length) return { mismatch: `GH-${recorded.number} has no pickup card`, continuable: !routing.card };
    if (cards.length !== 1 || cards[0].url !== undefined && cards[0].url !== recorded.url) return held('The pickup card could not be bound to the recorded repair issue');
    const [card] = cards;
    if (card.status !== lane) return { mismatch: `GH-${recorded.number} is in ${card.status || 'an unset lane'} instead of ${lane}`,
        continuable: !routing.card && (!card.status || /^backlog$/i.test(card.status)) };
    return { mismatch: undefined, continuable: false };
}
