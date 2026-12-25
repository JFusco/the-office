import { cases, type Approach } from './cases';

export interface Review { id: string; approach: Approach }

// No free-form task, prompt, directory, settings or file arguments.
export function selection(args: string[]): Review | undefined {
    const [flag, , id, approach] = args;
    if (args.length !== 4 || flag !== '--enable-review' || !cases.includes(id) ||
        (approach !== 'native' && approach !== 'checklist')) return;
    return { id, approach };
}
