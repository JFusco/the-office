import { LessonGroup } from './LessonGroup';
import { officeTime } from '../contracts/office-time';
import { DrawerTopic } from '../office/drawer/DrawerTopic';
import { subjectLabel, withoutIdentifiers } from '../office/without-identifiers';
import { LessonCard, LessonShape } from './LessonCard';
import { LessonReviewActions } from './LessonReviewActions';
import { useLessonReviewState } from './LessonReviewState';
import { BlockerFollowups } from './BlockerFollowups';
import { LearningCoverage } from './LearningCoverage';
import { lazy, Suspense, useId, useState } from 'react';
import type { OfficeSnapshot, RetrospectiveRecord } from '../shared';
import { Button, Card, CheckField, Count, Section, SectionTitle, Tag, cx, eyebrow, interactive, mutedCopy } from '../ui';
import { SaveFeedback } from '../office/SaveFeedback';
import { useProjectSetting } from '../office/settings/useProjectSetting';
import { lessonsView, ROLLUP_ROWS, TRIGGER_LABEL } from './lessons-view';

const Preview = import.meta.env.MODE === 'harper-preview'
  ? lazy(() => import('../../tests/browser/fixtures/harper/BrainSuggestions')) : null;

const when = (at: string) => at ? officeTime(at) : '';
const row = 'border-b border-row-rule py-2 text-11 leading-relaxed';

const report = (record: RetrospectiveRecord) => <p key={record.id} className={row}><span className={cx(eyebrow, 'block text-9')}>{subjectLabel(record.key, record.source?.kind || record.subject)} · {TRIGGER_LABEL[record.trigger]} · {when(record.at)}</span>{withoutIdentifiers(record.summary)}<small className="block text-10 text-card-detail">{record.lessonIds.length} {record.lessonIds.length === 1 ? 'lesson' : 'lessons'} added or changed</small></p>;

