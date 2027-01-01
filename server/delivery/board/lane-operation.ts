import type { ProjectCard, StatusField } from './project-graphql';
import type { StatusTarget } from './status-write-receipt';

/** A stable identity for one harness lane operation, such as closeout's move to Done bound to its merge commit. */
export interface LaneOperation {
    id: string;
    retainIntent?: boolean;
    /** Bind each discovered card to its exact Status mutation receipt. */
    captureStatusReceipt?: boolean;
    readCardStatus?: (card: ProjectCard, cards: ProjectCard[], field: StatusField, read: () => Promise<string | undefined>) => Promise<string | undefined>;
    pickupFrom?: { item: string; option: string };
    claim?: () => void;
    readBackGuard?: () => void;
    beforeCardWrite?: (item: string, effectId: string) => Promise<void>;
    /** A resumed base update binds its remaining card move to the mutation revision. */
    boundCard?: StatusTarget;
    /** A recovered card is already accounted for and must never be written again in this operation. */
    settledCard?: string;
    /** The complete membership of an already settled board operation. Reading it grants no writes. */
    settledCards?: string[];
}

export const laneEffectKey = (operation: LaneOperation, item: string) => `${operation.id}:lane:${item}`;
