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

export const lessonIssueMarker = (lesson: Pick<Lesson, 'id'>) => `Office lesson ${lesson.id}`;

export function lessonIssueBody(store: Store, lesson: Lesson): string {
    const evidence = lesson.evidence.filter(item => /^https:\/\//.test(item.url)).map(item => `- [${item.detail}](${item.url})`).join('\n') || '- Recorded in the Office Lessons panel';
    return `## Summary\nPromote this ${lesson.kind} into the appropriate repository documentation, regression test, or harness check after inspecting existing guidance.\n\n> ${lessonText(lesson)}\n\n## Why\n${lesson.detail || 'Harper found it in an Office delivery retrospective.'}\n\n## Evidence\n${evidence}\n\n## Acceptance\n- Choose and justify documentation, test, or harness enforcement based on the evidence.\n- Consolidate duplicate guidance; use AGENTS.md only for durable repository conventions and navigation.\n- Report instruction-file line counts; 200 lines is a review guideline.\n- Verify behavior with the applicable focused checks.\n\n${lessonIssueMarker(lesson)} · proposed by Harper (Office knowledge engineer) for ${store.project.name}; filed after Joe's approval.`;
}

/**
 * Files Joe's approved AGENTS.md suggestion as one GitHub issue: a durable effect with read-back,
 * then moves its card to the pickup lane. An uncertain create is reconciled by searching for the marker; it is never resent.
 */
export async function fileLessonIssue(store: Store, execute: typeof command, lessonId: string, wait?: Wait): Promise<string> {
    const lesson = store.state.knowledge?.lessons.find(item => item.id === lessonId);
    if (!lesson) throw new Error('Lesson not found in this project');
    if (lesson.repositoryInstruction?.status === 'filed' && lesson.repositoryInstruction.issueUrl) return lesson.repositoryInstruction.issueUrl;
    if (lesson.repositoryInstruction?.status !== 'proposed') throw new Error('Only a proposed AGENTS.md suggestion can be filed');
    const repository = store.project.repository, marker = lessonIssueMarker(lesson), title = `Team learning: ${lesson.statement}`.slice(0, 240);
    if (store.project.provider !== 'github' || !repository) throw new Error('AGENTS.md issues are filed for GitHub projects only');
    const id = writerSuccessor(store, `lesson-issue:${lesson.id}`);
    const prior = store.getEffect<{ title: string; marker: string; assignAfterCreate?: boolean }>(id);
    const legacy = !!prior && !prior.payload.assignAfterCreate;
    const guard = () => {
        if (store.state.knowledge?.lessons.find(item => item.id === lessonId)?.repositoryInstruction?.status !== 'proposed')
            throw new Error('The suggestion changed before filing');
    };
    const prefix = `https://github.com/${repository}/issues/`;
    const numberOf = (url: string) => url?.startsWith(prefix) && /^[1-9]\d*$/.test(url.slice(prefix.length)) ? Number(url.slice(prefix.length)) : 0;
    const historicalOwner = (issue: any) => issue.assignees?.some((person: any) => person.login === HISTORICAL_ASSIGNEE);
    const marked = (issue: any) => String(issue.body || '').split(/\r?\n/).some(line => line === marker || line.startsWith(marker + ' · proposed by Harper'));
    function verifyIdentity(issue: any) {
        const saved = store.getEffect(id);
        if (!numberOf(issue.html_url) || numberOf(issue.html_url) !== issue.number || issue.pull_request || !marked(issue)) return false;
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
        const matches = pages.flat().filter(issue => !issue.pull_request && marked(issue));
        if (matches.length > 1) throw new Error('Several issues carry this lesson marker; reconcile them');
        const issue = matches[0];
        if (!issue) return null;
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
        if (!await reconcileGitHubWrite(store, id, async () => { const found = await find(); return { verified: !!found, receipt: found }; }))
            throw new Error('The earlier lesson issue request is not yet confirmed');
        receipt = store.getEffect(id)!.receipt as { url: string };
    } else {
        receipt = await find() ?? await executeGitHubWrite(store, {
            id, work: { projectId: store.project.id, kind: 'retrospective', id: lesson.id }, attemptId: lesson.id,
            operation: 'github-issue-create', target: repository, authorization: 'joe-approved-lesson-issue',
            payload: prior?.payload ?? { title, marker, assignAfterCreate: true }, expectedState: { status: 'proposed' },
            preflight: async () => { guard(); },
            dispatch: async payload => {
                const out = await execute('gh', ['issue', 'create', '--repo', repository, '--title', payload.title, ...(legacy ? ['--assignee', HISTORICAL_ASSIGNEE] : []), '--body-file', '-'], { cwd: store.project.repo, timeout: 60000, input: lessonIssueBody(store, lesson) });
                return { url: out.trim().split('\n').reverse().find(line => numberOf(line.trim()))?.trim() || '' };
            },
            verify,
        });
    }
    if (!legacy) await assignUnownedIssue(store, execute, numberOf(receipt.url), guard);
    store.transition('lesson-issue-filed', `AGENTS.md suggestion filed: ${receipt.url}`, () => {
        const current = store.state.knowledge?.lessons.find(item => item.id === lessonId);
        if (current) current.repositoryInstruction = { status: 'filed', issueUrl: receipt.url, filedAt: store.clock.now().toISOString(), lanePending: true };
    }, 'knowledge');
    // The issue is filed either way; a card that is not in the pickup lane yet is retried by the daily lesson-issue check.
    await tryReadyLessonIssue(store, execute, lessonId, wait);
    return receipt.url;
}
