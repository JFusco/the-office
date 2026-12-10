import { vendorReadbackDetail, vendorRejectionRun } from '../contracts/vendor-review-readback';
import type {OfficeSnapshot} from '../shared';
import {shortSummary,maintenanceIssue} from './work-summary';
import {nextLine,readableCause} from './readable-blocker';
import {maintenanceAction} from './recorded-action';
import {withoutIdentifiers} from '../office/without-identifiers';

const ACTIVE=['working','blocked','interrupted','queued'];

/** The latest maintenance run as a Team updates row: live while it runs, its outcome once it completes. */
export function maintenanceUpdate(snapshot:OfficeSnapshot){
 const run=snapshot.maintenance?.runs.at(-1);
 // Only a verified Brain run reports its outcome; gate refusals (`skipped: …`) did no work and CMS runs keep their existing view.
 const completed=run?.status==='completed'&&run.stage==='brain-completed';
 if(!run||run.retirement&&!run.nativeCompletion||!completed&&!ACTIVE.includes(run.status))return undefined;
 // Completion renames the stage, and checkpoint read-backs may append later steps: the outcome lives on the Brain run step.
 const outcome=run.nativeCompletion?run.steps.filter(step=>step.stage==='checkpoint-completion-readback').at(-1):completed?run.steps.filter(step=>step.stage==='brain-maintenance').at(-1):run.steps.at(-1);
 const key=maintenanceIssue(completed?{...run,stage:'brain-maintenance'}:run,snapshot.project?.repository||'');
 if(!key)return undefined;
 const scoped=vendorRejectionRun(snapshot,snapshot.project,run);
 const retrying=!scoped&&!!run.readbackRetry&&!run.readbackRetry.exhausted,stopped=['blocked','interrupted'].includes(run.status);
 // The same recorded read-back retry the PM queue and the drawer show.
 const action=retrying&&stopped?maintenanceAction(run,snapshot.workLog):'';
 const detail=scoped ? vendorReadbackDetail(run) : outcome?.result.summary||run.error||'Maintenance is queued.';
 return {key,
  title:completed?'Nightly maintenance':snapshot.github?.issues.find(i=>i.key===key)?.title||'Project maintenance',
  status:retrying&&!completed?'queued':run.status,
  phase:completed?'Maintenance complete':retrying?'Recovery queued for Morgan':stopped?'Maintenance stopped':'Project maintenance',
  // A stop keeps its whole explanation; a running or finished run keeps its short summary.
  // A later line that is only an identifier cleans to nothing: it is dropped, never shown as "No update yet.".
  summary:stopped
   ?readableCause(detail.split('\n').filter(line=>line.trim()).map((line,i)=>i===0||withoutIdentifiers(line)?shortSummary(line,Number.POSITIVE_INFINITY):''),Number.POSITIVE_INFINITY,action)
   :shortSummary(detail,240),
  next:run.nativeCompletion?'Native maintenance is complete. Historical Office evidence gaps remain documented.':completed?'Finished. Open the issue for the run’s saved evidence.':action?nextLine('',action):stopped?'Next needed: Morgan reconciles the failed sources and catalog changes. Preserve the native retry gate; no automatic publication.':'Morgan coordinates maintenance through the project’s native gate.',
  at:run.nativeCompletion?.completedAt||run.endedAt||run.startedAt||run.requestedAt};
}
