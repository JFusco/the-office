import { FollowUpOperations } from './FollowUpOperations';
import { ProviderObservation, providerNotice } from './ProviderObservation';
import { withoutIdentifiers } from '../office/without-identifiers';
import { recoveryLanguage } from './recovery-language';
import { officeTime } from '../contracts/office-time';
import { vendorReadbackDetail } from '../contracts/vendor-review-readback';
import {pipelineHeadline,pipelineRows} from "./pipeline-view";
import { DrawerTopic } from '../office/drawer/DrawerTopic';
import { GitPullRequest } from '../ui/icons';
import { PanelHeader } from '../ui/PanelHeader';
import { Checkpoints } from './Checkpoints';
import { CmsSourceCoverageCard } from './CmsSourceCoverageCard';
import { CmsSourceHandoffCard } from './CmsSourceHandoffCard';
import { ApproachSummary } from './ApproachSummary';
import { PipelineList } from './PipelineList';
import { githubFailureMatchesProject, githubInventoryMatchesProject, type MaintenanceRun, type OfficeSnapshot } from '../shared';
import { Button, Card, Count, Notice, PanelTitle, Section, SectionTitle, Tag, TextLink, cx, errorText, mutedCopy, summary } from '../ui';
const section='flex flex-col gap-3';
const meta='block text-8 leading-relaxed text-card-detail';
const notes='my-4 rounded-7 border border-notes-line p-3 text-12 text-notes-ink';

function vendorStopGuidance(snapshot: OfficeSnapshot, run: MaintenanceRun) {
  const blocker = run.steps.filter(step => step.stage === 'vendor-review').at(-1)?.result.blocker;
  const sourceFailure = /\b(?:source (?:scan )?coverage (?:is )?incomplete|missing (?:weekly )?scan evidence|official sources? (?:is |are )?unavailable)\b/i;
  const reportedGap = snapshot.maintenance?.cmsSourceCoverage?.contributions.some(({ runId }) => runId === run.id);
  return reportedGap || [run.error, blocker].some(detail => detail && sourceFailure.test(detail))
    ? 'Morgan checks the missing source evidence. This maintenance review remains incomplete. A second consecutive vendor review stop reaches your outbox.'
    : 'The vendor review stopped before it finished. Check the saved results before starting another review.';
}

function maintenanceStatus(run: MaintenanceRun) {
  if (run.nativeCompletion) return 'Completed · historical evidence incomplete';
  if (run.retirement) return 'Retired as incomplete history';
  if (run.status !== 'reconciled') return run.status;
  return run.steps.some(step => step.stage === 'maintenance-readback')
    ? 'Original changes checked · maintenance unfinished'
    : 'Maintenance unfinished';
}

function maintenanceStage(stage: string) {
  if (stage === 'maintenance-readback') return 'Original maintenance check';
  if (stage === 'checkpoint-completion-readback') return 'Maintenance completion check';
  return stage;
}

