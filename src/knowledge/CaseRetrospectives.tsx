import type { OverlordCase } from '../contracts/overlord-cases';
import { officeTime } from '../contracts/office-time';
import { Button, Card, PanelTitle, SectionTitle, mutedCopy } from '../ui';
import { useCases } from '../office/overlord/CaseFeed';
import { caseGroups, caseIdentity, caseLabel, retrospectiveLink } from '../office/overlord/case-view';
import { withoutIdentifiers } from '../office/without-identifiers';
import type { Selection } from '../scene/OfficeScene';

export function CaseRetrospectives({initial, onRecord}: {initial?:string; onRecord?:(selection:Selection)=>void}) {
    const {cases,status} = useCases();
    const {history,lessons} = caseGroups(cases);
    const selected = history.find(item => retrospectiveLink(item) === initial);
    const list = selected ? [selected,...lessons.filter(item => item !== selected)] : lessons;
    return <section className="max-w-reading-copy text-14 leading-relaxed wrap-anywhere">
        <PanelTitle>Retrospectives</PanelTitle>
        <p className="mt-3">Verified Overlord cases across the Office and the guidance Harper has linked to them.</p>
        {status !== 'current' && <p role="status">{status === 'loading' ? 'Loading cases…' : 'The latest cases are unavailable.'}</p>}
        {initial && !selected && status === 'current' && <p className="mt-3">This case is no longer in the verified report.</p>}
        {!list.length && status === 'current' && <p className="mt-3">No retrospectives linked yet.</p>}
        {list.map(row => <CaseReport key={caseIdentity(row)} item={row} onRecord={onRecord}/>)}
    </section>;
}

function CaseReport({item,onRecord}: {item:OverlordCase; onRecord?:(selection:Selection)=>void}) {
    return <Card as="article">
        <SectionTitle>{caseLabel(item)}</SectionTitle>
        <p className={mutedCopy}>Verified · <time dateTime={item.at}>{officeTime(item.at)}</time></p>
        <p>{withoutIdentifiers(item.retrospective) || 'No retrospective has been linked to this outcome yet.'}</p>
        {item.lessons.map(lesson => <div key={lesson.id} className="rounded-9 bg-tag-passed p-4">
            <h4 className="mb-1 font-semibold">Harper · {lesson.status}</h4>
            <p>{withoutIdentifiers(lesson.statement)}</p>
            {lesson.check && <p className="mt-2"><b>Check</b> · {withoutIdentifiers(lesson.check)}</p>}
            <p className={'mt-2 '+mutedCopy}>{lesson.delivered ? 'Delivered to an assignment' : 'No delivery recorded'}
                {lesson.application === 'confirmed' && ' · Later use verified'}
                {lesson.application === 'contradicted' && ' · Later check failed'}
            </p>
        </div>)}
        {onRecord && <Button className="self-start" onClick={() => onRecord({kind:'overlord',project:item.project,id:item.id})}>View original case</Button>}
    </Card>;
}
