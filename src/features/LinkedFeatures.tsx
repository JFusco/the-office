import { useState } from 'react';
import type { Feature } from '../contracts/features';
import { DrawerRow } from '../office/drawer/DrawerTopic';
import type { OfficeSnapshot } from '../shared';
import { Button, fieldLabel, inputField, mutedCopy, Select, selectField } from '../ui';
import type { SendFeatureAction } from './FeatureWorkspace';

export function LinkedFeatures({ feature, projects, disabled, send, onOpen }: {
    feature: Feature;
    projects: OfficeSnapshot['projects'];
    disabled: boolean;
    send: SendFeatureAction;
    onOpen: (project: string, id: string) => void;
}) {
    const [project, setProject] = useState(feature.projectId);
    const [id, setId] = useState('');
    return <div className="space-y-section-gap text-13 leading-body">
        <p className={mutedCopy}>Each feature keeps its own project, approval and delivery.</p>
        {!!feature.links?.length && <nav aria-label="Linked features">
            {feature.links.map(link => <DrawerRow title={link.title} key={link.projectId + ':' + link.id}
                detail={projects?.find(item => item.id === link.projectId)?.name || link.projectId}
                onOpen={() => onOpen(link.projectId, link.id)}/>)}
        </nav>}
        <form className="grid gap-3" onSubmit={async event => {
            event.preventDefault();
            if (await send('link', { projectId: project, featureId: id.trim() })) setId('');
        }}>
            <label className={fieldLabel}>Owning project
                <Select className={selectField} value={project} disabled={disabled} onChange={event => setProject(event.target.value)}>
                    {projects?.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
                </Select>
            </label>
            <label className={fieldLabel}>Feature ID
                <input className={inputField} required value={id} disabled={disabled} onChange={event => setId(event.target.value)}/>
            </label>
            <div><Button type="submit" disabled={disabled || !id.trim()}>Link feature</Button></div>
        </form>
        <p className={mutedCopy}>This feature ID is <span className="select-all">{feature.id}</span>.</p>
    </div>;
}
