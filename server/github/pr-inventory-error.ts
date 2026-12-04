/** The open-PR inventory failed its completeness or identity checks. Keep the historical Error text. */
export class PRInventoryError extends Error {
    constructor(reason: string) { super(`GitHub PR inventory ${reason}`); }
}

export const legacyPRInventoryCountError = 'Error: GitHub PR inventory open PRs count changed or is missing';

export function failPRInventory(reason: string): never { throw new PRInventoryError(reason); }
