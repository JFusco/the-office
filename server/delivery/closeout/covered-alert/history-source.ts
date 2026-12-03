import { isDeepStrictEqual } from 'node:util';
import type { Execute } from '../../publication/original-git';
import type { HistoryPin } from './history-pin';
import { scratchHistory } from './fetch-history';
import { HistoryBudget, HistoryRefusal } from './history-budget';
import { commitPresent, localHistoryComplete, offlineGit, type HistoryGit } from './local-history';

type Pull = { number: number; merge: string; head: string };

export class HistorySource {
    readonly budget: HistoryBudget;
    private scratch?: Awaited<ReturnType<typeof scratchHistory>>;
    private sealed = false;
    private readonly readings = new Map<string, unknown>();

    constructor(execute: Execute, budget = new HistoryBudget(execute)) {
        this.budget = budget;
    }

    remember(key: string, evidence: unknown) {
        if (this.readings.has(key) && !isDeepStrictEqual(this.readings.get(key), evidence))
            throw new HistoryRefusal('The covering pull or landing evidence changed during verification.');
        this.readings.set(key, structuredClone(evidence));
    }

    seal() { this.sealed = true; }

    async git(pin: HistoryPin, pull?: Pull): Promise<HistoryGit> {
        this.remember('pin', pin);
        const runLocal = offlineGit(this.budget.execute);
        const local: HistoryGit = (args, options) => runLocal('git', args, { ...options, cwd: pin.project.repo });
        const required = pull ? [pin.oid, pull.merge, pull.head] : [pin.oid];
        if (!this.scratch) {
            // Establish the root and completeness again during guards before reading from a mutable checkout.
            const complete = await localHistoryComplete(local, pin.project.repo, pin.project.repository);
            if (!complete && this.sealed)
                throw new HistoryRefusal('Local history became incomplete after the source was sealed.');
            if (complete) {
                let missing = false;
                for (const oid of new Set(required)) if (!await commitPresent(local, oid)) missing = true;
                if (!missing) return local;
            }
            if (this.sealed) throw new HistoryRefusal('A required commit is missing after the source was sealed.');
            this.scratch = await scratchHistory(this.budget, pin);
        }
        const { git } = this.scratch;
        if (!await commitPresent(git, pin.oid) || pull && !await commitPresent(git, pull.merge))
            throw new HistoryRefusal('The retained target does not hold the required landing commit.');
        if (pull && !await commitPresent(git, pull.head)) {
            if (this.sealed) throw new HistoryRefusal('The pull head is missing after the source was sealed.');
            await this.scratch.pull(pull.number, pull.head);
        }
        return git;
    }
}
