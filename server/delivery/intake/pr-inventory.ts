import type { GitHubDelivery } from '../pipeline/github-delivery';
import { beginRecoveryReadList, recordRecoveryReadVerdict, withRecoveryReadList, type RecoveryReadBinding } from '../../github/recovery-read-scope';
import type { RecoveryReadPurpose } from '../../github/recovery-read-report';

/** Complete live open-PR inventory; a stale cache is never proof that no PR exists. */
export async function openPullInventory(delivery: Pick<GitHubDelivery, 'store' | 'execute'>,
    visit?: RecoveryReadBinding, purpose?: RecoveryReadPurpose): Promise<any[]> {
    const { store, execute } = delivery;
    const endpoint = 'repos/' + store.project.repository + '/pulls?state=open&per_page=100';
    const list = visit && purpose ? beginRecoveryReadList(visit, purpose, endpoint) : undefined;
    const args = ['api', endpoint, '--paginate', '--slurp'];
    const options = { cwd: store.project.repo, timeout: 60000, readOnly: true };
    let received = false;
    try {
        const stdout = await (list ? withRecoveryReadList(list, () => execute('gh', args, options)) : execute('gh', args, options));
        received = true;
        const pages = JSON.parse(stdout);
        if (!Array.isArray(pages) || !pages.length || pages.some(page =>
            !Array.isArray(page) || page.some(pull => !Number.isInteger(pull?.number) || pull.number <= 0)))
            throw new Error('Open pull request inventory is incomplete');
        const rows = pages.flat();
        if (list) recordRecoveryReadVerdict(list, 'accepted');
        return rows;
    } catch (error) {
        if (list) recordRecoveryReadVerdict(list, received ? 'rejected' : 'failed');
        throw error;
    }
}
