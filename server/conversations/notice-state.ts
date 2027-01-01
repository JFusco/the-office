import type { Store } from '../store/store';

export function noticeState(store: Store) {
    return store.state.coordination!.notices ??= {
        policy: { enabled: false, recipients: 'both', workspace: 'Verndale', mappings: '', enabledAt: '' },
        entries: [],
    };
}
