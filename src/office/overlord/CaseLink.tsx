import type { OverlordCase } from '../../contracts/overlord-cases';
import type { InspectorProps } from '../drawer/inspector-props';
import { ArrowRight, Radar } from '../../ui/icons';
import { cx, interactive } from '../../ui';
import { shortSummary } from '../../work/work-summary';
import { useCases } from './CaseFeed';
import { caseLabel, caseStates } from './case-view';

export type OpenCase = InspectorProps['onSelect'];
export function CaseLink({item, onSelect, source}: {item: OverlordCase; onSelect: OpenCase; source?: 'queue'|'outbox'}) {
    const {status} = useCases();
    const active = item.state === 'active' && status === 'current';
    const title = source && active ? 'Overlord is taking over' : caseLabel(item);
    return <button type="button" className={cx('my-3 grid w-full gap-2 rounded-12 border p-4 text-left text-13 leading-relaxed wrap-anywhere hover:border-control-hover-line',
        active ? 'border-control-hover-line bg-tag-passed' : 'border-card-line bg-card',interactive)}
        onClick={() => onSelect({kind:'overlord', project:item.project, id:item.id})}>
        <span className="flex flex-wrap items-center justify-between gap-2 text-12 font-semibold">
            <span className="flex min-w-0 items-center gap-2">{active && <Radar className="shrink-0" size={16}/>}{title}</span>
            {!active && <span className="text-muted">{status === 'current' ? caseStates[item.state] : 'Last confirmed'}</span>}
        </span>
        {source && active && <span className="text-12">{caseLabel(item)}</span>}
        <strong className="font-display text-15 leading-snug">{shortSummary(item.action || item.stage, 95)}</strong>
        {item.next && item.next !== item.action && <span>{shortSummary(item.next,150)}</span>}
        <span className="mt-1 flex items-center gap-2 font-semibold text-link">{source ? 'Follow this case' : 'View case'} <ArrowRight size={14}/></span>
    </button>;
}
