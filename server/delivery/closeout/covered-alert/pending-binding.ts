import type { TicketJob } from '../../../../src/shared';
import type { Store } from '../../../store/store';

/** The bound original belongs to alert closeout until its terminal receipt is recorded. */
export function pendingCoveredBinding(store: Store, job: TicketJob): boolean {
    return !!store.state.coordination?.alertIssues?.some(record => {
        const binding = record.covered;
        return binding && !binding.retired && binding.job === job.id && binding.project === store.project.id &&
            binding.repository === store.project.repository && binding.issue === record.issue &&
            binding.alert === record.alert && record.id === 'dependabot-alert-' + record.alert && job.key === 'GH-' + record.issue;
    });
}
