import { harperSuggestion } from './harper';
import type { Store } from '../store/store';
import type { KnowledgeImprovement } from '../../src/contracts/knowledge';
import type { Team, Inquiry } from '../../src/contracts/initiative';
import { command } from '../workers/process';
import { readRepo } from '../delivery/intake/dependabot/qualify';
import { controlAt, controlFor, teamFor, save } from './records';
import { boundSource, qualifies } from './trial';
import { digest } from '../store/readback-evidence';
import { projectPolicy } from '../office/project-policy';
import { holdReason } from '../office/project-holds';
import { gitRead } from './citations';

export const initiativePolicy = 'employee-limited-v1';
export function proposalDigest(team: Team, item: Inquiry) {
    return digest([team.repository,item.id,item.grant,item.question,item.proposal,item.posts,item.base]);
}
export function permitted(store: Store, item: KnowledgeImprovement, controls = true) {
    const db = controlFor(store);
    if (!db || !item.initiative || item.origin !== 'initiative' || store.project.provider !== 'github' ||
        !projectPolicy(store.project).handsOff || item.repository !== store.project.repository ||
        item.destination !== store.project.id || controls && (store.state.paused || store.state.draining ||
            !store.state.knowledge?.enabled || controlAt(db,store.clock.now()).paused)) return false;
    const team = teamFor(store);
    const q = team.inquiries.find(q => q.improvement === item.id);
    return team.mode === 'limited' && !!team.grant && q?.grant === team.grant && q.state === 'delivery' && (item.providerId || !harperSuggestion(store,q)) &&
        proposalDigest(team,q) === item.initiative && qualifies(q) && !!q.base &&
        item.cause === q.question && item.change === q.proposal?.change && item.regression === q.proposal.reproduction &&
        digest(item.acceptance) === digest([...q.proposal.criteria,'Limit changes to ' + q.proposal.paths.join(', ')]) &&
        q.posts.every(p => p.evidence.every(ref => !holdReason(store.project,ref))) &&
        !team.inquiries.some(other => other !== q && other.state === 'delivery');
}

/** Bind the independent review and every source to one immutable base. */
export function hasSource(store: Store, q: Inquiry, git = gitRead) {
    return boundSource(q) && readEmployeeTarget(store,git) === q.base;
}

export function readEmployeeTarget(store: Store, git = gitRead) {
    try {
        const sha = git(store.project.repo,['rev-parse','--verify','refs/remotes/origin/' + store.project.target + '^{commit}']);
        if (/^[a-f0-9]{40}$/.test(sha)) return sha;
    } catch { /* An unavailable tracking ref does not establish a new base. */ }
}

export const employeeTargetChanged = 'The target changed. Reassess on the new base.';

/** A local tracking ref can lag a merge. Verify GitHub before reserving a new issue. */
export async function checkEmployeeTarget(store:Store, item:KnowledgeImprovement, execute=command) {
    const target = store.project.target, repository = store.project.repository;
    const remote = await readRepo(store,execute,'git/ref/heads/'+encodeURIComponent(target));
    const sha = remote?.object?.sha;
    if (remote?.ref !== 'refs/heads/'+target || remote.object?.type !== 'commit' || !/^[a-f0-9]{40}$/.test(sha) ||
        target !== store.project.target || repository !== store.project.repository || !permitted(store,item,false))
        throw Error('Cannot confirm the reviewed project target');
    const team = teamFor(store), q = team.inquiries.find(q=>q.improvement===item.id);
    if (!q) throw Error('Employee proposal changed');
    if (q.base === sha) return;
    store.transaction(()=>{
        q.state = 'deferred'; q.decision = employeeTargetChanged;
        item.status = 'closed'; item.detail = q.decision;
        save(store.db,team);
    });
}
