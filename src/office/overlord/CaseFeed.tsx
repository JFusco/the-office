import { createContext, useContext, useEffect, useRef, useState } from 'react';
import type { OverlordCase } from '../../contracts/overlord-cases';

const endpoint = '/api/overlord/cases';
interface Feed {
    cases: OverlordCase[];
    status: 'loading' | 'offline' | 'current';
    saving: boolean;
    change: (item: OverlordCase) => Promise<string>;
}
export const CaseFeed = createContext<Feed>({cases: [], status: 'offline', saving: false, change: async () => 'Office unavailable.'});
export const useCases = () => useContext(CaseFeed);

async function read(response: Response): Promise<OverlordCase[]> {
    if (!response.ok) throw Error('Unavailable');
    const result = await response.json();
    if (!Array.isArray(result?.cases)) throw Error('Missing cases');
    if (!result.cases.length) return [];
    const {overlordCase} = await import('../../contracts/overlord-cases');
    return overlordCase.array().parse(result.cases);
}

/** One cross-project read for all views. A control invalidates older reads and is never retried. */
export function useCaseFeed(live:boolean): Feed {
    const [data, setData] = useState<Pick<Feed, 'cases' | 'status'>>({cases: [], status: 'loading'});
    const [saving, setSaving] = useState(false);
    const generation = useRef(0);
    const pending = useRef(false);
    useEffect(() => {
        if (!live) {
            setData(old => old.status === 'current' ? {...old,status:'offline'} : old);
            return;
        }
        if (saving) return;
        const request = ++generation.current;
        const controller = new AbortController();
        let timer: ReturnType<typeof setTimeout>;
        async function refresh() {
            if (request !== generation.current) return;
            try {
                const cases = await read(await fetch(endpoint, {cache:'no-store', redirect:'error',
                    signal:AbortSignal.any([controller.signal, AbortSignal.timeout(20000)])}));
                if (request === generation.current) setData({cases, status:'current'});
            } catch {
                if (request === generation.current) setData(old => ({...old, status:'offline'}));
            }
            if (request === generation.current) timer = setTimeout(refresh, 15000);
        }
        void refresh();
        return () => { ++generation.current; controller.abort(); clearTimeout(timer); };
    }, [live, saving]);

    async function change(item: OverlordCase) {
        if (!live || data.status !== 'current' || pending.current) return 'Wait for a current Office reading.';
        pending.current = true;
        setSaving(true);
        ++generation.current;
        const {project, id, revision, state} = item;
        try {
            const response = await fetch(endpoint, {method:'POST', redirect:'error', headers:{'Content-Type':'application/json'},
                body:JSON.stringify({project, id, revision, paused:state !== 'paused'}), signal:AbortSignal.timeout(20000)});
            if (!response.ok) setData(old => ({...old,status:'offline'}));
            if (response.status === 409) return 'The case changed. Check the latest action before trying again.';
            const cases = await read(response);
            setData({cases, status:'current'});
            return '';
        } catch {
            setData(old => ({...old,status:'offline'}));
            return 'Could not confirm the change. Check the latest case status.';
        } finally {
            pending.current = false;
            setSaving(false);
        }
    }
    return {...data, status: live ? data.status : 'offline', saving, change};
}
