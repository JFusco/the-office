import type { LearningSubject,LessonReference } from './knowledge';
import type { KnowledgeReference } from './knowledge-retrieval';
export interface WorkerKnowledgeLink {
    assignmentId: string;
    resultSha256: string;
}
export interface KnowledgeCitation {
    reference: string;
    reason: string;
}

/** An accepted result cited these exact supplied/retrieved identities; semantic application stays unknown. */
export interface KnowledgeOutcome {
    id:string; eventId:string; assignmentId:string; subject:LearningSubject; stage:string; at:string; resultSha256:string;
    lessons:LessonReference[]; evidence:KnowledgeReference[];
    citations?: KnowledgeCitation[];
}

/** Project-private. An observed operation and an independent check, never inferred from a citation. */
export interface ObservedAction extends WorkerKnowledgeLink {
    id: string;
    project: string;
    subject: LearningSubject;
    stage: string;
    eventId: string;
    at: string;
    inputSha256: string;
    lesson: LessonReference;
    method: string;
    conditions: string;
    action: string;
    check: string;
    offered: boolean;
    cited: boolean;
    result: 'confirmed' | 'contradicted' | 'unknown';
    reason: string;
    source: string;
    /** Local check at acceptance. A later matching Quality observation may add a receipt. */
    delivery?: { head: string; change: string; binding?: string };
    /** Private provider and input identities, verified by a registered action checker. */
    corroboration?: {
        /** workflow is the run ID. workflowId identifies the workflow across separate runs on the same head. */
        workflowId?: number;
        repository: number; workflow: number; attempt: number; head: string; change: string;
        family: string; version: string;
        failure?: 'local' | 'shared';
    };
}
