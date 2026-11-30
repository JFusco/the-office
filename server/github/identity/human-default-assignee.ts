import type { Store } from '../../store/store';

/** Jobs admitted before configurable pickup belonged to this human. */
export const HISTORICAL_ASSIGNEE = 'JFusco';

export function humanDefaultAssignee(store: Store): string {
    return store.state.coordination?.humanDefaultAssignee ?? HISTORICAL_ASSIGNEE;
}
