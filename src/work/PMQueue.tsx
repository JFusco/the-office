import { officeTime } from '../contracts/office-time';
import { CaseLink, type OpenCase } from '../office/overlord/CaseLink';
import { useCases } from '../office/overlord/CaseFeed';
import { queueCase } from '../office/overlord/case-view';
import { DrawerTopic, useDrawerReturnRow } from '../office/drawer/DrawerTopic';
import { motion } from 'motion/react';
import { useLayoutEffect, useRef, type ComponentProps, type RefObject } from 'react';
import { withoutIdentifiers } from '../office/without-identifiers';
import type { OfficeSnapshot } from '../shared';
import { Button, Card, Count, Section, SectionTitle, Tag, TextLink, mutedCopy } from '../ui';
import { Inbox } from '../ui/icons';
import { PanelHeader } from '../ui/PanelHeader';
import { DependencyNotice } from './DependencyNotice';
import { pmQueueItems, waitingOnlyOnPrerequisites, type PMQueueItem } from './pm-queue';
import { nextLine } from './readable-blocker';
import { ticketProgress } from './timeline/ticket-progress';
import { transitionKey, useTransitions } from './timeline/use-transitions';
import { announcedJiraCause, queueRowAnnouncement, queueRowSignature } from './jira-stop-announcement';

type OpenFocus = {identity: string; scroll: HTMLElement | null; top: number};

function OpenTicketButton({identity, projectName, focusToRestore, ...events}: {
    identity: string;
    projectName: string;
    focusToRestore: RefObject<OpenFocus | null>;
} & Pick<ComponentProps<typeof Button>, 'onClick' | 'onFocus'>) {
    const ref = useRef<HTMLButtonElement>(null);
    useLayoutEffect(() => {
        const button = ref.current;
        const saved = focusToRestore.current;
        if (saved?.identity === identity && document.activeElement === document.body) {
            button?.focus({preventScroll: true});
            if (saved.scroll) saved.scroll.scrollTop = saved.top;
        }
        // Cleanup runs before React removes the focused button from its old group.
        return () => {
            if (!button || document.activeElement !== button) return;
            const scroll = button.closest<HTMLElement>('[data-inspector-scroll]');
            focusToRestore.current = {identity, scroll, top: scroll?.scrollTop || 0};
        };
    }, [identity, focusToRestore]);
    return <Button ref={ref} className="self-start" {...events}>Open {projectName} ticket</Button>;
}

type QueueRow = PMQueueItem & {
    progress: ReturnType<typeof ticketProgress>;
    announcedCause: string;
    identity: string;
    signature: ReturnType<typeof transitionKey>;
};

