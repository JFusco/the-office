import { afterEach, expect, test } from 'vitest';
import { dependabotTrackerTimeline } from '../../../../../server/delivery/intake/dependency-bots/dependabot-tracker-timeline';
import { dependabotTrackerEffects } from '../../../../../server/delivery/intake/dependency-bots/dependabot-tracker-effects';
import { cleanupFakes } from '../../support/fake-github';
import { dependabotTrackerFixture, TRACKER_HEAD } from '../../support/dependabot-tracker-fixture';

afterEach(cleanupFakes);

test.each([
    ['31.776', '33', '36', true], ['31.776', '28', '36', false], ['31.776', '29', '36', true], ['31.776', '36', '36', true],
    ['31.776', '37', '38', false], ['31.776', '33', '32', false], ['31.776', '33', '41', true], ['31.776', '33', '42', false],
    ['31.000', '36', '36', true], ['31.000', '33', '41', true],
])('correlates the verified :%s write with provider seconds :%s and :%s (admit %s)', async (verified, previous, latest, expected) => {
    const f = dependabotTrackerFixture();
    f.cardReceipt.verifiedAt = f.at(verified);
    f.store.putEffect(f.cardReceipt);
    f.events[0].createdAt = f.at(previous);
    f.events[1].createdAt = f.at(latest);
    const proof = dependabotTrackerEffects(f.store, f.adoption, f.boardValue.item, TRACKER_HEAD)!;
    expect(await dependabotTrackerTimeline(f.store, f.execute, 240, ['JFusco'], f.boardValue, proof)).toBe(expected);
    expect(f.timelineQueries).toHaveLength(1);
    expect(f.timelineQueries[0]).toMatchObject({ variables: { since: f.at('28').replace('Z', '.000Z') } });
    expect(f.timelineQueries[0].query).toContain('first:100,since:$since,itemTypes:[PROJECT_V2_ITEM_STATUS_CHANGED_EVENT]');
});

test.each(['replaced item', 'archived item', 'other project', 'incomplete', 'competing move', 'newer human move', 'invalid writer', 'automated predecessor',
    'unknown automation actor', 'protected source', 'duplicate event', 'new field revision', 'late field update', 'changed assignees'])('refuses %s evidence from the timeline read', async reason => {
    const f = dependabotTrackerFixture();
    const [prior, latest] = f.events, [card] = f.finalIssue.projectItems.nodes;
    if (reason === 'replaced item') card.id = 'other-item';
    if (reason === 'archived item') card.isArchived = true;
    if (reason === 'other project') prior.project = { ...prior.project, id: 'other-board' };
    if (reason === 'incomplete') f.finalIssue.timelineItems.pageInfo.hasNextPage = true;
    if (reason === 'competing move') f.events.unshift({ ...prior, id: 'competing', createdAt: f.at('30') });
    if (reason === 'newer human move') f.events.push({ ...latest, id: 'human', createdAt: f.at('39'), actor: prior.actor });
    if (reason === 'invalid writer') prior.actor.__typename = 'Bot';
    if (reason === 'automated predecessor') prior.wasAutomated = true;
    if (reason === 'unknown automation actor') { latest.actor.databaseId = 12; latest.wasAutomated = true; }
    if (reason === 'protected source') prior.previousStatus = 'Done';
    if (reason === 'duplicate event') latest.id = prior.id;
    if (reason === 'new field revision') f.value.updatedAt = f.at('36');
    if (reason === 'late field update') { f.value.updatedAt = f.at('42'); f.boardValue.revision = JSON.stringify([f.value.id, f.value.updatedAt]); }
    if (reason === 'changed assignees') f.finalIssue.assignees.nodes[0].login = 'another-user';
    const proof = dependabotTrackerEffects(f.store, f.adoption, f.boardValue.item, TRACKER_HEAD)!;
    expect(await dependabotTrackerTimeline(f.store, f.execute, 240, ['JFusco'], f.boardValue, proof)).toBe(false);
    if (reason === 'incomplete') expect(f.timelineQueries).toHaveLength(1);
});

test.each([351, 352, undefined])('checks the saved Office App writer against GraphQL bot ID %s', async botId => {
    const f = dependabotTrackerFixture();
    f.events[0].actor = { __typename: 'Bot', login: 'office-app', databaseId: 351 };
    f.cardReceipt.writer = { ...f.cardReceipt.writer!, principal: 'app', login: 'office-app[bot]', botId };
    f.store.putEffect(f.cardReceipt);
    const proof = dependabotTrackerEffects(f.store, f.adoption, f.boardValue.item, TRACKER_HEAD)!;
    expect(await dependabotTrackerTimeline(f.store, f.execute, 240, ['JFusco'], f.boardValue, proof)).toBe(botId === 351);
});
