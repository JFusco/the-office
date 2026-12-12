import type { PickupPolicy } from '../../../src/shared';

/** The instruction a technical review park publishes: a card move resumes review only while pickup is on. */
export const reviewParkInstruction = (pickup: PickupPolicy) => pickup.enabled
    ? `After resolving the decision, move this issue card to ${pickup.status} to resume review.`
    : 'After resolving the decision, ask the Office to resume review. Automatic pickup is turned off, so a card move does not resume it.';

/** The stop a superseded technical review park records; with pickup off it promises no card move. */
export const reviewParkSuperseded = (pickup: PickupPolicy) => `Technical review decision superseded before its comment was sent. ${pickup.enabled
    ? `Return the card to ${pickup.status} to request a fresh review.`
    : 'Automatic pickup is turned off, so a card move does not request a fresh review.'}`;
