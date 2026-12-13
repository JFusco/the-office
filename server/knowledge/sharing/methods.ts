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
export const range: RegisteredMethod = {
    registered: { family:'comparison-evidence', version:'1' },
    stage: 'github-implement', purpose: 'implement',
    when: 'When citing a linear upstream revision window for implementation.',
    statement: 'Declare the comparison URL with both full commit IDs and retain the complete provider comparison for review.',
    check: 'Check the merge base and every parent through the named head. Verify publisher identity separately before drawing conclusions.',
};

export const handoff: RegisteredMethod = {
    registered: { family:'comparison-handoff', version:'1' },
    stage: 'github-implement', purpose: 'implement',
    when: 'When handing comparison files to technical review from the implementation stage.',
    statement: 'Save each comparison in the assigned output directory and supply its producer, path and content digest.',
    check: 'Rehash the saved files against every declared digest. Report any missing or changed input before requesting review.',
};

export const validation: RegisteredMethod = {
    registered: { family:'candidate-validation', version:'1' },
    stage:'github-validate', purpose:'validate',
    when:'When reporting configured checks on a reviewed candidate.',
    statement:'Retain the complete command manifest and output of each required check on the same candidate.',
    check:'Match all configured commands, successful exits and retained logs to the unchanged reviewed head.',
};
export const recovery: RegisteredMethod = {
    registered: { family:'validation-recovery', version:'1' },
    stage:'validation-readback', purpose:'validate',
    when:'When a completed validation stopped during transport.',
    statement:'Use the authorized independent read-back of the original checkpoint and check outputs.',
    check:'Verify the original stop, unchanged head, retained bytes and independent reader receipt before accepting recovery.',
};
export const deliveryMethods = [handoff, range, validation, recovery];
export const methods = [wikiRepair, ...deliveryMethods];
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
