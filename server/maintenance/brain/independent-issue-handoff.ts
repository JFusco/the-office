import type { EffectIntent, MaintenanceRun } from '../../../src/shared';
import { activeEffectId } from '../../delivery/harness/effect';
import { writerSuccessor } from '../../github/identity/writer-successor';
import type { Store } from '../../store/store';

type Handoff = { issue: number; url: string; pull?: string };
const GITHUB_SUBJECT = /^https:\/\/github\.com\/([^/]+\/[^/]+)\/(?:issues|pull)\/([1-9]\d*)(?=[/#?]|$)/;

function verifiedCreate(effect: EffectIntent | undefined, store: Store, owner: string, target: string, url: string) {
    return effect?.status === 'verified' && !!effect.dispatchedAt && effect.operation === 'github-issue-create' &&
        effect.work.projectId === store.project.id && effect.work.id === owner && effect.target === target &&
        (effect.receipt as { url?: string } | null)?.url === url;
}

/** These two Office producers save both their own handoff and the verified creation Effect. */
export function independentBrainIssueHandoff(store: Store, issue: number): Handoff | undefined {
    const repository = store.project.repository;
    if (!repository || !Number.isSafeInteger(issue) || issue <= 0) return;
    const url = `https://github.com/${repository}/issues/${issue}`;
    const lessons = (store.state.knowledge?.lessons || []).filter(lesson => lesson.repositoryInstruction?.issueUrl === url);
    const adoptions = (store.state.coordination?.adoptions || []).filter(adoption => adoption.issue === issue);
    if (lessons.length + adoptions.length !== 1) return;
    const lesson = lessons[0];
    if (lesson?.repositoryInstruction?.status === 'filed') {
        const effect = store.getEffect(writerSuccessor(store, `lesson-issue:${lesson.id}`));
        if (effect?.work.kind === 'retrospective' && effect.authorization === 'joe-approved-lesson-issue' &&
            verifiedCreate(effect, store, lesson.id, repository, url)) return { issue, url };
    }
    const adoption = adoptions[0];
    if (adoption?.status !== 'adopted' || adoption.url !== `https://github.com/${repository}/pull/${adoption.pr}`) return;
    const effect = store.getEffect(activeEffectId(store, `harness:${adoption.id}:issue:${adoption.pr}`));
    const receipt = effect?.receipt as { number?: number; nodeId?: string } | null;
    if (effect?.work.kind === 'delivery' && effect.authorization === 'office-harness' && receipt?.number === issue && receipt.nodeId &&
        verifiedCreate(effect, store, adoption.id, `${repository}#${adoption.bot || 'dependabot'}-${adoption.pr}`, url))
        return { issue, url, pull: adoption.url };
}

/** Only an exhausted historical run can yield its unnamed reservation. Its named work stays protected. */
export function unrelatedStoppedNightly(run: MaintenanceRun, handoff: Handoff | undefined): boolean {
    if (!handoff || !['blocked', 'interrupted'].includes(run.status) || !run.endedAt || !run.readbackRetry?.exhausted ||
        run.reconciliation?.status === 'queued' || run.reconciliation?.status === 'working') return false;
    if (run.blockerFollowup?.issue === handoff.issue ||
        run.blockerFollowup?.verifiedIssue === handoff.issue) return false;
    const targets = new Set<string>();
    for (const url of [handoff.url, handoff.pull]) {
        const match = url?.match(GITHUB_SUBJECT);
        if (match) {
            targets.add(match[0]);
            targets.add(`${match[1]}#${match[2]}`);
            targets.add(`GH-${match[2]}`);
            targets.add(`#${match[2]}`);
        }
    }
    const namesSubject = (target: string) => targets.has(target) || targets.has(target.match(GITHUB_SUBJECT)?.[0] || '');
    if (run.originalIssue && namesSubject(run.originalIssue)) return false;
    return run.steps.every(({ result }) => Array.isArray(result?.candidates) && Array.isArray(result.receipts) &&
        !result.candidates.some(candidate => candidate.issue === handoff.issue) &&
        result.receipts.every(receipt => typeof receipt.target === 'string' && !namesSubject(receipt.target)));
}
