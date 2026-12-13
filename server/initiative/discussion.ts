import { z } from 'zod';
import { isDeepStrictEqual } from 'node:util';
import type { Inquiry, Contribution, Team, InitiativeControl } from '../../src/contracts/initiative';
import { EMPLOYEE_IDS, type Role } from '../../src/shared';
import { unresolved } from './trial';
import { possibleOverlap } from '../knowledge/recommendation-match';

const role = z.enum(EMPLOYEE_IDS as [Role, ...Role[]]);
const text = z.string().trim().min(1).max(700);
export const contribution = z.object({
    question: text, text: z.string().trim().min(1).max(1800),
    evidence: z.array(z.string().trim().min(1).max(250)).max(6),
    invite: z.array(role).max(3), verdict: z.enum(['support','challenge','uncertain','no-change']),
    followUp: text.nullable(), assignee: role.nullable(),
    proposal: z.object({
        category: z.enum(['documentation','tests','bug','goal','learning','product']),
        change: text, benefit: text, alternative: text, risk: text, reproduction: text,
        criteria: z.array(text).min(1).max(5), paths: z.array(z.string().min(1).max(200)).max(8),
    }).strict().nullable(),
}).strict();
export type Answer = z.infer<typeof contribution>;

/** Literal choices keep file explanations in the message and the evidence field machine-readable. */
export function contributionFor(references: ReadonlySet<string>) {
    const choices = [...references].filter(ref=>ref.length > 0 && ref.length <= 250);
    const evidence = choices.length ? z.array(z.enum(choices)).max(6) : z.array(z.string()).max(0);
    return contribution.extend({evidence});
}

const assessor = (q: Inquiry) => (['lead','qa','developer'] as const).find(r => !q.participants.includes(r));
export function speaker(item: Inquiry): Role {
    const peers = item.participants.filter(r => r !== item.owner);
    switch (item.phase) {
        case 'prepare': return peers.find(r => !item.posts.some(p => p.author === r && p.phase === 'prepare'))!;
        case 'discuss': return peers.sort((a,b) => Number(unresolved(item,b)) - Number(unresolved(item,a))).find(r => !item.posts.some(p => p.author === r && p.phase === 'discuss')) ?? item.owner;
        case 'assess': return assessor(item)!;
        case 'prioritize': return item.posts.some(p => p.phase === 'prioritize' && p.author === 'pm') ? 'cto' : 'pm';
        default: return item.owner;
    }
}

function finish(item: Inquiry, outcome: Inquiry['state'], decision: string) {
    item.state = outcome; item.phase = 'done'; item.decision = decision;
    if (item.meetingAt) item.endedAt ??= item.updated;
    item.changes.push({ at: item.updated, text: decision });
}

/** Author, phase and time are assigned by the harness. Only the initiator can draft a change. */
export function acceptTurn(team: Team, item: Inquiry, answer: Answer, at: string, control: InitiativeControl) {
    if (item.phase === 'done') throw Error('Discussion already ended');
    const author = speaker(item);
    const post: Contribution = { author, phase: item.phase, at, text: answer.text, verdict: answer.verdict, evidence: answer.evidence };
    item.posts.push(post); item.updated = at;
    delete item.error; delete item.retryAt; item.failures = 0;
    if (item.phase === 'investigate') {
        item.question = answer.question;
        if (!answer.evidence.length || answer.verdict === 'no-change') return finish(item, 'no-change', answer.text);
        const participants = [...new Set([author, ...answer.invite])];
        if (participants.length > 1 && control.used.meetings >= control.limits.meetings)
            return finish(item,'deferred','Meeting budget reached. No decision was taken.');
        if (participants.length > 1) {
            control.used.meetings++;
            item.participants = participants; item.meetingAt = at; item.phase = 'prepare'; return;
        }
    }
    if (item.phase === 'prepare') {
        if (item.posts.filter(p => p.phase === 'prepare').length === item.participants.length - 1) item.phase = 'discuss';
        return;
    }
    if (item.phase === 'discuss') {
        if (item.posts.filter(p => p.phase === 'discuss').length >= Math.min(2, item.participants.length - 1)) item.phase = 'decide';
        return;
    }
    if (item.phase === 'assess') {
        if (answer.verdict !== 'support' || !answer.evidence.length)
            return finish(item, answer.verdict === 'no-change' ? 'declined' : 'deferred', answer.text);
        item.phase = 'prioritize'; return;
    }
    if (item.phase === 'prioritize') {
        if (answer.verdict !== 'support' || !answer.evidence.length)
            return finish(item, answer.verdict === 'no-change' ? 'declined' : 'deferred', answer.text);
        if (author === 'cto') {
            const dissent = item.participants.some(r=>unresolved(item,r));
            finish(item,dissent || ['pm','cto','lead','qa'].includes(item.owner) || item.posts.some(p=>p.author==='owner') ? 'deferred' : 'accepted',answer.text);
        }
        return;
    }
    if (item.meetingAt) item.endedAt = at;
    item.assignee = answer.assignee ?? author;
    item.followUp = answer.followUp ?? undefined;
    if (!answer.proposal || !answer.evidence.length || answer.verdict !== 'support')
        return finish(item, answer.verdict === 'no-change' ? 'no-change' : 'deferred', answer.text);
    const related = team.inquiries.filter(other => other !== item &&
        (other.question === item.question || possibleOverlap(item.question,other.question)) &&
        answer.evidence.some(ref => other.posts.some(p => p.evidence.includes(ref))));
    const duplicate = related.find(other => other.base === item.base && other.question === item.question &&
        isDeepStrictEqual(other.proposal,answer.proposal) &&
        answer.evidence.every(ref => other.posts.some(p => p.evidence.includes(ref))));
    if (duplicate) return finish(item,'declined','Already investigated. ' + duplicate.question);
    if (related.length) item.changes.push({at,text:'Compare with the earlier investigation: ' + related[0].question});
    item.proposal = answer.proposal;
    if (!assessor(item)) return finish(item,'deferred','An independent technical assessor is unavailable.');
    item.phase = 'assess'; item.state = 'proposed';
}
