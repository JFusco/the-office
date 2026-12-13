import { harperSuggestion } from './harper';
import { EMPLOYEE_IDS, PERSONAS } from '../../src/shared';
import { talents } from '../../src/contracts/initiative';
import type { KnowledgeMap, KnowledgeNode } from '../../src/contracts/knowledge-views';
import type { Store } from '../store/store';
import { controlAt, controlFor, optionalTeam } from './records';
import { specialties } from './experience';

/** Join only records that the chosen scope may disclose. Edges use saved IDs, never text matches. */
export function addTeam(map: KnowledgeMap, store: Store, global: boolean) {
    const team = optionalTeam(store), db = controlFor(store);
    if (!team) return;
    const shared = db ? controlAt(db,store.clock.now()).specialties : [];
    const skills = global ? shared : [...specialties([team]), ...shared];
    const add = (kind: KnowledgeNode['kind'], ref: string, title: string, detail: string) => {
        const id = kind + ':' + ref;
        map.nodes.push({ kind,id,title,detail:detail.slice(0,1500),reference:ref,scope:global?'office':'project' });
        return id;
    };
    const link = (source: string, target: string, relation: string) => map.edges.push({ source,target,kind:'collaboration',relation });
    for (const role of EMPLOYEE_IDS) {
        const p = PERSONAS[role];
        const employee = add('employee',role,p.name,p.title + '\n' + p.responsibilities);
        for (const topic of new Set([...talents[role], ...skills.filter(s => s.owner === role).map(s => s.topic)])) {
            const earned = skills.find(s => s.owner === role && s.topic === topic);
            const specialty = add('specialty',role + ':' + topic,topic,earned ?
                earned.level + ' · ' + earned.count + ' verified assignments' : 'Defined responsibility');
            link(employee,specialty,earned ? 'Experience' : 'Specialty');
        }
    }
    if (global) return;
    const assignments = new Set(map.nodes.filter(n=>n.kind==='assignment').map(n=>n.id));
    for (const m of team.memories.slice().reverse()) {
        if (m.status === 'retired') continue;
        const id = add('memory',m.id,m.text.slice(0,90),[m.status,m.text,m.source,m.notes.at(-1)?.text].filter(Boolean).join('\n'));
        link('employee:' + m.owner,id,'Memory');
        if (m.assignment) {
            const assignment = 'assignment:' + m.assignment;
            if (!assignments.has(assignment)) {
                add('assignment',m.assignment,m.context,m.topic + ' · ' + m.at);
                assignments.add(assignment);
            }
            link(id,assignment,'Source assignment');
        }
        if (m.status === 'verified') link(id,'specialty:' + m.owner + ':' + m.topic,'Supports');
        if (!m.assignment) link(id,'investigation:' + m.context,'Investigation');
    }
    for (const q of team.inquiries.slice().reverse()) {
        const start = add('investigation',q.id,q.question,q.posts[0]?.text ?? 'Investigation underway');
        link('employee:' + q.owner,start,'Initiated');
        let prev = start;
        const step = (kind: KnowledgeNode['kind'], title: string, detail: string) => {
            const next = add(kind,q.id,title,detail);
            link(prev,next,'Follow the outcome'); prev = next;
        };
        if (q.meetingAt) {
            step('meeting',q.question,q.posts.map(p => (p.author === 'owner' ? 'Joe' : PERSONAS[p.author].name) + ' · ' + p.text).join('\n'));
            for (const role of q.participants) link('employee:' + role,prev,q.posts.some(p => p.author === role) ? 'Contributed' : 'Invited');
        }
        if (q.proposal) step('proposal',q.proposal.change,[q.proposal.benefit,q.proposal.risk,...q.proposal.criteria].join('\n'));
        const related = harperSuggestion(store,q);
        if (related) link(prev,'lesson:project:'+related.id,related.exact ? 'Harper suggestion' : 'Compare wording');
        if (q.decision) step('decision',q.state,q.decision);
        if (q.outcome) step('outcome','Verified result',q.outcome);
        for (const post of q.posts) for (const ref of post.evidence) {
            const lesson = store.state.knowledge?.lessons.find(l => l.id === ref);
            if (lesson) link(start,'lesson:project:' + ref,'Referenced');
        }
    }
}