function ProjectQueue({rows, snapshot, onOpen, reduced, changes, onSelect}: {
    onSelect?: OpenCase;
    rows: QueueRow[];
    snapshot: OfficeSnapshot;
    onOpen: (project: string, key: string) => void;
    reduced: boolean;
    changes: ReturnType<typeof useTransitions>;
}) {
    const {cases} = useCases();
    const { opened: reading, remember, release, clear } = useDrawerReturnRow<{group: PMQueueItem['group']; identity: string}>();
    const waiting = rows.filter(r => r.group === 'waiting');
    const dependencyOnly = waitingOnlyOnPrerequisites(waiting);
    const titles = {active:'With the team now', queued:'Queued next',
        waiting:dependencyOnly ? 'Waiting on prerequisites' : 'Waiting for the next step', stopped:'Stopped · needs follow-up'};
    const focusToRestore = useRef<OpenFocus | null>(null);
    useLayoutEffect(() => { focusToRestore.current = null; });
    return <>
        {!rows.length && <p className={mutedCopy}>No tickets in this project.</p>}
        {(['active','queued','waiting','stopped'] as const).map(group => {
            const count = rows.filter(row => row.group === group).length;
            const items = rows.filter(r => r.group === group || (reading?.group === group && reading.identity === r.identity));
            return <DrawerTopic available={items.length > 0} key={group} title={titles[group]} onOpen={clear} detail={count}><Section aria-label={titles[group]}>
                <SectionTitle className="mb-4">{titles[group]} <Count>{count}</Count></SectionTitle>
                {group === 'waiting' && dependencyOnly && <p className={mutedCopy}>These tickets are waiting on linked work. Morgan rechecks them when their prerequisites complete.</p>}
                {group === 'stopped' && <p className={mutedCopy}>These tickets are stopped, not queued for new work. Read the blocker before continuing.</p>}
                {!items.length && <p className={mutedCopy}>No tickets in this group.</p>}
                {items.map(row => {
                    const pulse = !reduced && changes.get(row.identity) === row.signature;
                    const linked = queueCase(cases,row);
                    return <div className="contents" key={row.identity} onBlur={release}><Card as="article">
                        <strong className="text-11 leading-relaxed">{row.projectName} · {row.key}</strong>
                        <Tag className="max-w-full self-start whitespace-normal!" tone={row.progress.state}>
                            <motion.span aria-hidden="true" key={row.signature + String(pulse)}
                                className="mr-1.5 inline-block size-1.5 shrink-0 rounded-full bg-current"
                                initial={pulse ? {scale:.65} : false} animate={{scale:1}} transition={{type:'spring',stiffness:440,damping:12}}/>
                            {row.progress.phase}
                        </Tag>
                        <h4 className="text-13 leading-relaxed font-semibold">{row.title}</h4>
                        {row.progress.cause === undefined ? <>
                            <p className="text-12 leading-body">{[row.progress.owner,row.progress.next].filter(Boolean).join(' · ')}</p>
                            {row.paused && <p className={mutedCopy}>Project paused · dispatch waits until resumed.</p>}
                            {row.detail !== row.progress.next && <p className="text-12 leading-relaxed">{withoutIdentifiers(row.detail)}</p>}
                        </> : <>
                            {row.detail && row.detail !== row.progress.next && <p className="text-12 leading-relaxed">{withoutIdentifiers(row.detail)}</p>}
                            <p className="text-12 leading-body">{nextLine(row.progress.owner, row.progress.next)}</p>
                            {row.paused && <p className={mutedCopy}>Project paused · dispatch waits until resumed.</p>}
                        </>}
                        <DependencyNotice keys={row.blockedBy || []} snapshot={snapshot} project={row.project} onOpen={onOpen}/>
                        {linked && onSelect && <CaseLink source="queue" item={linked} onSelect={onSelect}/>}
                        {row.prUrl && <div className="self-start text-10"><TextLink href={row.prUrl} target="_blank" rel="noreferrer">PR #{row.pr} ↗</TextLink></div>}
                        <div><OpenTicketButton identity={row.identity} projectName={row.projectName} focusToRestore={focusToRestore}
                            onFocus={event => remember({group, identity:row.identity}, event.currentTarget)}
                            onClick={event => {
                                remember({group, identity:row.identity}, event.currentTarget);
                                onOpen(row.project,row.key);
                            }}/></div>
                    </Card></div>;
                })}
            </Section></DrawerTopic>;
        })}
    </>;
}

export function PMQueue({snapshot, onOpen, reduced = true, onSelect}: {
    onSelect?: OpenCase;
    snapshot: OfficeSnapshot;
    onOpen: (project: string, key: string) => void;
    reduced?: boolean;
}) {
    const {cases,status} = useCases();
    const rows = pmQueueItems(snapshot).map(row => {
        const progress = ticketProgress(snapshot, row.project, row.key, row);
        const announcedCause = announcedJiraCause(snapshot, row, progress);
        return {...row, progress, announcedCause, identity: row.project + ':' + row.key, signature: queueRowSignature(transitionKey(progress), announcedCause)};
    });
    const active = status === 'current' ? cases.filter(item => item.state === 'active' && rows.some(row => queueCase([item],row))) : [];
    const changes = useTransitions(snapshot, new Map(rows.map(r => [r.identity,r.signature])), reduced);
    const projects = new Map<string, {name: string; rows: QueueRow[]}>();
    for (const project of snapshot.projects || []) {
        projects.set(project.id, {name: project.name, rows: []});
    }
    for (const row of rows) {
        const project = projects.get(row.project) ?? {name: row.projectName, rows: []};
        project.rows.push(row);
        projects.set(row.project, project);
    }
    const waiting = rows.filter(row => row.group === 'waiting');
    const dependencyOnly = waitingOnlyOnPrerequisites(waiting);
    const live = snapshot.liveAnchor?.connected && snapshot.liveAnchor.visible;
    const time = snapshot.liveAnchor?.serverTime || snapshot.serverTime;
    return <>
        <span role="status" aria-atomic="true" className="sr-only">{rows.filter(row => changes.get(row.identity) === row.signature)
            .map(row => queueRowAnnouncement(row, row.progress, row.announcedCause)).join('. ')}</span>
        <PanelHeader icon={<Inbox size={26}/>}>PM queue</PanelHeader>
        {snapshot.mode === 'live' && !live && <p className={mutedCopy}>Last confirmed{time &&
            <> · <time dateTime={time}>{officeTime(time)}</time></>}</p>}
        {onSelect && active.map(item => <CaseLink key={item.project+item.id} source="queue" item={item} onSelect={onSelect}/>)}
        {[...projects].sort(([, a], [, b]) => a.name.localeCompare(b.name)).map(([id, project]) =>
            <DrawerTopic available={project.rows.length > 0} key={id} title={project.name} detail={project.rows.length}>
                <ProjectQueue onSelect={onSelect} rows={project.rows} snapshot={snapshot} onOpen={onOpen} reduced={reduced} changes={changes}/>
            </DrawerTopic>
        )}
        {!rows.length ? <p className={mutedCopy}>The queue is empty.</p> :
            !rows.some(r => r.group === 'active' || r.group === 'queued') && <p className={mutedCopy}>{active.length ? 'Delivery is on hold while Overlord investigates. ' : 'Nothing can run yet: '}{waiting.length} waiting{dependencyOnly ? ' on prerequisites' : ''} · {rows.filter(r => r.group === 'stopped').length} stopped for follow-up. Work remains open.</p>}
    </>;
}
