import { CommandFailure, processGroupAlive } from '../../../workers/process';
import { recordWorkerFailure } from '../../../workers/record-failure';
import { withHarnessWork, type HarnessControl } from '../../harness/harness-work';
import type { LifecycleDiagnostic } from '../../../workers/lifecycle/contract';
import type { LocalQAStop } from '../../../../src/contracts/work';
import type { TicketJob } from '../../../../src/shared';
import type { GitHubDelivery } from '../../pipeline/github-delivery';
import type { Store } from '../../../store/store';

export const pairedStage = 'harness-major-checks';

export interface PairedControl extends HarnessControl { onLaunchRefused: (error: CommandFailure) => void }

/** Checkpoint each sandbox command on its own harness row before invoking the runner. */
export function withPairedWork<T>(delivery: Pick<GitHubDelivery, 'store' | 'engine'>, job: Pick<TicketJob, 'id' | 'key'>,
    side: LocalQAStop['side'], step: LocalQAStop['step'], run: (control: PairedControl) => Promise<T>) {
    return withHarnessWork(delivery, job, 'qa', pairedStage + '-' + side + '-' + step, control => {
        const id = delivery.engine.agents.timing.get('qa')!.id;
        return run({ ...control, onLaunchRefused: error => recordWorkerFailure(delivery.store, id, error) });
    });
}

/** A service restart may interrupt the harness while the sandbox is still running. A new claim cannot adopt it. */
export function requirePreviousTermination(store: Store, job: string) {
    const previous = store.state.workLog?.filter(w => w.requestId === job &&
        (w.stage === pairedStage || w.stage.startsWith(pairedStage + '-'))).at(-1);
    if (!previous || previous.status === 'completed') return;
    // The old shared row may name a group from an earlier command in the pair.
    const unknownLaunch = previous.status === 'interrupted' && previous.failure?.dispatched !== false &&
        (!previous.processId || previous.stage === pairedStage);
    if (['running', 'stopping'].includes(previous.status) || unknownLaunch ||
        previous.processId && processGroupAlive(previous.processId))
        throw Error('Confirm termination of the previous local QA process group before starting another check');
}

type Outcome = LocalQAStop['outcome'] | 'passed';

/** The runner resolves only after group settlement. Its native exit code is reserved for a clean, unforced exit. */
export function qaProcess(pid: number | undefined, life: LifecycleDiagnostic | undefined, error: unknown, passed: boolean) {
    const command = error instanceof CommandFailure ? error : undefined;
    const events = life && pid === life.processGroup ? life.events : [];
    const exit = events.find(e => e.phase === 'exit'), close = events.find(e => e.phase === 'close');
    const probe = events.filter(e => e.phase === 'probe').at(-1);
    const settled = probe?.state === 'absent' && events.at(-1)?.phase === 'settled';
    const forced = events.some(e => e.phase === 'term' || e.phase === 'kill');
    const terminated = life ? settled : passed || !!command?.nativeExitCode || !pid && !command?.dispatched;
    const code = exit?.code ?? (passed ? 0 : command?.nativeExitCode ?? null);
    const signal = exit?.signal ?? null;
    const outcome = (): Outcome => {
        if (command?.code === 'surviving-subprocesses' || !terminated && probe?.state === 'alive') return 'surviving-helpers';
        if (command?.timedOut) return 'timeout';
        if (!terminated || signal || forced || command?.interrupted || command?.category === 'cancelled') return 'interrupted';
        if (passed && code === 0 && life?.outcome !== 'failed') return 'passed';
        if (code && (command?.nativeExitCode === code || close?.code === code && !close.signal && settled)) return 'failed';
        return !pid ? 'unavailable' : 'interrupted';
    };
    return { outcome: outcome(), exit: code, signal, group: pid ?? null, terminated };
}
