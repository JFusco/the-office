import { lstatSync, mkdirSync, readdirSync, realpathSync } from 'node:fs';
import { resolve, relative, isAbsolute, sep } from 'node:path';
import type { StageResult } from '../../src/shared';
import { artifact, digest, ownedPath } from '../store/readback-evidence';
import type { Store } from '../store/store';
import type { BoundWriter } from './bound-writer';

function directory(store: Store, path: string) {
    const identity = ownedPath(store,path);
    const stat = lstatSync(path);
    if (realpathSync(path) !== path || !stat.isDirectory() || stat.uid !== process.getuid?.() || (stat.mode & 0o022) !== 0)
        throw new Error('The original canonical worker-owned check directory is required');
    return digest(identity);
}

/** Only the fresh worker leaf or the existing, admitted CMS episode leaf becomes writable. */
export function checkDirectory(store: Store, job: string, worker: string, episode: string | null, opening: boolean) {
    const parent = resolve(store.dataRoot,'ticket-work',job);
    const prior = directory(store,parent);
    const outputs = resolve(parent,episode ? 'published-target-' + episode : 'writer-checks-' + worker);
    if (opening && !episode) mkdirSync(outputs,{mode:0o700});
    const outputIdentity = directory(store,outputs);
    if (prior !== directory(store,parent) || readdirSync(outputs).length)
        throw new Error('An unchanged, initially empty worker check directory is required');
    return {outputs,outputIdentity};
}

/** The evidence a seal covers: checks at the returned head and, for an implementation, its PR proposal and PR reads. */
export function sealedEvidence(stage: string, result: Partial<StageResult>) {
    return (result.evidence || []).filter(e => e.kind === 'checks' ? e.commit === result.commit :
        stage === 'implement' && (e.kind === 'pr' || e.kind === 'pr-read'));
}

/** The native completion seals full check files to the original worker's directory: each at the result head, a PR read at its own. */
export function boundCheckFiles(store: Store, binding: BoundWriter, result: Partial<StageResult>) {
    if (directory(store,binding.outputs) !== binding.outputIdentity) throw new Error('The original worker check directory changed');
    const proposal = resolve(binding.outputs, 'pr.json');
    const evidence = sealedEvidence(binding.route.stage, result);
    if (result.outcome === 'passed' && !evidence.some(e => e.kind === 'checks')) throw new Error('The bound writer must provide exact-head check output');
    return evidence.map(e => {
        if (e.kind === 'pr' && e.path !== proposal) throw new Error('The original worker PR proposal filename is required');
        const suffix = relative(binding.outputs,e.path);
        // The worker directory may be on a case-insensitive filesystem.
        if (e.kind === 'pr-read' && suffix.toLowerCase() === 'pr.json') throw new Error('Save the existing PR read separately from the worker proposal');
        // A PR read keeps the head of the pull request it read; the result still names a full head.
        if (!suffix || suffix === '..' || suffix.startsWith('..' + sep) || isAbsolute(suffix) || !/^[a-f0-9]{40}$/.test(e.commit) ||
            !/^[a-f0-9]{40}$/.test(result.commit || '') || e.kind !== 'pr-read' && e.commit !== result.commit || lstatSync(e.path).nlink !== 1)
            throw new Error('The check must be an owned file under the original worker directory at the returned head');
        return {kind:e.kind,head:e.commit,file:artifact(store,e.path)};
    });
}
