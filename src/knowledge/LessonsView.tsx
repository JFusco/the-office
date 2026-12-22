import type { OfficeSnapshot } from '../shared';
import { PanelHeader } from '../ui/PanelHeader';
import { CheckCircle2 } from '../ui/icons';
import { useState } from 'react';
import { lessonsView } from './lessons-view';
import { Button, Count, eyebrow, mutedCopy, cx } from '../ui';
import { LessonsPanel, type GuidanceSection } from './LessonsPanel';

/** The Knowledge workspace's first view: Harper's curated lessons for the selected project. */
export function LessonsView({ project, snapshot, refresh }: { project: string; snapshot?: OfficeSnapshot; refresh?: () => Promise<void> }) {
    const [section, select] = useState<GuidanceSection>('Current');
    const current = snapshot?.project?.id === project ? snapshot : undefined;
    const view = lessonsView(current?.knowledge, current?.officeKnowledge);
    const sections: [GuidanceSection, number?][] = [
        ['Current', view.active.length + view.officeLessons.length],
        ['Observations', view.hypotheses.length], ['Review', view.reviewCount], ['History'], ['Settings'],
    ];
    const curator = current?.agents.find(agent => agent.id === 'knowledge')?.name || 'Harper';
    const count = sections.find(([label]) => label === section)?.[1];
    return <section aria-labelledby="lessons-heading" className={cx(
        '[&_[data-lessons-panel]>section>h3]:text-17 [&_[data-lessons-panel]>section>p]:text-14',
        '[&_[data-lesson-shape]]:text-14 [&_[data-lesson-shape]]:gap-2',
        'compact:[&_[data-lesson-shape]>div]:grid compact:[&_[data-lesson-shape]>div]:grid-cols-[8rem_minmax(0,1fr)]',
    )}>
        <PanelHeader id="lessons-heading" icon={<CheckCircle2 size={26}/>}>Project guidance</PanelHeader>
        {current ? <>
            <p className={cx(eyebrow, 'mb-2 wrap-anywhere')}>{curator} · {current.project?.name || project}</p>
            <p className={mutedCopy}>What the team has learned from work in The Office. Private reports stay in Project Memory on your Mac.</p>
            <div role="group" aria-label="Guidance sections" className="my-4 flex flex-wrap gap-control-gap">
                {sections.map(([label, count]) => <Button key={label} aria-pressed={section === label}
                    variant={section === label ? 'primary' : 'secondary'} onClick={() => select(label)}>
                    {label} {count !== undefined && <span className="text-ink"><Count>{count}</Count></span>}
                </Button>)}
            </div>
            <p role="status" className="sr-only">{count === undefined ? section : section + ' · ' + count}</p>
            <LessonsPanel titled={false} snapshot={current} refresh={refresh} guidance={{ section, view }}/>
        </> : <p role="status" className={mutedCopy}>Loading project guidance…</p>}
    </section>;
}
