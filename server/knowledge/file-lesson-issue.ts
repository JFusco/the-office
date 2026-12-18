import { proposalIssue } from '../initiative/proposal-issue';
import { assignUnownedIssue } from '../github/assign-unowned-issue';
import { discoveredAuthor, savedAuthor } from '../github/identity/office-authors';
import { HISTORICAL_ASSIGNEE } from '../github/identity/human-default-assignee';
import { executeGitHubWrite, reconcileGitHubWrite } from '../github/identity/write-boundary';
import { writerSuccessor } from '../github/identity/writer-successor';
import type { command } from '../workers/process';
import type { Lesson } from '../../src/shared';
import type { Store } from '../store/store';
import { lessonText } from './lesson-selection';
import { tryReadyLessonIssue, type Wait } from './lesson-issue-ready';
import { checkInstructionInventory, instructionConflict, lessonIssueTitle, matchesSavedLessonTitle, validateInstructionInventory, type LessonIssuePayload } from './instruction-coverage';
import { instructionKey } from './recommendation-match';
import { attemptedFiling } from './attempted-filing';
import { approvedGap, invalidateGap } from './filing-eligibility';
import { coverageHead } from './coverage-source';
import { digest } from './digest';

export const lessonIssueMarker = (lesson: Pick<Lesson, 'id'>) => `Office lesson ${lesson.id}`;

