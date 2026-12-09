import type { TicketJob } from '../../../src/shared';

/** A queued job whose stopped card has not yet come back from Block. A leaf: the planner reads it without the card scheduler. */
export const waitingForCard = (job: Pick<TicketJob, 'status' | 'stoppedCard'>) => job.status === 'queued' && !!job.stoppedCard && job.stoppedCard.phase !== 'released';
