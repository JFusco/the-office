import { Button } from '../../ui';
import { Radar } from '../../ui/icons';
import { useCases } from './CaseFeed';

export function OverlordButton({expanded, disabled, open}: {expanded:boolean; disabled:boolean; open:()=>void}) {
    const {cases,status} = useCases();
    const count = cases.filter(item => item.state === 'active').length;
    const ready = status === 'current';
    return <Button compactIcon variant={expanded ? 'primary' : 'secondary'} disabled={disabled} aria-expanded={expanded}
        className="@max-[1190px]/topbar:px-2 @max-[1190px]/topbar:gap-1 max-compact:px-0"
        title="Overlord" aria-label={'Overlord · ' + (ready ? count+' in progress' : status === 'loading' ? 'Loading' : 'Status unavailable')} onClick={open}>
        <Radar size={16}/><span className="@max-[1190px]/topbar:sr-only">Overlord</span>
        <b className="rounded-4 bg-queue-count px-1 py-0.5 text-ink max-compact:sr-only">{ready ? count : '…'}</b>
    </Button>;
}