export function lessonIssueBody(store: Store, lesson: Lesson): string {
    if (lesson.employeeProposal) return proposalIssue(lesson,lessonIssueMarker(lesson));
    const evidence = lesson.evidence.filter(item => /^https:\/\//.test(item.url)).map(item => `- [${item.detail}](${item.url})`).join('\n') || '- Recorded in the Office Lessons panel';
    return `## Summary\nPromote this ${lesson.kind} into the appropriate repository documentation, regression test, or harness check after inspecting existing guidance.\n\n> ${lessonText(lesson)}\n\n## Why\n${lesson.detail || 'Harper found it in an Office delivery retrospective.'}\n\n## Evidence\n${evidence}\n\n## Acceptance\n- Choose and justify documentation, test, or harness enforcement based on the evidence.\n- Consolidate duplicate guidance; use AGENTS.md only for durable repository conventions and navigation.\n- Report instruction-file line counts; 200 lines is a review guideline.\n- Verify behavior with the applicable focused checks.\n\n${lessonIssueMarker(lesson)} · proposed by Harper (Office knowledge engineer) for ${store.project.name}; filed after Joe's approval.`;
}

/**
 * Files Joe's approved AGENTS.md suggestion as one GitHub issue: a durable effect with read-back,
 * then moves its card to the pickup lane. An uncertain create is reconciled by searching for the marker; it is never resent.
 */
export async function fileLessonIssue(store: Store, execute: typeof command, lessonId: string, approvedRevision: number | undefined, wait?: Wait, approval?: { repository?: string; coverageId?: string; readBackOnly?: boolean }): Promise<string> {
    const found = store.state.knowledge?.lessons.find(item => item.id === lessonId);
    if (!found) throw new Error('Lesson not found in this project');
    const lesson: Lesson = found;
    if (lesson.repositoryInstruction?.status === 'filed' && lesson.repositoryInstruction.issueUrl) return lesson.repositoryInstruction.issueUrl;
    if (lesson.repositoryInstruction?.status !== 'proposed') throw new Error('Only a proposed AGENTS.md suggestion can be filed');
    const id = writerSuccessor(store, `lesson-issue:${lesson.id}`);
    const prior = store.getEffect<LessonIssuePayload>(id);
    const recovering = !!prior?.dispatchedAt || prior?.status === 'verified';
    if (approval?.readBackOnly && (!recovering || !attemptedFiling(store, lesson.id) ||
        approval.repository !== store.project.repository || lesson.revision !== approvedRevision))
        throw Error('The earlier filing is no longer available for read-back');
    const repository = recovering ? prior!.target : store.project.repository;
    if (store.project.provider !== 'github' || !repository) throw new Error('AGENTS.md issues are filed for GitHub projects only');
    if (!recovering && lesson.employeeProposal && lesson.employeeProposal.repository !== repository)
        throw Error('This proposal belongs to another repository.');
    if (!recovering && approval && approval.repository !== repository)
        throw new Error('The approved repository is missing or changed. Review the current suggestion before filing.');
    if (!recovering && prior && prior.target !== repository)
        throw new Error('The earlier lesson issue belongs to a different repository');
    const marker = lessonIssueMarker(lesson), title = lessonIssueTitle(lesson.statement);
    const bodyFor = (source: Lesson) => lessonIssueBody(store, source) + '\nOffice instruction ' + instructionKey(repository, source);
    const body = bodyFor(lesson), revision = lesson.revision, bodyDigest = digest(body);
    const payload: LessonIssuePayload = prior?.payload ?? { title, marker, assignAfterCreate: true, bodyDigest, revision,
        instructionKey: instructionKey(repository, lesson),
        wording: { statement: lesson.statement, scope: lesson.scope, stages: [...lesson.stages], paths: [...lesson.paths] } };
    const legacy = !!prior && !prior.payload.assignAfterCreate;
    // An earlier send still needs read-back even when the old request did not record a revision.
    const approved = Number.isSafeInteger(approvedRevision) && approvedRevision === revision && revision > 0;
    if (!approved && !recovering)
        throw new Error('The approved lesson revision is missing or changed. Review the current suggestion before filing.');
    const guard = () => {
        const current = store.state.knowledge?.lessons.find(item => item.id === lessonId);
        if (!current || current.repositoryInstruction?.status !== 'proposed' || current.revision !== revision ||
            current.status !== 'active' || current.employeeProposal && current.employeeProposal.repository !== repository || store.project.provider !== 'github' || store.project.repository !== repository || bodyFor(current) !== body)
            throw new Error('The suggestion changed before filing');
    };
    const coverageId = approval ? approval.coverageId : lesson.repositoryInstruction.coverage?.id;
    const invalidate = () => invalidateGap(store, lesson.id, revision, coverageId);
    async function checkTarget() {
        if (fresh().head !== await coverageHead(store, execute)) {
            invalidate();
            throw Error('Repository changed. Check lesson coverage again.');
        }
        fresh();
    }
    function fresh() {
        guard();
        if (prior && (prior.payload.bodyDigest !== bodyDigest || prior.payload.revision !== revision ||
            prior.payload.title !== title || prior.payload.marker !== marker))
            throw Error('The earlier prepared suggestion needs review before filing');
        const conflict = instructionConflict(store, lesson);
        if (conflict) throw Error(conflict);
        return approvedGap(store, store.state.knowledge!.lessons.find(item => item.id === lessonId)!, coverageId);
    }
    const prefix = `https://github.com/${repository}/issues/`;
    const numberOf = (url: string) => url?.startsWith(prefix) && /^[1-9]\d*$/.test(url.slice(prefix.length)) ? Number(url.slice(prefix.length)) : 0;
    const historicalOwner = (issue: any) => issue.assignees?.some((person: any) => person.login === HISTORICAL_ASSIGNEE);
    const marked = (issue: any) => String(issue.body || '').split(/\r?\n/).some(line => line === payload.marker || line.startsWith(payload.marker + ' · proposed by Harper'));
    function verifyIdentity(issue: any) {
        const saved = store.getEffect<LessonIssuePayload>(id);
        if (!numberOf(issue.html_url) || numberOf(issue.html_url) !== issue.number || issue.pull_request || !marked(issue)) return false;
        const ids = String(issue.body).split(/\r?\n/).filter(line => line.startsWith('Office instruction '));
        const savedKey = saved?.payload.instructionKey;
        const key = savedKey ?? instructionKey(repository, lesson);
        if ((savedKey || ids.length) && (ids.length !== 1 || ids[0] !== 'Office instruction ' + key))
            throw Error('The marked issue describes a different recommendation');
        const standing = saved?.dispatchedAt ? (issue.user?.login === savedAuthor(saved) ? 'office' : 'foreign')
            : discoveredAuthor(store, 'github-issue-create', issue.user?.login, issue.created_at);
        if (standing !== 'office' || issue.state !== 'open') throw new Error('The marked lesson issue needs its original Office author and open state');
        if (!saved?.dispatchedAt && !historicalOwner(issue)) throw new Error(`Existing lesson issue is not assigned to ${HISTORICAL_ASSIGNEE}; reconcile it`);
        return true;
    }
    async function verify({ url }: { url: string }): Promise<boolean> {
        if (!numberOf(url)) return false;
        if (legacy) {
            const issue = JSON.parse(await execute('gh', ['issue', 'view', url, '--json', 'url,body,assignees'], { cwd: store.project.repo, timeout: 60000, readOnly: true }));
            return issue.url === url && marked(issue) && historicalOwner(issue);
        }
        const issue = JSON.parse(await execute('gh', ['api', `repos/${repository}/issues/${numberOf(url)}`], { cwd: store.project.repo, timeout: 60000, readOnly: true }));
        return issue.html_url === url && verifyIdentity(issue);
    }
    async function find() {
        const pages = JSON.parse(await execute('gh', ['api', `repos/${repository}/issues?state=all&per_page=100`, '--paginate', '--slurp'], { cwd: store.project.repo, timeout: 60000, readOnly: true }));
        if (!Array.isArray(pages) || !pages.length || pages.some(page => !Array.isArray(page))) throw new Error('Incomplete lesson issue inventory');
        const issues = pages.flat();
        validateInstructionInventory(repository, issues);
        const matches = issues.filter(issue => !issue.pull_request && marked(issue));
        if (matches.length > 1) throw new Error('Several issues carry this lesson marker; reconcile them');
        const issue = matches[0];
        if (!issue) {
            if (!prior?.dispatchedAt) {
                try { checkInstructionInventory(repository, lesson, issues); }
                catch (error) { invalidate(); throw error; }
            }
            return null;
        }
        const saved = store.getEffect(id)?.receipt as { url?: string } | null;
        if (saved?.url && saved.url !== issue.html_url || !verifyIdentity(issue) || legacy && !historicalOwner(issue))
            throw new Error('The original lesson issue could not be verified');
        return { url: issue.html_url as string };
    }
    let receipt: { url: string };
    if (prior?.status === 'verified') {
        const saved = prior.receipt as { url: string } | null;
        if (!saved || !await verify(saved)) throw new Error(legacy ? `Saved lesson issue must remain assigned to ${HISTORICAL_ASSIGNEE}` : 'The saved lesson issue no longer matches');
        receipt = saved;
    } else if (prior?.dispatchedAt) {
        if (!await reconcileGitHubWrite(store, id, async () => {
            const found = await find();
            return { verified: !!found, receipt: found, requireUnchangedIntent: true };
        }))
            throw new Error('The earlier lesson issue request is not yet confirmed');
        receipt = store.getEffect(id)!.receipt as { url: string };
    } else {
        await checkTarget();
        let refusal: string | undefined;
        receipt = await find() ?? await executeGitHubWrite(store, {
            id, work: { projectId: store.project.id, kind: 'retrospective', id: lesson.id }, attemptId: lesson.id,
            operation: 'github-issue-create', target: repository, authorization: 'joe-approved-lesson-issue',
            payload, expectedState: { status: 'proposed' },
            admit: fresh,
            preflight: async () => {
                // A refusal at claim records proof of no send and permits a newly reviewed successor.
                try { await checkTarget(); }
                catch (error) { refusal = String(error); }
            },
            claim: () => { if (refusal) return refusal; try { fresh(); } catch (error) { return String(error); } },
            dispatch: async payload => {
                const out = await execute('gh', ['issue', 'create', '--repo', repository, '--title', payload.title, ...(legacy ? ['--assignee', HISTORICAL_ASSIGNEE] : []), '--body-file', '-'], { cwd: store.project.repo, timeout: 60000, input: body });
                return { url: out.trim().split('\n').reverse().find(line => numberOf(line.trim()))?.trim() || '' };
            },
            verify,
        });
    }
    const recordGuard = recovering ? () => {
        const current = store.state.knowledge?.lessons.find(item => item.id === lessonId);
        if (current?.repositoryInstruction?.status !== 'proposed' || store.project.provider !== 'github' ||
            store.project.repository !== repository || (payload.bodyDigest
                ? digest(bodyFor(current)) !== payload.bodyDigest
                : !matchesSavedLessonTitle(payload.title, current.statement)))
            throw Error('The earlier lesson issue covers a different recommendation or decision');
    } : guard;
    recordGuard();
    if (!legacy) await assignUnownedIssue(store, execute, numberOf(receipt.url), recordGuard);
    recordGuard();
    store.transition('lesson-issue-filed', `AGENTS.md suggestion filed: ${receipt.url}`, () => {
        const current = store.state.knowledge?.lessons.find(item => item.id === lessonId);
        if (current) current.repositoryInstruction = { status: 'filed', issueUrl: receipt.url, filedAt: store.clock.now().toISOString(), lanePending: true,
            ...(current.repositoryInstruction?.related ? { related: current.repositoryInstruction.related } : {}) };
    }, 'knowledge');
    // The issue is filed either way; a card that is not in the pickup lane yet is retried by the daily lesson-issue check.
    await tryReadyLessonIssue(store, execute, lessonId, wait);
    return receipt.url;
}
