import { cases, type Approach } from './cases';

export interface Review { id: string; approach: Approach; run?: string }

// No free-form task, prompt, directory, settings or file arguments.
export function selection(args: string[]): Review | undefined {
    const [flag, provider, id, approach, option, run] = args;
    if (flag !== '--enable-review' || !cases.includes(id) ||
        (approach !== 'native' && approach !== 'checklist')) return;
    if (args.length === 4) return { id, approach };
    if (args.length === 6 && provider === 'claude' && option === '--run' && /^[a-f0-9]{32}$/.test(run))
        return { id, approach, run };
}
