import { useEffect, useState } from 'react';
import type { TeamView } from '../contracts/initiative';
import { useKnowledgeView } from '../knowledge/useKnowledgeView';
import { officeUrl } from '../shared';

export function useTeam(project: string, watch = false, preview = false) {
    const view = useKnowledgeView<TeamView>(project, preview ? 'team?preview=1' : 'team');
    const [busy,setBusy] = useState(false), [problem,setProblem] = useState('');
    useEffect(() => {
        if (!watch) return;
        const timer = setInterval(() => { if (!document.hidden && !busy) view.refresh(); },5000);
        return () => clearInterval(timer);
    },[watch,busy,view.refresh]);
    async function change(command: {action:string; [key:string]:unknown}) {
        if (busy || !view.data) return false;
        setBusy(true); setProblem('');
        try {
            const revision = command.action === 'controls' ? view.data.control.revision : view.data.team.revision;
            const r = await fetch(officeUrl('/api/knowledge/team',project), {method:'POST',headers:{'Content-Type':'application/json'},
                body: JSON.stringify({...command,revision})});
            if (!r.ok) throw Error((await r.json()).error);
            return true;
        } catch (e) { setProblem(String(e)); return false; }
        finally { setBusy(false); view.refresh(); }
    }
    return { ...view,busy,change,error:problem || view.error };
}
