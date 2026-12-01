import type { MaintenanceResult, MaintenanceRun } from '../../src/shared';
import type { Store } from '../store/store';
import type { command } from '../workers/process';
import { ensurePickupCard } from '../delivery/intake/dependabot/alert-issue';
import { defaultPickupStatus } from '../delivery/intake/default-pickup';
import { holdsFor } from '../office/project-holds';
import { candidateOwner } from './candidate-ownership';
import { maintenanceIntakeOwner } from './intake-owner';
import { resolveVendorIssue } from './vendor-issue';
import { vendorFinding, type VendorFinding } from './vendor-finding';
import { closingPull } from './accessibility-sources';

async function handoffFinding(store: Store, run: MaintenanceRun, finding: VendorFinding, execute: typeof command): Promise<string> {
    const owner = (number: number) => candidateOwner(store.state, holdsFor(store.project), number)
        || maintenanceIntakeOwner(store, 'GH-' + number, run.id);
    const existing = owner(finding.issue);
    if (existing) return existing;
    const result = await resolveVendorIssue(store, run, finding, execute);
    if (!result.issue) return result.detail;
    const { issue } = result;
    run.issueHandoff!.pending = issue.number;
    store.save();

    const knownOwner = owner(issue.number);
    if (knownOwner) return issue.html_url + ' left with ' + knownOwner;
    const pickup = () => store.state.coordination?.pickup;
    if (pickup()?.enabled === false) return issue.html_url + ' (pickup disabled)';
    if (!store.project.githubProject) throw new Error('CMS pickup board is missing');
    const lane = () => pickup()?.status ?? defaultPickupStatus(store.project);
    const selectedLane = lane();
    const guard = () => {
        if (store.state.paused || run.status !== 'working' || owner(issue.number) || pickup()?.enabled === false || lane() !== selectedLane)
            throw new Error('CMS issue pickup or ownership changed');
    };
    const pr = await closingPull(store, execute, issue.number, issue.html_url);
    if (pr) return issue.html_url + ' left with PR #' + pr;
    await ensurePickupCard(store, execute, run, { number: issue.number, nodeId: issue.node_id, url: issue.html_url, open: true }, selectedLane, guard, true);
    return issue.html_url + ' verified on the delivery board';
}

export async function handoffVendorFindings(store: Store, run: MaintenanceRun, review: MaintenanceResult, execute: typeof command) {
    if (store.project.id !== 'cms-field-vocabulary') throw new Error('Weekly vendor handoff requires the CMS project');
    const state = store.state.maintenance!, progress = run.issueHandoff!;
    const findings = vendorFinding.array().parse('findings' in review ? review.findings : undefined);
    if (review.receipts.length || !['passed', 'blocked'].includes(review.outcome) || review.outcome === 'blocked' && !findings.length)
        throw new Error('Weekly issue handoff requires a saved read-only vendor review');
    for (; progress.next < findings.length;) {
        const finding = findings[progress.next];
        const detail = await handoffFinding(store, run, finding, execute);
        state.ledger = [state.ledger.trimEnd(), `${finding.title} — ${detail}`].filter(Boolean).join('\n');
        ++progress.next;
        delete progress.pending;
        store.save();
    }
}
