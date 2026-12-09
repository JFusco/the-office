import { withoutIdentifiers } from '../office/without-identifiers';
import { readablePreview, remainingEvidence } from './readable-blocker';
import { cx, summary as summaryClass } from '../ui';
/** A saved text's readable preview, then only the evidence beyond it; `shown` lists sentences already on screen nearby. */
export function WorkSummary({detail:recorded,flush=false,className,textClassName,shown=[]}:{detail:string;flush?:boolean;className?:string;textClassName?:string;shown?:(string|undefined)[]}){
 const detail=withoutIdentifiers(recorded),summary=readablePreview(detail,240,shown.filter(Boolean).join('\n')),evidence=remainingEvidence(detail,[summary,...shown]);
 return <div data-work-summary className={className}>{summary?<p className={cx('leading-body',textClassName)}>{summary}</p>:null}{evidence?<details className={cx('text-12',flush?'mt-3':'mt-2 mb-3.5')}><summary className={cx(summaryClass,'text-muted')}>Evidence & session details</summary><p className={cx('leading-body whitespace-pre-wrap wrap-anywhere',flush&&'mt-3')}>{evidence}</p></details>:null}</div>;
}
