import { GitHubIssuePublisher } from '../github/issue-publication';
import { executeGitHubWrite, reconcileGitHubWrite } from '../github/identity/write-boundary';
import { activeEffectId } from '../delivery/harness/effect';
import { readRepo } from '../delivery/intake/dependabot/qualify';
import type { command } from '../workers/process';
import type { Store } from '../store/store';
import type { MaintenanceRun } from '../../src/shared';
import type { FeatureManifestItem, FeatureOperation } from '../../src/contracts/features';
import type { EffectVerificationReason } from '../../src/contracts/work';
import type { PublicationReceipt } from '../features/publication';
import { maintenanceIntakeOwner } from './intake-owner';
import { weeklyAppCreate } from './vendor-issue-creator';
import { invalidVendorIssueOperatorIntent } from './vendor-issue-operator';
import { vendorIssueDraft, vendorIssueEvidence, type VendorFinding } from './vendor-finding';

interface Issue { number: number; node_id: string; html_url: string; state: string; title: string; body: string | null; pull_request?: unknown }

export async function resolveVendorIssue(store: Store, run: MaintenanceRun, finding: VendorFinding, execute: typeof command) {
    const { marker, ...content } = vendorIssueDraft(finding);
    const publisher = new GitHubIssuePublisher(store, { id: run.id, marker: () => marker }, execute);
    const effectId = activeEffectId(store, 'cms-issue:' + marker);
    const prior = store.getEffect<PublicationReceipt>(effectId);
    if (prior && ['dispatching', 'uncertain'].includes(prior.status)) {
        let reason: EffectVerificationReason | undefined = invalidVendorIssueOperatorIntent(store.project, prior) ? 'invalid-intent' : undefined;
        if (reason || !await reconcileGitHubWrite(store, effectId, async intent => {
            const result = await publisher.readBack(intent);
            reason = result.reason;
            return result;
        })) throw new Error('CMS issue creation still needs read-back under its original writer' + (reason ? ` (${reason})` : ''));
    }
    const saved = store.getEffect<PublicationReceipt>(effectId);
    const known = saved?.status === 'verified' ? Number((saved.receipt as PublicationReceipt | null)?.key.slice(3)) : 0;
    const evidence = (issue: Issue) => vendorIssueEvidence(issue.body || '', finding, marker);
    const matches = (issues: Issue[]) => issues.filter(issue => issue.number === known || issue.number === finding.issue || evidence(issue).candidate);
    const found = matches(await publisher.allIssues());
    const url = (number: number) => `https://github.com/${store.project.repository}/issues/${number}`;
    const exact = (issue: Issue) => !issue.pull_request && issue.html_url === url(issue.number) && !!issue.node_id && evidence(issue).exact;
    if (found.length || finding.issue || known) {
        const [issue] = found;
        if (found.length !== 1 || !exact(issue) || known && known !== issue.number || finding.issue && finding.issue !== issue.number)
            return { detail: `Ambiguous CMS issue match for ${finding.title}. Review the existing issue before pickup.` };
        if (issue.state !== 'open') return { detail: `${issue.html_url} already closed` };
        return { issue };
    }
    const operation: FeatureOperation = { id: effectId, kind: 'create', payload: content, expected: {} };
    const item: FeatureManifestItem = { id: marker, key: '', title: content.title, action: 'create', predecessor: '', criteria: finding.checks, operations: [operation] };
    const receipt = await executeGitHubWrite(store, {
        id: effectId, work: { projectId: store.project.id, kind: 'maintenance', id: run.id }, attemptId: run.id,
        operation: 'github-issue-create', target: store.project.repository, authorization: 'office-harness',
        payload: { operation, key: '', marker, additiveOwners: true }, expectedState: { marker },
        preflight: async () => {
            await publisher.preflight(item, operation, '');
            if (matches(await publisher.allIssues()).length) throw new Error('CMS finding appeared before issue creation');
            if (run.status !== 'working' || store.state.paused) throw new Error('CMS handoff is no longer active');
        },
        claim: () => {
            // A legacy writer may already have filed this finding without recording its issue number.
            const owner = maintenanceIntakeOwner(store, 'GH-0', run.id);
            if (owner) return 'Maintenance run ' + owner + ' still has an unidentified issue';
            run.issueHandoff!.pending = 0;
            store.save();
            return undefined;
        },
        dispatch: async () => {
            const appCreate = weeklyAppCreate(store.project, store.getEffect(effectId));
            const receipt = await publisher.dispatch(item, operation, '', marker);
            return appCreate ? { ...receipt, cmsCreateOrigin: 'post' } : receipt;
        },
        verify: async () => {
            const { verified, reason } = await publisher.readBack(store.getEffect(effectId)!, 'immediate');
            return { verified, reason };
        },
    });
    const issue: Issue = await readRepo(store, execute, 'issues/' + receipt.key.slice(3));
    if (!exact(issue) || issue.state !== 'open' || issue.html_url !== receipt.url) throw new Error('Created CMS issue changed before handoff');
    return { issue };
}