/** Harper's lessons for the selected project. Lessons are advisory history; retiring removes one from future prompts. */
export function LessonsPanel({ snapshot, refresh, titled = true }: { snapshot: OfficeSnapshot; refresh?: () => Promise<void>; titled?: boolean }) {
  const view = lessonsView(snapshot.knowledge, snapshot.officeKnowledge), github = snapshot.project?.provider === 'github', harper = snapshot.agents.find(agent => agent.id === 'knowledge')?.name || 'Harper';
  const project = snapshot.project?.name || 'this project';
  // A draft only while editing, so a change saved elsewhere is never silently reverted.
  const [draft, setDraft] = useState<boolean | null>(null), enabled = draft ?? view.enabled, headingId = useId();
  const { save, pending, message, error, disabled } = useProjectSetting({ projectId: snapshot.project?.id || '', demo: snapshot.mode === 'demo' || !snapshot.knowledge, refresh, success: 'Saved.' });
  const [feedbackPage, setFeedbackPage] = useState('');
  const projectId = snapshot.project?.id || '';
  const reviews = useLessonReviewState();
  const attemptedProposal = reviews.attemptedAcceptance(projectId);
  const accepted = view.officeLessons.some(lesson => lesson.id === attemptedProposal || lesson.related.some(other => other.id === attemptedProposal));
  const decision = (snapshot.officeKnowledge?.proposals || snapshot.knowledge?.officeProposals)?.find(proposal => proposal.id === attemptedProposal);
  const acceptanceFeedback = accepted ? 'Shared lesson accepted and available to every project.'
    : decision?.status === 'declined' ? 'This shared lesson was already declined.'
    : decision?.status === 'accepted' ? 'The accepted lesson is no longer active.' : '';
  const acceptance = attemptedProposal ? reviews.submission(projectId, 'accept-office-lesson', attemptedProposal) : undefined;
  // A second acceptance cannot replace the feedback for a decision that is still being recorded.
  const acceptancePending = acceptance?.phase === 'submitting' || (acceptance?.phase === 'accepted' && !acceptanceFeedback);
  const feedback = (page: string) => feedbackPage === page && <SaveFeedback message={message} error={error} pending={pending}/>;
  const act = (button: HTMLButtonElement, page: string, action: string, lessonId: string, lessonRevision?: number) => {
    setFeedbackPage(page);
    const section = button.closest('section');
    void save(action, { lessonId, lessonRevision }).then(saved => {
      if (saved && section?.isConnected && !section.closest('[inert]')) section.querySelector<HTMLElement>('h3')?.focus({preventScroll:true});
    });
  };
  return <Section data-lessons-panel>
    {titled ? <SectionTitle tabIndex={-1} className="mb-2">Lessons</SectionTitle> : null}

    {Preview && <DrawerTopic title="Brain suggestions" detail="Preview">
      <Suspense fallback={<p role="status">Loading suggestions…</p>}><Preview/></Suspense>
    </DrawerTopic>}
    <DrawerTopic title="Lesson settings"><form className="mt-5 grid gap-3" onSubmit={event => { event.preventDefault(); setFeedbackPage('Lesson settings'); void save('configure-knowledge', { knowledge: { enabled } }).then(saved => { if (saved) setDraft(null); }); }}>
      <CheckField checked={enabled} disabled={disabled} onChange={event => setDraft(event.target.checked)}>Let {harper} write retrospectives for this project</CheckField>
      <Button type="submit" className="justify-self-start" disabled={disabled || draft === null || draft === view.enabled}>Save</Button>
    {feedback('Lesson settings')}
    </form></DrawerTopic>
    <DrawerTopic title="Active lessons" detail={view.active.length}><Section>
      <SectionTitle id={headingId} tabIndex={-1} className="mb-2">Active lessons <Count>{view.active.length}</Count></SectionTitle>
      <p className={cx(mutedCopy, 'mb-2')}>Active guidance for {project}. Retire a lesson when it no longer applies.</p>
      {view.active.length ? view.active.map(group => <LessonGroup key={group.id} lesson={group} actions={lesson => <Button disabled={disabled} onClick={event => act(event.currentTarget, 'Active lessons', 'retire-lesson', lesson.id)} aria-label={`Retire lesson: ${lesson.statement}`}>Retire</Button>} />) : <p className={mutedCopy}>No lessons yet. They appear after {harper}'s first retrospective.</p>}
    {feedback('Active lessons')}</Section></DrawerTopic>
    <DrawerTopic available={view.hypotheses.length > 0} title="Observations" detail={view.hypotheses.length}><Section data-lessons-hypotheses>
      <SectionTitle tabIndex={-1} className="mb-2">Observations to review <Count>{view.hypotheses.length}</Count></SectionTitle>
      <p className={mutedCopy}>These observations appear in reports. They are still awaiting confirmation.</p>
      {view.hypotheses.map(group => <LessonGroup key={group.id} lesson={group} actions={lesson => <Button disabled={disabled} onClick={event => act(event.currentTarget, 'Observations', 'retire-lesson', lesson.id)} aria-label={`Retire lesson: ${lesson.statement}`}>Retire</Button>} />)}
    {feedback('Observations')}</Section></DrawerTopic>
    <DrawerTopic available={view.agentsSuggestions.length + view.declinedFilings.length > 0} title="Suggested changes"
      detail={view.projectSuggestionsToReview ? <Tag tone="waiting">{view.projectSuggestionsToReview} to review</Tag> : '0 to review'}><Section data-lessons-agents>
      <SectionTitle tabIndex={-1} className="mb-2">Durable improvement suggestions <Count>{view.projectSuggestionsToReview}</Count></SectionTitle>
      <p className={cx(mutedCopy, 'mb-2')}>Suggestions for {project}. Review the appropriate destination: concise repository guidance, documentation, a regression test or an existing harness operation. Harper checks existing guidance and work first. Only a confirmed gap can go to GitHub.</p>
      {view.agentsSuggestions.map(lesson => {
        const instruction = lesson.repositoryInstruction;
        const proposed = instruction?.status === 'proposed';
        const issueUrl = instruction?.status === 'filed' ? instruction.issueUrl : undefined;
        return <LessonCard key={lesson.id} lesson={lesson}
          actions={issueUrl || github && proposed
            ? <LessonReviewActions action="file-lesson-issue" project={snapshot.project} lesson={lesson} lessonId={lesson.id} lessonRevision={lesson.revision} statement={lesson.statement} projectId={projectId}
                requests={snapshot.coordination?.requests} disabled={disabled} issueUrl={issueUrl} refresh={refresh}
                onDecline={button => act(button, 'Suggested changes', 'decline-lesson-issue', lesson.id)} />
            : proposed ? <Button disabled={disabled} onClick={event => act(event.currentTarget, 'Suggested changes', 'decline-lesson-issue', lesson.id)}
                aria-label={`Decline AGENTS.md suggestion: ${lesson.statement}`}>Decline</Button> : undefined}
          footer={[lesson.employeeProposal && "From the Review Table · "+lesson.employeeProposal.category, proposed && instruction.review, !github && !issueUrl &&
            'Add it to the repository instructions yourself; issues are filed for GitHub projects only.'].filter(Boolean).join(' ')} />;
      })}
      {view.declinedFilings.length > 0 && <details className="mt-3">
        <summary className={cx(interactive, 'cursor-pointer text-13 font-semibold')}>Declined filings ({view.declinedFilings.length})</summary>
        <p className={mutedCopy}>Reopening returns a suggestion to review. It keeps the lesson active and creates no issue.</p>
        {view.declinedFilings.map(lesson => <LessonCard key={lesson.id} lesson={lesson} actions={
          <Button disabled={disabled} aria-label={'Reopen for review: ' + lesson.statement}
            onClick={event => act(event.currentTarget, 'Suggested changes', 'reopen-lesson-filing', lesson.id, lesson.revision)}>Reopen for review</Button>
        } />)}
      </details>}
    {feedback('Suggested changes')}</Section></DrawerTopic>
    <DrawerTopic title="Shared lessons" detail={view.officeProposals.length ? <Tag tone="waiting">{view.officeProposals.length} to review for promotion</Tag> : view.officeLessons.length}><Section data-lessons-office>
      <SectionTitle tabIndex={-1} className="mb-2">Office-wide lessons <Count>{view.officeLessons.length}</Count></SectionTitle>
      <p className={cx(mutedCopy, 'mb-2')}>Accepted lessons are shared by every project. Promotion proposals shown here come from {project}. {harper} proposes one when a project learns a lesson another project already holds, or from the weekly roll-up; nothing becomes office-wide until you accept it.</p>
      <p role="status" className={cx(mutedCopy, acceptanceFeedback ? 'mb-control-gap' : 'sr-only')}>{acceptanceFeedback}</p>
      {view.officeProposals.map(proposal => <Card as="article" key={proposal.id}>
        <div className="flex flex-wrap items-center gap-1.5"><Tag>proposed</Tag><Tag>{proposal.kind}</Tag><span className={cx(eyebrow, 'text-9')}>from {proposal.projectId}</span></div>
        <LessonShape lesson={proposal} />
        {proposal.detail ? <p className={mutedCopy}>{proposal.detail}</p> : null}
        <div className="flex flex-wrap gap-control-gap">
          <LessonReviewActions action="accept-office-lesson" lessonId={proposal.id} statement={proposal.statement} projectId={projectId}
            disabled={disabled || (acceptancePending && proposal.id !== attemptedProposal)} refresh={refresh}
            onDecline={button => act(button, 'Shared lessons', 'decline-office-lesson', proposal.id)} />
        </div>
      </Card>)}
      {view.officeLessons.map(group => <LessonGroup key={group.id} lesson={group} actions={lesson => <Button disabled={disabled} onClick={event => act(event.currentTarget, 'Shared lessons', 'retire-office-lesson', lesson.id)} aria-label={`Retire office-wide lesson: ${lesson.statement}`}>Retire</Button>} />)}
      {!view.officeProposals.length && !view.officeLessons.length ? <p className={mutedCopy}>None yet.</p> : null}
    {feedback('Shared lessons')}</Section></DrawerTopic>
    <BlockerFollowups knowledge={snapshot.knowledge} />
    <DrawerTopic title="Weekly report"><Section data-lessons-rollup>
      <SectionTitle tabIndex={-1} className="mb-2">Weekly roll-up</SectionTitle>
      {view.rollups.length ? <>
        <p className="text-11 leading-relaxed">{view.rollups[0].summary}</p><LearningCoverage rollup={view.rollups[0]} />
        <div className="mt-3 overflow-x-auto"><table className="w-full text-10">
          <caption className="sr-only">Delivery metrics for the last {view.rollups.length} weeks</caption>
          <thead><tr><th scope="col" className="border-b border-row-rule py-1.5 pr-2 text-left font-semibold">Week ending</th>{view.rollups.map(rollup => <th key={rollup.id} scope="col" className="border-b border-row-rule py-1.5 pl-2 text-right font-semibold">{rollup.weekEnding.slice(5)}</th>)}</tr></thead>
          <tbody>{ROLLUP_ROWS.map(([label, value]) => <tr key={label}><th scope="row" className="border-b border-row-rule py-1.5 pr-2 text-left font-regular">{label}</th>{view.rollups.map(rollup => <td key={rollup.id} className="border-b border-row-rule py-1.5 pl-2 text-right">{value(rollup)}</td>)}</tr>)}</tbody>
        </table></div>
      </> : <p className={mutedCopy}>The first roll-up arrives on Friday after Avery's review.</p>}
      {view.rollupError ? <p className="mt-2 text-10 text-card-detail wrap-anywhere">Last roll-up attempt: {view.rollupError}. At most five narrative attempts; exhaustion retains the deterministic metrics.</p> : null}
    </Section></DrawerTopic>
    <DrawerTopic available={view.pending.length > 0} title="Upcoming retrospectives"><Section>
      <SectionTitle tabIndex={-1} className="mb-2">Queued retrospectives <Count>{view.pending.length}</Count></SectionTitle>
      {view.pending.map(entry => <p key={entry.id} className={row}><span className={cx(eyebrow, 'block text-9')}>{subjectLabel(entry.key, entry.source?.kind || entry.subject)} · {TRIGGER_LABEL[entry.trigger]}</span>{entry.attempts ? `Attempt ${entry.attempts}${entry.nextAt ? ` · next try ${when(entry.nextAt)}` : ''}` : `Waiting for ${harper}`}{entry.lastError ? <small className="block text-10 text-card-detail wrap-anywhere">Last attempt: {withoutIdentifiers(entry.lastError)}</small> : null}</p>)}
    </Section></DrawerTopic>
    <DrawerTopic title="Retrospectives"><Section>
      <SectionTitle tabIndex={-1} className="mb-2">Recent retrospectives</SectionTitle>
      {view.recent.length ? view.recent.map(record => <div key={record.id}>
        {report(record)}
        {record.related.length > 0 && <details>
          <summary className={cx('cursor-pointer text-11 font-semibold', interactive)}>Related reports ({record.related.length})</summary>
          {record.related.map(report)}
        </details>}
      </div>) : <p className={mutedCopy}>None yet.</p>}
      {view.retired.length ? <details className="my-4"><summary className={cx('cursor-pointer text-13 font-semibold', interactive)}>Retired lessons ({view.retired.length})</summary>{view.retired.map(lesson => <LessonCard key={lesson.id} lesson={lesson} footer={`Retired ${when(lesson.retiredAt || lesson.updatedAt)}`}
        actions={lesson.supersededBy ? undefined : <Button disabled={disabled} onClick={event => act(event.currentTarget, 'Retrospectives', 'reactivate-lesson', lesson.id)} aria-label={`Reactivate lesson: ${lesson.statement}`}>Reactivate</Button>} />)}</details> : null}
    {feedback('Retrospectives')}</Section></DrawerTopic>
  </Section>;
}
