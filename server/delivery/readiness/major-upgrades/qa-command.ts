import type { LifecycleDiagnostic } from '../../../workers/lifecycle/contract';
import { redactEvidence } from '../../../incidents/redact-evidence';
import { EffectUncertainError } from '../../../store/effects';
import { CommandFailure } from '../../../workers/process';
import type { Execute } from '../../board/project-graphql';
import type { Candidate } from './candidate';
import { qaProcess, type PairedControl } from './qa-process';
import { passingCaseLines, qaTestReceipt, qaTranscript, saveQACommand } from './qa-diagnostics';

interface Check extends Candidate {
    cases: { id: string; title: string; file: string }[];
    step: 'install' | 'test'; side: 'before' | 'after';
    executable: string; packageManager: string; command: string[];
}

function verifyCases(output: string, titles: string[]) {
    const lines = output.split('\n');
    if (lines.some(line => /^\s*not ok \d+\b/.test(line) && !/ # todo(?:\s|$)/i.test(line))) return 'failed';
    return passingCaseLines(lines, titles).every(index => index >= 0) ? 'passed' : 'incomplete';
}

/** Restrict the local disposition to this sandbox invocation. No provider call or write inherits it. */
export async function qaCommand(execute: Execute, control: PairedControl, root: string, check: Check,
    sandbox: { profile: string; cwd: string; replaceEnv: Record<string, string> }) {
    let pid: number | undefined, life: LifecycleDiagnostic | undefined, failure: unknown, output = '', receipt = '', passed = false;
    let failureMessage: string | undefined;
    const transcript = qaTranscript();
    try {
        output = await execute('/usr/bin/sandbox-exec', ['-p', sandbox.profile, check.executable, ...check.command], {
            cwd: sandbox.cwd, replaceEnv: sandbox.replaceEnv, timeout: 600000, signal: control.signal,
            onSpawn: id => { pid = id; control.onSpawn(id); },
            onOutput: transcript.onOutput, onLifecycle: value => { life = value; },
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
    if (process.outcome === 'passed' && check.step === 'test') {
        const titles = check.cases.map(c => c.title);
        process.outcome = verifyCases(output, titles);
        // The independently reviewed receipt must still show the selected leaves after redaction and truncation.
        if (process.outcome === 'passed') {
            receipt = qaTestReceipt(output, titles);
            if (check.cases.some(c => redactEvidence(c.file) !== c.file || redactEvidence(c.title) !== c.title) ||
                verifyCases(receipt, titles) !== 'passed') process.outcome = 'incomplete';
        }
    }
    saveQACommand(root, { ...check, ...process, ...transcript.output(output), failureMessage });
    return receipt;
}
