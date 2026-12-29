import type { LifecycleDiagnostic } from '../../../workers/lifecycle/contract';
import type { observedCases } from './case-results';
import { EffectUncertainError } from '../../../store/effects';
import { CommandFailure } from '../../../workers/process';
import type { Execute } from '../../board/project-graphql';
import type { Candidate } from './candidate';
import { qaProcess, type PairedControl } from './qa-process';
import { qaTestReceipt, qaTranscript, saveQACommand } from './qa-diagnostics';

interface Check extends Candidate {
    cases: { id: string; title: string; file: string }[];
    step: 'install' | 'test'; side: 'before' | 'after';
    executable: string; packageManager: string; command: string[];
}

/** Restrict the local disposition to this sandbox invocation. No provider call or write inherits it. */
export async function qaCommand(execute: Execute, control: PairedControl, root: string, check: Check,
    sandbox: { profile: string; cwd: string; replaceEnv: Record<string, string> }, report?: {
        readCases: () => ReturnType<typeof observedCases>;
        onOutput?: (stream: 'stdout' | 'stderr', chunk: string) => void;
    }, remember?: (name: string, bytes: string) => void) {
    let pid: number | undefined, life: LifecycleDiagnostic | undefined, failure: unknown, output = '', receipt = '', passed = false;
    let failureMessage: string | undefined;
    const transcript = qaTranscript();
    try {
        output = await execute('/usr/bin/sandbox-exec', ['-p', sandbox.profile, check.executable, ...check.command], {
            cwd: sandbox.cwd, replaceEnv: sandbox.replaceEnv, timeout: 600000, signal: control.signal,
            onSpawn: id => { pid = id; control.onSpawn(id); },
            onOutput: (stream, chunk) => {
                transcript.onOutput(stream, chunk);
                report?.onOutput?.(stream, chunk);
            }, onLifecycle: value => { life = value; },
        });
        passed = true;
    } catch (error) {
        if (error instanceof EffectUncertainError) throw error;
        // No local exit or lifecycle to account for a dispatched writer. Keep its original uncertainty.
        if (error instanceof CommandFailure && !pid) {
            if (!error.dispatched) control.onLaunchRefused(error);
            else if (error.category === 'uncertain-effect' && !error.nativeExitCode) throw error;
        }
        failure = error;
        // The captured streams retain the context that clipped exit messages can lose.
        if (!(error instanceof CommandFailure && error.messageFromOutput))
            failureMessage = error instanceof Error ? error.message : String(error);
    }
    const process = qaProcess(pid, life, failure, passed);
    let observed: ReturnType<typeof observedCases> | undefined;
    if (process.outcome === 'passed' && check.step === 'test') {
        // A failing sibling vetoes the pair. Only native reporter evidence can establish either selected leaf.
        if (output.split('\n').some(line => /^\s*not ok \d+\b/.test(line) && !/ # todo(?:\s|$)/i.test(line)))
            process.outcome = 'failed';
        else {
            try { observed = report?.readCases(); }
            catch (error) { failureMessage = error instanceof Error ? error.message : 'Could not read native test results'; }
            if (!observed) process.outcome = 'incomplete';
            else receipt = qaTestReceipt(output, check.cases.map(c => c.title));
        }
    }
    saveQACommand(root, { ...check, ...process, ...transcript.output(output), failureMessage }, remember);
    return { output: receipt, observed };
}
