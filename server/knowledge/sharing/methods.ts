import type { Lesson } from '../../../src/contracts/knowledge';
import type { CheckedMethod } from '../outcomes/observed';

export type RegisteredMethod = CheckedMethod & { registered: { family: string; version: string } };

/** Reviewed instructions only. Bump the version when the action, conditions or trusted checker changes. */
export const wikiRepair: RegisteredMethod = {
    registered: { family: 'generated-wiki-conflict', version: '1' },
    purpose: 'repair', stage: 'github-update-base',
    when: 'When the generated wiki graph and connections conflict but each parent changed different authored Markdown.',
    statement: 'Keep the authored Markdown from both parents, then regenerate both derived files with node scripts/wiki/build-graph.cjs.',
    check: 'Compare the authored files with both parents and verify node scripts/wiki/check.cjs passes on the merged result.',
};
export const methods = [wikiRepair];
const sameInstruction = (item: Lesson, method: CheckedMethod) =>
    item.statement === method.statement && item.check === method.check && item.when === method.when;

const exactPurpose = (item: Lesson, method: CheckedMethod) =>
    item.stages.length === 1 && item.stages[0] === method.purpose;

export const matchesInstruction = (item: Lesson, method: CheckedMethod) =>
    sameInstruction(item, method) && exactPurpose(item, method);

export const equivalentAdvice = (item: Lesson, method: CheckedMethod) =>
    item.tier === 'guidance' && !item.checkedMethod && !item.checkedStage &&
    !item.automatic && sameInstruction(item, method);

export const ordinaryApproval = (item: Lesson, method: CheckedMethod) =>
    item.scope === 'project' && equivalentAdvice(item, method) &&
    (item.stages.includes('any') || item.stages.includes(method.purpose));

export const currentMethod = (item: Lesson, method: RegisteredMethod) =>
    (item.scope === 'office' ? item.checkedProject === undefined : !!item.checkedProject && !item.automatic) &&
    item.checkedMethod?.family === method.registered.family && item.checkedMethod.version === method.registered.version &&
    item.checkedStage === method.stage && matchesInstruction(item, method) &&
    !item.detail && !item.paths.length && !item.repositoryInstruction && !item.validUntil && !item.implementationRef;
