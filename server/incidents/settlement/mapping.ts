import type { IncidentSubjectRecord } from '../../../src/contracts/incidents';
import type { SettlementActor, SettlementMapping } from '../../../src/contracts/stale-state';
import type { Store } from '../../store/store';

/** What one mapping reads and writes for one subject: its project's store, every project's store, the time and the process check. */
export interface MappingContext {
    subject: IncidentSubjectRecord;
    store: Store;
    /** The complete inventory of configured project stores. */
    stores: ReadonlyMap<string, Store>;
    now: Date;
    alive: (pid: number) => boolean;
}

/**
 * One of the three local settlements, for the subject kinds it covers.
 *
 * - `find`: the exact records the Office would settle now, or why there are none. It also reads
 *   the source's current guards (unsettled writes, claims, holds, questions).
 * - `applied`: whether those records already carry this settlement's receipt.
 * - `apply`: the settlement through the source's own entry point. Called inside its project's
 *   transaction, after `find` was checked again there.
 * - `settled`: the read-back, as the scheduler, collectors and outbox will read the source.
 */
export interface Mapping<R> {
    mapping: SettlementMapping;
    kinds: readonly string[];
    find(context: MappingContext): { records: R } | { unsupported: string };
    applied(context: MappingContext, records: R, actor: SettlementActor): boolean;
    apply(context: MappingContext, records: R, actor: SettlementActor, reason: string): void;
    settled(context: MappingContext, records: R, actor: SettlementActor): boolean;
}
