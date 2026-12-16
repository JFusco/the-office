import type { Feature } from '../contracts/features';
import { DrawerRow } from '../office/drawer/DrawerTopic';
import { PanelHeader } from '../ui/PanelHeader';
import { FileText } from '../ui/icons';
import { mutedCopy } from '../ui';
import { pendingRounds } from './questions/pending-round';

export function FeatureList({ features, onOpen }: { features: Feature[]; onOpen: (id: string) => void }) {
    return <>
        <PanelHeader icon={<FileText size={26}/>}>Features</PanelHeader>
        {features.length ? <nav aria-label="Features" className="mt-4">
            {features.map(feature => <DrawerRow key={feature.id} title={feature.title}
                detail={<>
                    <span className="block capitalize">{feature.paused ? 'Paused'
                        : feature.progression === 'private-draft' && feature.plans.at(-1)?.revision === feature.revision ? 'Private draft ready'
                        : feature.phase + ' · ' + feature.status}</span>
                    {!feature.paused && pendingRounds(feature).length > 0 && <span className="block">Decision waiting</span>}
                </>}
                onOpen={() => onOpen(feature.id)} />)}
        </nav> : <p className={mutedCopy}>No features for this project yet.</p>}
    </>;
}
