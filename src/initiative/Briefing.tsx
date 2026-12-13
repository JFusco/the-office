import { useTeam } from './useTeam';
import { DrawerTopic } from '../office/drawer/DrawerTopic';
import { ReviewTable } from './ReviewTable';

export function Briefing({project}:{project:string}) {
    const {data} = useTeam(project);
    if (!data?.team.inquiries.length) return null;
    const {metrics,team} = data;
    const recent = team.inquiries.filter(q=>Date.now()-Date.parse(q.updated)<86400000);
    return <DrawerTopic title="While you were away" detail={recent.length}>
        <p>{recent.length} investigations updated in the last day for this project.</p>
        {recent.map(q=><p key={q.id} className="my-3 text-13"><strong>{q.question}</strong> · {q.decision || q.state}</p>)}
        <p className="my-4 text-12">To date · {metrics.accepted} accepted · {metrics.declined} declined · {metrics.verified} verified · {Math.round(metrics.duration/60000)} minutes · ${metrics.cost.toFixed(2)} estimated{metrics.unknown ? ' · '+metrics.unknown+' runs missing cost' : ''}</p>
        <ReviewTable project={project}/>
    </DrawerTopic>;
}
