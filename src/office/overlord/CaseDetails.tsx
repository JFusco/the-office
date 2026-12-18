import { useState } from 'react';
import type { OverlordCase } from '../../contracts/overlord-cases';
import { officeTime } from '../../contracts/office-time';
import { Button, PanelTitle, SectionTitle, mutedCopy, summary } from '../../ui';
import { Brain, Clock3, Pause, Play } from '../../ui/icons';
import { shortSummary } from '../../work/work-summary';
import { caseLabel, caseStates, retrospectiveLink } from './case-view';
import { useCases } from './CaseFeed';

function CaseControl({item}: {item:OverlordCase}) {
    const [message,setMessage] = useState('');
    const {status,saving,change} = useCases();
    return <div className="mt-section-gap border-t border-drawer-rule pt-4">
        <Button disabled={status !== 'current' || saving} onClick={async () => {
            setMessage('');
            setMessage(await change(item));
        }}>{item.state === 'paused' ? <><Play/>Resume takeover</> : <><Pause/>Pause takeover</>}</Button>
        <p className={'mt-2 '+mutedCopy}>Pausing stops new Overlord actions. Work already in progress can finish.</p>
        {message && <p role="alert" className="mt-2 font-semibold">{message}</p>}
    </div>;
}

export function CaseDetails({item,onOpenBrain}: {item:OverlordCase; onOpenBrain?:(node:string)=>void}) {
    const {state,owner,events,action,finding,next,nextAt} = item;
    return <div className="text-13 leading-relaxed">
        <div className="flex flex-wrap items-center justify-between gap-2 text-12 font-semibold">
            <span>{caseLabel(item)}</span>
            <span className="rounded-7 bg-count px-2 py-1">{caseStates[state]}</span>
        </div>
        <PanelTitle size="md" className="my-3">{shortSummary(action || item.stage,100)}</PanelTitle>
        <p>{owner && <strong>{owner} · </strong>}Updated <time dateTime={item.at}>{officeTime(item.at)}</time></p>
        {finding && <div className="mt-4 rounded-12 border border-control-hover-line bg-tag-passed p-4">
            <SectionTitle className="mb-1">What Overlord found</SectionTitle>
            <p>{shortSummary(finding,260)}</p>
        </div>}
        {next && <section className="mt-4">
            <SectionTitle className="mb-1">{state === 'verified' ? 'Outcome' : 'What happens next'}</SectionTitle>
            <p>{shortSummary(next,230)}</p>
            {nextAt && state !== 'paused' && <p className={'mt-2 '+mutedCopy}>Next check · <time dateTime={nextAt}>{officeTime(nextAt)}</time></p>}
        </section>}
        {state === 'verified' && onOpenBrain && <Button className="mt-4" onClick={() => onOpenBrain(retrospectiveLink(item))}><Brain/>View in Office Brain</Button>}
        <SectionTitle className="mt-section-gap mb-4">Case history</SectionTitle>
        {!events.length && <p className={mutedCopy}>No history in this report.</p>}
        <ol>
            {events.slice(-4).reverse().map((event,index) =>
                <li key={index} className="flex gap-3 pb-4">
                    <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-tag-passed"><Clock3 size={14}/></span>
                    <div>
                        <strong>{event.actor} · {shortSummary(event.action,90)}</strong>
                        {event.detail && event.detail !== event.action && <p>{shortSummary(event.detail,145)}</p>}
                        <time className={mutedCopy} dateTime={event.at}>{officeTime(event.at)}</time>
                    </div>
                </li>)}
        </ol>
        <details className="text-12">
            <summary className={summary}>View evidence</summary>
            <p className="mt-3 font-semibold">{item.stage} · {item.workId}</p>
            <p>{action}</p>
            {finding && <p className="mt-2">{finding}</p>}
            {next && <p className="mt-2">{next}</p>}
            {events.map((event,index) => <div className="mt-3 border-t border-drawer-rule pt-3" key={index}>
                <b>{event.actor} · {event.action}</b>
                <p>{event.detail}</p>
                <time dateTime={event.at}>{officeTime(event.at,'second')}</time>
                {event.receipt && <p>Receipt · <code>{event.receipt}</code></p>}
            </div>)}
        </details>
        {state !== 'verified' && <CaseControl item={item}/>}
    </div>;
}
