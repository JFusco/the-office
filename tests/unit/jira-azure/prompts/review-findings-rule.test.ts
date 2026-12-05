import { expect, test } from 'vitest';
import { jiraStagePrompt } from '../../../../server/jira-azure/prompts/jira-stage';
import { REVIEW_FINDINGS_RULE } from '../../../../server/jira-azure/prompts/review-findings-rule';
import { STAGE_ROLE } from '../../../../src/shared';
import { jiraStore, ticket } from '../parking/fixtures';
import type { Stage } from '../../../../src/shared';

test('both review stages are told how findings must agree with the verdict, and no other stage is', () => {
    const { store } = jiraStore(), t = ticket('Code Review');
    const prompt = (stage: Stage) => jiraStagePrompt(store, { ...t, stage }, stage, STAGE_ROLE[stage]!, '/runs/unit');
    for (const stage of ['code-review', 'repair-review'] as Stage[]) expect(prompt(stage), stage).toContain(REVIEW_FINDINGS_RULE);
    for (const stage of ['repair', 'retest', 'publish', 'implement'] as Stage[]) expect(prompt(stage), stage).not.toContain('REVIEW FINDINGS:');
});
