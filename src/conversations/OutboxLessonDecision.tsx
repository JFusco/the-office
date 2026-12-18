import { LessonCard, LessonShape } from '../knowledge/LessonCard';
import { LessonReviewActions } from '../knowledge/LessonReviewActions';
import { useLessonReviewState } from '../knowledge/LessonReviewState';
import { lessonIssueFeedback } from '../knowledge/lesson-issue-feedback';
import { SaveFeedback } from '../office/SaveFeedback';
import { useProjectSetting } from '../office/settings/useProjectSetting';
import type { OfficeSnapshot } from '../shared';
import { Button, mutedCopy } from '../ui';
import { lessonDecisionState } from './lesson-decision-state';

/** Decisions use the existing lesson commands, never a model conversation. Approval shares the Lessons panel's progress. */
export function OutboxLessonDecision({ snapshot, actionId, refresh }: { snapshot: OfficeSnapshot; actionId: string; refresh?: () => Promise<void> }) {
    const projectId = snapshot.project?.id || '';
    const { save, message, error, disabled } = useProjectSetting({ projectId, demo: snapshot.mode === 'demo' || !projectId, refresh, success: '' });
    const reviews = useLessonReviewState();
    const decision = lessonDecisionState(snapshot, actionId);
    if (!decision) return null;
    const item = decision.kind === 'repository' ? decision.lesson : decision.proposal;
    if (!item) return <p className={mutedCopy}>This lesson is not available in the selected project. Refresh the Outbox before deciding.</p>;
    const filedUrl = decision.kind === 'repository' && decision.status === 'filed' ? decision.lesson?.repositoryInstruction?.issueUrl : undefined;
    const issueUrl = filedUrl?.startsWith('https://github.com/') ? filedUrl : undefined;
    const attempted = decision.kind === 'office' ? reviews.attemptedAcceptance(projectId) : undefined;
    let anotherAcceptancePending = false;
    if (attempted && attempted !== decision.id) {
        const phase = reviews.submission(projectId, 'accept-office-lesson', attempted)?.phase;
        const status = lessonDecisionState(snapshot, `office-lesson:${attempted}`)?.status;
        const officeLessons = snapshot.officeKnowledge?.lessons || snapshot.knowledge?.officeLessons;
        const confirmed = status === 'accepted' || status === 'declined' ||
            officeLessons?.some(lesson => lesson.id === attempted && lesson.status === 'active');
        anotherAcceptancePending = phase === 'submitting' || (phase === 'accepted' && !confirmed);
    }
    const requests = snapshot.coordination?.requests ?? [];
    const decline = () => void save(decision.decline, { lessonId: decision.id });
    const canApprove = decision.kind === 'office' || snapshot.project?.provider === 'github';
    const actions = issueUrl || (decision.proposed && canApprove)
        ? <LessonReviewActions action={decision.approve} project={snapshot.project} lesson={decision.kind === 'repository' ? decision.lesson : undefined} label={decision.kind === 'repository' ? 'Approve — file issue' : 'Accept for all projects'}
            lessonRevision={decision.kind === 'repository' ? decision.lesson?.revision : undefined}
            lessonId={decision.id} statement={item.statement} projectId={projectId} requests={requests} disabled={disabled || anotherAcceptancePending}
            issueUrl={issueUrl} refresh={refresh} onDecline={decline} />
        : decision.proposed ? <Button disabled={disabled || !!lessonIssueFeedback(requests, decision.id).pending} onClick={decline}
            aria-label={`Decline AGENTS.md suggestion: ${item.statement}`}>Decline</Button> : undefined;
    return <div className="grid gap-3" data-outbox-lesson-decision>
        <p className={mutedCopy}>{decision.kind === 'repository' ? 'Harper checks for a gap first. Approval opens an issue for review. Declining keeps the saved lesson.' : 'Your decision: accept this guidance for every Office project, or decline the proposal.'}</p>
        {decision.kind === 'repository' ? <LessonCard lesson={decision.lesson!} actions={actions} footer={decision.proposed ? decision.lesson?.repositoryInstruction?.review : undefined} /> : <article className="grid gap-3"><LessonShape lesson={decision.proposal!} />{item.detail ? <p className={mutedCopy}>{item.detail}</p> : null}<p className={mutedCopy}>Proposed from {decision.proposal!.projectId}</p><div className="flex flex-wrap gap-2">{actions}</div></article>}
        <div role={issueUrl ? undefined : 'status'} aria-live={issueUrl ? undefined : 'polite'}>
            {decision.status === 'filed' && decision.kind === 'repository' ? <p>Issue filed and verified.</p>
            : decision.status === 'declined' ? <p>Suggestion declined. No new issue or shared guidance was requested by this decision.</p>
            : decision.status === 'accepted' ? <p>Accepted for all projects.</p>
            : !decision.proposed ? <p>This suggestion is no longer awaiting a decision.</p> : null}
        </div>
        {error ? <SaveFeedback message={message} error /> : null}
    </div>;
}
