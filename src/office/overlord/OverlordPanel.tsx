import { useState } from 'react';
import { PanelTitle, SectionTitle, mutedCopy, cx, interactive } from '../../ui';
import type { OverlordCase } from '../../contracts/overlord-cases';
import type { InspectorProps } from '../drawer/inspector-props';
import { caseGroups, caseIdentity } from './case-view';
import { useCases } from './CaseFeed';
import { CaseLink, type OpenCase } from './CaseLink';
import { CaseDetails } from './CaseDetails';

function Group({title, items, onSelect}: {title:string; items:OverlordCase[]; onSelect:OpenCase}) {
    if (!items.length) return null;
    return <section className="mt-section-gap">
        <SectionTitle>{title}</SectionTitle>
        {items.map(item => <CaseLink key={caseIdentity(item)} item={item} onSelect={onSelect}/>)}
    </section>;
}

type Props = Pick<InspectorProps,'onSelect'|'onOpenBrain'> & {selection:Extract<InspectorProps['selection'],{kind:'overlord'}>};

export function OverlordPanel({selection, onSelect, onOpenBrain}: Props) {
    const {cases,status} = useCases();
    const [view,setView] = useState('Open cases');
    const {open,active,waiting,decisions,history,lessons} = caseGroups(cases);
    const selected = cases.find(item => item.id === selection.id && item.project === selection.project);
    if (status === 'loading') return <p role="status" className={mutedCopy}>Loading Overlord cases…</p>;
    const notice = status === 'offline' && <p role="status" className="mb-4 text-13">Overlord is unavailable. {cases.length > 0 && 'Showing the last confirmed cases.'}</p>;
    if (selection.id) return <>{notice}{selected ? <CaseDetails item={selected} onOpenBrain={onOpenBrain}/>
        : !notice && <p className={mutedCopy}>This case is no longer in the current report.</p>}</>;
    return <>
        <p className="mb-2 text-10 font-semibold tracking-eyebrow text-muted uppercase">Across the Office</p>
        <PanelTitle>Overlord</PanelTitle>
        {notice}
        {(!notice || cases.length > 0) && <>
            <p className="mt-2 text-13 leading-relaxed">{active.length} in progress · {waiting.length} waiting or paused · {decisions.length} {decisions.length === 1 ? 'needs' : 'need'} you</p>
            <nav aria-label="Overlord views" className="my-4 flex flex-wrap gap-x-5 border-b border-drawer-rule text-13 font-semibold">
                {['Open cases','History','Lessons'].map(name =>
                    <button type="button" key={name} aria-pressed={view === name} onClick={() => setView(name)}
                        className={cx('min-h-control-height border-b-2',view === name ? 'border-action text-link' : 'border-transparent text-muted hover:text-link',interactive)}>
                        {name}{name === 'Open cases' && ' · '+open}
                    </button>)}
            </nav>
            {view === 'Open cases' ? <>
                {!open && <p className={mutedCopy}>No open cases.</p>}
                <Group title="Needs you" items={decisions} onSelect={onSelect}/>
                <Group title="In progress" items={active} onSelect={onSelect}/>
                <Group title="Waiting or paused" items={waiting} onSelect={onSelect}/>
                <Group title="Recently resolved" items={history.slice(0,1)} onSelect={onSelect}/>
                <p className="mt-section-gap border-t border-drawer-rule pt-4 text-12 leading-relaxed text-muted">Cases in both the PM queue and a project outbox appear here once.</p>
            </> : view === 'History' ? <>
                {!history.length && <p className={mutedCopy}>No verified cases yet.</p>}
                <Group title="Verified outcomes" items={history} onSelect={onSelect}/>
            </> : <>
                {!lessons.length && <p className={mutedCopy}>No verified cases linked to Harper’s records yet.</p>}
                <Group title="Cases with learning records" items={lessons} onSelect={onSelect}/>
            </>}
        </>}
    </>;
}
