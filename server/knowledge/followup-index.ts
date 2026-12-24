import type { BlockerFollowup, ITState } from '../../src/shared';

/** Rebuild on each reconciliation. Appends must be visible within that same pass. */
export function followupIndex(records: BlockerFollowup[]) {
    // Local to this pass. Keep the first saved match, including on legacy rows with a noncanonical id.
    const byId = new Map<string, BlockerFollowup>(), bySource = new Map<string, BlockerFollowup>();
    const index = (item: BlockerFollowup) => {
        const key = item.source.kind + ':' + item.source.id;
        if (!byId.has(item.id)) byId.set(item.id, item);
        if (!bySource.has(key)) bySource.set(key, item);
    };
    records.forEach(index);
    return { byId, bySource, index };
}

/** Job recovery ids are colon-delimited. Preserve the first saved match for each whole part. */
export function recoveryIndex(rows: ITState['recoveries'] | null | undefined) {
    const recoveries = Object.entries(rows ?? {});
    const firstRecovery = new Map<string, typeof recoveries[number]>();
    for (const row of recoveries)
        for (const part of row[0].split(':')) if (!firstRecovery.has(part)) firstRecovery.set(part, row);
    return firstRecovery;
}
