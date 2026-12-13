import type { Incident, SubjectFix } from '../../src/contracts/incidents';
import type { BranchQuality } from './branch-quality';
import { OFFICE_REPOSITORY } from '../incidents/office-repository';
import { bindEvent, currentCase, digest, startEvent } from './repair-case';
import { reviewedRepair, type Approval, type Candidate } from './reviewed-repair';

const publications = ['issue', 'push', 'draft', 'ready', 'merge'] as const;
type Publication = typeof publications[number];
export const hasPublicationRoutes = (routes: ReadonlySet<Publication>) => publications.every(operation => routes.has(operation));
type Search = {
    claim: string; repository: string; complete: boolean; competingOwner: string | null;
    main: string; issue: { number: number; labels: string[] } | null;
    branch: { name: string; head: string } | null;
    pull: { number: number; branch: string; base: string; head: string; state: 'draft' | 'ready' | 'merged' } | null;
};
type Check = { head: string; base: string; tree: string; pr: number; green: boolean; mergeable: boolean; checklistPending?: boolean };
type Merge = { pr: number; base: string; head: string; tree: string; commit: string; onMain: boolean };
/** Trusted readings only. Never derive these from a worker's response or an issue body. */
export interface RepairAdmission {
    incident: Incident; revision: number; claim: string; owns: boolean; fresh: boolean; held: boolean;
    now: Date; paused: boolean; unsettled: boolean; source: string; search: Search;
    publication: ReadonlySet<Publication>; issueLabels: string[]; availableLabels: ReadonlySet<string>;
    /** A configured branch gate must independently prove both push Quality and the original, unedited draft. */
    branchGate?: { proof?: BranchQuality; original?: boolean; refused?: string };
    repairPairPending?: boolean;
    candidate?: Candidate; review?: Approval; checks?: Check; merge?: Merge; bindings?: SubjectFix[];
    /** Verified operations retained for this claim. A missing remote object never authorizes a replacement. */
    verified: ReadonlyMap<Publication, string>;
}
const sha = /^[0-9a-f]{40}$/;
const wait = (reason: string) => ({ step: 'wait' as const, reason });
const manual = (reason: string) => ({ step: 'operator' as const, reason });
const positive = (n: number) => Number.isSafeInteger(n) && n > 0;
export const repairPairWait = 'Waiting for a qualified repair model and an independent reviewer.';

/** A new case may still be diagnosed when the source or App cannot support delivery. */
export function diagnosisOnly(a: RepairAdmission, step: ReturnType<typeof authorizeRepair>) {
    return !a.repairPairPending && step.step === 'wait' &&
        (step.reason === 'main changed' || step.reason === 'App route unavailable' && !a.search.issue);
}

/** One next step, never a grant to dispatch. Check again under the claim immediately before each Effect.
 * The original Effect, including its immutable payload, owns reconciliation after any lost response. */