export function GitHubPanel({snapshot,act,busy}:{snapshot:OfficeSnapshot;act:(action:string)=>void;busy:boolean}){
  const notice=providerNotice(snapshot);
  const brain=snapshot.project?.id==='brain';
  const matchingInventory=githubInventoryMatchesProject(snapshot);
  const github=matchingInventory?snapshot.github:undefined,pipelines=matchingInventory?snapshot.pipelines:undefined;
  const error=githubFailureMatchesProject(snapshot)&&snapshot.github?.error,maintenance=snapshot.maintenance,latest=maintenance?.runs.at(-1);
  const stoppedVendor = latest?.stage === 'vendor-review' && ['blocked', 'interrupted'].includes(latest.status);
  const originalVendor = stoppedVendor && snapshot.outbox.some(action =>
    action.id === `maintenance:${latest.id}` && action.maintenanceReadback === 'original-vendor');
  const verifiedVendor = latest?.status === 'reconciled' && latest.stage === 'vendor-review' &&
    latest.vendorReadback?.version === 1 && !latest.nativeCompletion && !latest.retirement;
  const vendorDetail = originalVendor || verifiedVendor ? vendorReadbackDetail(latest)
    : stoppedVendor ? vendorStopGuidance(snapshot, latest) : undefined;
  const status = latest && maintenanceStatus(latest);
  const board=github?.board,config=snapshot.project?.githubProject;
  return <div data-github-panel><div className="flex min-w-0 flex-col gap-3.5"><PanelHeader icon={<GitPullRequest size={26}/>} tone="azure">GitHub &amp; Actions</PanelHeader><p className={mutedCopy}>{snapshot.project?.repository}</p>
    <div className="flex flex-wrap gap-2"><Button  disabled={busy||snapshot.mode==='demo'||github?.status==='working'} onClick={()=>act('refresh-azure')}>Refresh GitHub</Button><Button variant="primary"  disabled={busy||snapshot.paused||snapshot.mode==='demo'||!!latest&&['queued','working'].includes(latest.status)} onClick={()=>act('maintenance')}>Run {brain?'Brain':'CMS'} maintenance</Button></div>

    {snapshot.projects?.some(p=>p.id!==snapshot.project?.id&&p.working>0)?<Notice>Another project has a worker assignment. New work queues until the shared desks are free.</Notice>:null}
    {notice?<ProviderObservation item={notice}/>:<>
    {error?<Notice>{error}</Notice>:null}
    <p className={mutedCopy}>{github?.observedAt?`Last observed ${officeTime(github.observedAt, 'second')}`:'GitHub has not been observed yet.'} {github?.observedAt&&Date.now()-Date.parse(github.observedAt)>150000?'Refresh for the latest status.':''}</p>
    </>}
    </div>
    {config?<DrawerTopic title="Project board"><Section className={section}><SectionTitle className="mb-1">GitHub Project</SectionTitle><TextLink className="self-start" href={config.url} target="_blank" rel="noreferrer">{board?.title||snapshot.project?.name} board ↗</TextLink>{board?.error&&notice?.observation?.scope!=='board'?<Notice>{board.error}</Notice>:null}<p className={mutedCopy}>{board?.description||'Refresh GitHub to read the project lanes and cards.'}</p><small className="block text-11 leading-relaxed">{board?.observedAt?`Board observed ${officeTime(board.observedAt, 'second')}`:'Board has not been observed yet.'}</small>{board?.lanes.map(lane=><Card as="article" key={lane}><h4 className="text-11 leading-relaxed font-semibold">{lane} · {board.items.filter(i=>i.status===lane&&i.repository===snapshot.project?.repository).length}</h4>{board.items.filter(i=>i.status===lane&&i.repository===snapshot.project?.repository).map(i=><p className="leading-body" key={i.id}><TextLink href={i.url} target="_blank" rel="noreferrer">#{i.number} · {i.title}</TextLink></p>)}</Card>)}{board?.items.filter(i=>i.status==='No status'&&i.repository===snapshot.project?.repository).map(i=><p className="leading-body" key={i.id}><TextLink href={i.url} target="_blank" rel="noreferrer">#{i.number} · {i.title}</TextLink> · No status</p>)}{board?.readme?<details className={notes}><summary className={cx(summary,'font-semibold')}>Project README</summary><p className="text-12 leading-relaxed whitespace-pre-wrap">{board.readme}</p></details>:null}<p className={mutedCopy}>Board lanes describe delivery progress; issues retain their own open/closed state. Refresh is read-only. {snapshot.project?.name} maintenance records evidenced lane changes and focused issue comments.</p></Section></DrawerTopic>:null}
    <DrawerTopic title="Checkpoints"><Checkpoints snapshot={snapshot}/></DrawerTopic>
    <ApproachSummary title="Latest team decision" approach={latest?.decisions?.at(-1)?.approach} decisions={latest?.decisions}/>
    <DrawerTopic title="Maintenance" detail={status}>
      <Section className={section}><SectionTitle className="mb-1">Office maintenance</SectionTitle><p className={mutedCopy}>{snapshot.intake.schedule}</p>
        {latest ? <>
          <Tag className="self-start" tone={latest.status==='blocked'||latest.status==='interrupted'?'blocked':'waiting'}>{status} · {maintenanceStage(latest.stage)}</Tag>
          {latest.error&&!originalVendor?<p className={errorText}>{latest.nativeCompletion?`Historical failure (retained): ${latest.error}`:recoveryLanguage(withoutIdentifiers(latest.error))}</p>:null}
          {vendorDetail?<p className={mutedCopy}>{vendorDetail}</p>:null}
          {latest.blockerFollowup?<Notice className="flex-col"><strong>Source repair · {latest.blockerFollowup.status}</strong><p className="leading-body">{recoveryLanguage(withoutIdentifiers(latest.blockerFollowup.detail))}</p>{latest.blockerFollowup.issue?<TextLink href={`https://github.com/${snapshot.project?.repository}/issues/${latest.blockerFollowup.issue}`} target="_blank" rel="noreferrer">Repair issue #{latest.blockerFollowup.issue} ↗</TextLink>:null}<p className="text-12 leading-body">The refresh remains incomplete until its own publication checks pass.</p></Notice>:null}
          {latest.steps.map((step,i)=><Card as="article" key={i}>
            <strong className="text-11 leading-relaxed">{step.role} · {maintenanceStage(step.stage)}</strong>
            <p className="leading-body">{recoveryLanguage(withoutIdentifiers(step.result.summary))}</p>
            <small className={meta}>{officeTime(step.at)}</small>
          </Card>)}
        </> : <p className={mutedCopy}>No maintenance runs yet.</p>}
        <FollowUpOperations runs={maintenance?.runs ?? []} repository={snapshot.project?.repository}/>
        <CmsSourceCoverageCard report={maintenance?.cmsSourceCoverage}/>
        <CmsSourceHandoffCard handoff={maintenance?.cmsSourceHandoff}/>
        {maintenance?.ledger?<details className={notes}><summary className={cx(summary,'font-semibold')}>Saved follow-up ledger</summary><p className="text-12 leading-relaxed whitespace-pre-wrap">{maintenance.ledger}</p></details>:null}
      </Section>
    </DrawerTopic>
    <DrawerTopic title="Pull requests" detail={github?.prs.filter(p=>p.state==='open').length}><Section className={section}><SectionTitle className="mb-1">Pull requests <Count>{github?.prs.filter(p=>p.state==='open').length||0}</Count></SectionTitle>{github?.prs.map(p=><Card as="article" key={p.number}><div className="flex flex-wrap items-start justify-between gap-2.5"><TextLink href={p.url} target="_blank" rel="noreferrer">PR #{p.number}</TextLink><Tag>{p.mergedAt?'Merged':p.draft?'Draft':p.state}</Tag></div><h4 className="text-11 leading-relaxed font-semibold">{p.title}</h4><p className="flex flex-col items-start text-12 leading-body">{[...new Set([...(p.linkedIssues||[]),...(snapshot.coordination?.jobs||[]).filter(job=>job.pr===p.number&&job.status!=='cancelled').map(job=>Number(job.key.slice(3)))])].map(number=><TextLink key={number} href={`https://github.com/${snapshot.project?.repository}/issues/${number}`} target="_blank" rel="noreferrer">Linked issue #{number}{snapshot.github?.issues.find(issue=>issue.number===number)?.title?` · ${snapshot.github.issues.find(issue=>issue.number===number)!.title}`:''}</TextLink>)}</p><small className={meta}>{p.author} → {p.base}</small>{p.checks.length?p.checks.map((c,i)=><div className="flex items-start gap-2 text-9 text-pipeline-stage" key={i}><span>{c.name}: {c.conclusion||c.status}</span>{c.url?<TextLink href={c.url} target="_blank" rel="noreferrer">Check</TextLink>:null}</div>):<p className={mutedCopy}>No checks observed on this head.</p>}</Card>)}</Section></DrawerTopic>
    <DrawerTopic title="Workflows and runs" detail={pipelineHeadline(pipelineRows(pipelines?.items || [],Date.now()))}><PipelineList pipelines={pipelines} title="Workflow status"/>
    <Section className={section}><SectionTitle className="mb-1">GitHub Actions</SectionTitle>{github?.runs.slice(0,25).map(run=><Card as="article" key={run.id}><div className="flex flex-wrap items-start justify-between gap-2.5"><strong className="text-11 leading-relaxed">{run.name}</strong><Tag tone={['failure','timed_out','action_required'].includes(run.conclusion)?'blocked':'waiting'}>{run.conclusion||run.status}</Tag></div><div className="self-start text-10"><TextLink href={run.url} target="_blank" rel="noreferrer">Open run · attempt {run.attempt}</TextLink></div><small className={meta}>{run.branch} · {run.event}</small><small className={meta}>{officeTime(run.updatedAt)}</small></Card>)}{!github?.runs.length?<p className={mutedCopy}>Workflow runs appear after the first successful GitHub read.</p>:null}</Section></DrawerTopic>
  </div>;
}
