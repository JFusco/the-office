import { hasUncertainEffects } from '../pipeline/uncertain-effects';
import type { StageResult } from '../../../src/shared';

/** Two reserved historical IDs only; future workers use the explicit conflict-only classification. */
const legacyConflictIds=new Set(['merge-conflicts','main-integration-conflict']);
export function conflictOnlyAssessment(result:StageResult){
 return ['blocked','failed'].includes(result.outcome)&&conflictFindingClassification(result);
}
/** Classification alone is never authority to adopt a publication or bypass a source gate. */
export function conflictFindingClassification(result:StageResult){
 const ids=result.findings.filter(f=>f.status==='open').map(f=>f.id),classification=result.resolution;
 if(result.paidRuns!==0||!ids.length||new Set(ids).size!==ids.length||result.prerequisites?.length||hasUncertainEffects('lead-pr',result))return false;
 if(classification?.kind==='conflict-repair')return classification.findingIds.length===ids.length&&new Set(classification.findingIds).size===ids.length&&ids.every(id=>classification.findingIds.includes(id))&&classification.evidenceIds.length>0&&new Set(classification.evidenceIds).size===classification.evidenceIds.length&&classification.evidenceIds.every(id=>{const matches=result.evidence.filter(e=>e.id===id);return !!id.trim()&&matches.length===1&&matches[0].commit===result.commit&&(!!matches[0].path.trim()||remoteLocator(matches[0].url));});
 return (!classification||classification.kind==='source-repair')&&ids.every(id=>legacyConflictIds.has(id));
}

function remoteLocator(value:string){try{const url=new URL(value);return url.protocol==='https:'&&!url.username&&!url.password&&!!url.hostname;}catch{return false;}}
