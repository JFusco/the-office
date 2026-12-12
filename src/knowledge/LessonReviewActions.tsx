import { useCallback, useLayoutEffect, useRef, type MouseEvent } from 'react';
import type { HarnessRequest } from '../contracts/work';
import { SaveFeedback } from '../office/SaveFeedback';
import { saveProjectSetting } from '../office/settings/useProjectSetting';
import { Button, TextLink } from '../ui';
import { ExternalLink } from '../ui/icons';
import { LoadingMark } from '../ui/LoadingState';
import { lessonIssueFeedback } from './lesson-issue-feedback';
import { useLessonReviewState, type LessonReviewAction } from './LessonReviewState';

const LABELS = {
  'file-lesson-issue': { ready: 'File issue', accessible: 'File issue', submitting: 'Submitting issue…' },
  'accept-office-lesson': { ready: 'Accept', accessible: 'Accept office-wide lesson', submitting: 'Accepting lesson…' },
};

export function LessonReviewActions({
  action, label, lessonId, lessonRevision, statement, projectId, disabled, requests = [], issueUrl, refresh, onDecline,
}: {
  action: LessonReviewAction;
  /** Replaces the ready and accessible label; the pending text stays shared. */
  label?: string;
  lessonId: string;
  lessonRevision?: number;
  statement: string;
  projectId: string;
  disabled: boolean;
  requests?: readonly HarnessRequest[];
  issueUrl?: string;
  refresh?: () => Promise<void>;
  onDecline: (button: HTMLButtonElement) => void;
}) {
  const reviews = useLessonReviewState();
  const submission = reviews.submission(projectId, action, lessonId);
  const labels = label ? { ...LABELS[action], ready: label, accessible: label } : LABELS[action];
  const isFiling = action === 'file-lesson-issue';
  const filing = isFiling ? lessonIssueFeedback(requests, lessonId, submission?.phase === 'file-queued' ? submission.id : undefined) : {};
  const pending = submission?.phase === 'submitting' ? labels.submitting
    : submission?.phase === 'accepted' ? 'Updating shared lessons…' : filing.pending;
  const error = pending ? undefined : submission?.phase === 'failed' ? submission.message : filing.error;

  const primary = useRef<HTMLButtonElement | null>(null);
  const focusIssue = useRef(false);
  const filed = useRef<HTMLSpanElement>(null);
  const primaryRef = useCallback((button: HTMLButtonElement | null) => {
    if (!button && primary.current && primary.current === document.activeElement) focusIssue.current = true;
    primary.current = button;
  }, []);
  useLayoutEffect(() => {
    if (issueUrl && focusIssue.current && !filed.current?.closest('[inert]')) {
      filed.current?.querySelector('a')?.focus({ preventScroll: true });
    }
    focusIssue.current = false;
  }, [issueUrl]);

  async function submit(event: MouseEvent<HTMLButtonElement>) {
    if (disabled || pending || !reviews.start(projectId, action, lessonId)) return;
    const button = event.currentTarget;
    const section = button.closest('section');
    try {
      const result = await saveProjectSetting(fetch, projectId, action, isFiling ? { lessonId, lessonRevision } : { lessonId });
      if (!result || typeof result !== 'object' || !('accepted' in result) || result.accepted !== true) {
        throw new Error('The Office did not confirm the request.');
      }
      if (isFiling) {
        if (!('id' in result) || typeof result.id !== 'string' || !result.id) throw new Error('The Office did not return an issue filing request.');
        reviews.finish(projectId, action, lessonId, { phase: 'file-queued', id: result.id });
      } else {
        reviews.finish(projectId, action, lessonId, { phase: 'accepted' });
        if (section?.isConnected && !section.closest('[inert]') &&
            (document.activeElement === button || document.activeElement === document.body)) {
          section.querySelector<HTMLElement>('h3')?.focus({ preventScroll: true });
        }
      }
      void refresh?.();
    } catch (error) {
      reviews.finish(projectId, action, lessonId, { phase: 'failed', message: String(error) });
    }
  }

  return <>
    {issueUrl ? <span ref={filed}><TextLink href={issueUrl} target="_blank" rel="noreferrer">Issue filed<ExternalLink size={11} /></TextLink></span> : <>
      <Button variant="primary" ref={primaryRef} disabled={disabled} aria-disabled={!!pending || undefined} aria-busy={!!pending || undefined}
        aria-label={`${pending || labels.accessible}: ${statement}`} onClick={event => void submit(event)}>
        {pending && <LoadingMark />}{pending || labels.ready}
      </Button>
      <Button disabled={disabled || !!pending} onClick={event => onDecline(event.currentTarget)}
        aria-label={`Decline ${isFiling ? 'AGENTS.md suggestion' : 'office-wide lesson'}: ${statement}`}>Decline</Button>
      {error && <div className="basis-full"><SaveFeedback message={error} error /></div>}
    </>}
    <span className="sr-only" role="status">{issueUrl ? 'Issue filed.' : pending || ''}</span>
  </>;
}