export function authorizeRepair(a: RepairAdmission) {
    const { incident: i, search: s, claim, source, merge, bindings } = a;
    const { issue, branch, pull } = s;
    if (a.unsettled || i.subjects.some(row => row.status === 'open' && row.unsettledEffect))
        return { step: 'read-back' } as const;
    if (i.state === 'recurred' || i.state === 'needs-joe') return manual('operator decision');
    if (a.paused || a.held || !a.fresh || !a.owns || !positive(a.revision) || a.revision !== i.revision ||
        !s.complete || s.repository !== OFFICE_REPOSITORY || s.claim !== claim || s.competingOwner !== null ||
        !sha.test(source)) return wait('recheck ownership, holds and current revision');
    if (merge && i.fixes?.at(-1)?.commit === merge.commit && i.state !== 'fixing')
        return { step: 'observe', merge: merge.commit } as const;
    if (!currentCase(i, claim, issue?.number ?? null, a.now)) return wait('changed or expired repair');
    if (!merge && s.main !== source) return wait('main changed');
    if (a.repairPairPending) return wait(repairPairWait);
    const intent = (operation: Publication, input: object) => digest([claim, operation, input]);
    const confirmed = (operation: Publication, input: object) => a.verified.get(operation) === intent(operation, input);
    const qualified = hasPublicationRoutes(a.publication);
    const publish = (operation: Publication, input: object) => a.verified.has(operation) ? wait('reconcile prior publication') :
        qualified
        ? { step: operation, intent: intent(operation, input), input } as const : wait('App route unavailable');
    const labels = [...new Set(a.issueLabels)].sort();
    if (!labels.includes('bug') || !labels.some(l => l.startsWith('area:')) || labels.some(l => !a.availableLabels.has(l)))
        return manual('check repository labels');
    if (!issue) return branch || pull || merge || a.candidate ? wait('incomplete issue history') : publish('issue', { claim, labels });
    if (!positive(issue.number) || labels.some(l => !issue.labels.includes(l)) ||
        a.verified.has('issue') && !confirmed('issue', { claim, labels })) return wait('unconfirmed issue');
    if (!qualified) return wait('App route unavailable');
    if (!i.repair) return branch || pull || merge || a.candidate || a.verified.size > Number(a.verified.has('issue')) ? wait('follow existing work') :
        { step: 'start', event: startEvent(i, issue.number) } as const;
    const name = 'codex/' + issue.number + '-repair-' + claim.slice(0, 12);
    if (!a.candidate) return branch || pull || merge || a.verified.size > Number(a.verified.has('issue')) ? wait('recover existing candidate') :
        { step: 'reproduce', claim, source, branch: name } as const;
    if (!a.review) return wait('independent review required');
    const reviewed = reviewedRepair(a.candidate, a.review, claim, source, name);
    if (!reviewed) return manual('evidence, scope or approval incomplete');
    const { head, tree } = reviewed;
    if (branch && (branch.name !== name || branch.head !== head) ||
        pull && (!positive(pull.number) || pull.head !== head || pull.base !== 'main' || pull.branch !== name))
        return wait('competing work or changed head');
    if (merge || pull?.state === 'merged') {
        if (!merge || !confirmed('merge', { pr: merge.pr, ...reviewed }) ||
            !sha.test(merge.commit) || [source, head].includes(merge.commit) || pull?.state !== 'merged' ||
            merge.pr !== pull.number || merge.head !== head || merge.tree !== tree || merge.base !== source || !merge.onMain)
            return wait('confirm original merge');
        if (i.fixes?.some(fix => fix.commit === merge.commit)) return wait('reconcile recorded fix binding');
        const event = bindings && bindEvent(i, merge.commit, bindings);
        return event ? { step: 'bind', event } as const : manual('assess each recovery route');
    }
    if (a.verified.has('merge')) return wait('confirm original merge');
    if (!branch) return pull || a.verified.has('draft') || a.verified.has('ready') ? wait('recover branch') : publish('push', { branch: name, head });
    if (!confirmed('push', { branch: name, head })) return wait('unverified branch');
    if (a.branchGate) {
        const { proof, original, refused } = a.branchGate;
        if (refused) return wait(refused);
        if (!proof || proof.branch !== name || proof.source !== source || proof.head !== head || proof.tree !== tree ||
            !positive(proof.run) || !positive(proof.attempt)) return wait('Waiting for full repair branch Quality at the reviewed head.');
        if (pull && !original) return wait('Verify the original unedited App draft and branch Quality receipt.');
    }
    if (!pull) return a.verified.has('ready') ? wait('recover pull request') : publish('draft', { issue: issue.number, branch: name, head });
    if (!confirmed('draft', { issue: issue.number, branch: name, head })) return wait('unverified draft');
    if (pull.state === 'draft') return publish('ready', { pr: pull.number, head });
    const checks = a.checks;
    if (checks?.checklistPending) return wait('Record passing hosted PR Quality in the pull request checklist.');
    if (pull.state !== 'ready' || !confirmed('ready', { pr: pull.number, head }) || !checks?.green || !checks.mergeable || checks.pr !== pull.number ||
        checks.head !== head || checks.base !== source || checks.tree !== tree) return wait('current green merge result required');
    return publish('merge', { pr: pull.number, ...reviewed });
}
