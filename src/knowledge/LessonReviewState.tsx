import { createContext, useContext, useRef, useState, type ReactNode } from 'react';

export type LessonReviewAction = 'file-lesson-issue' | 'accept-office-lesson';

type Submission =
  | { phase: 'submitting' }
  | { phase: 'file-queued'; id: string }
  | { phase: 'accepted' }
  | { phase: 'failed'; message: string };

type LessonReviewState = {
  submission: (projectId: string, action: LessonReviewAction, lessonId: string) => Submission | undefined;
  attemptedAcceptance: (projectId: string) => string | undefined;
  start: (projectId: string, action: LessonReviewAction, lessonId: string) => boolean;
  finish: (projectId: string, action: LessonReviewAction, lessonId: string, result: Submission) => void;
};

const Context = createContext<LessonReviewState | null>(null);
const keyOf = (projectId: string, action: LessonReviewAction, lessonId: string) => JSON.stringify([projectId, action, lessonId]);
const sendingKey = (projectId: string, action: LessonReviewAction, lessonId: string) =>
  keyOf(projectId, action, action === 'accept-office-lesson' ? '' : lessonId);

/** Preserve admitted requests when the user closes or switches drawers before read-back. */
export function LessonReviewProvider({ children }: { children: ReactNode }) {
  const [submissions, setSubmissions] = useState<Record<string, Submission>>({});
  const [acceptances, setAcceptances] = useState<Record<string, string>>({});
  const sending = useRef(new Set<string>());

  function start(projectId: string, action: LessonReviewAction, lessonId: string) {
    const key = keyOf(projectId, action, lessonId);
    const lock = sendingKey(projectId, action, lessonId);
    if (sending.current.has(lock)) return false;
    sending.current.add(lock);
    setSubmissions(previous => ({ ...previous, [key]: { phase: 'submitting' } }));
    if (action === 'accept-office-lesson') setAcceptances(previous => ({ ...previous, [projectId]: lessonId }));
    return true;
  }

  function finish(projectId: string, action: LessonReviewAction, lessonId: string, result: Submission) {
    const key = keyOf(projectId, action, lessonId);
    setSubmissions(previous => ({ ...previous, [key]: result }));
    sending.current.delete(sendingKey(projectId, action, lessonId));
  }

  return <Context.Provider value={{
    submission: (projectId, action, lessonId) => submissions[keyOf(projectId, action, lessonId)],
    attemptedAcceptance: projectId => acceptances[projectId],
    start,
    finish,
  }}>{children}</Context.Provider>;
}

export function useLessonReviewState() {
  return useContext(Context)!;
}
