import { test, expect } from 'vitest';
import { currentServices } from '../../../src/health/service-health-view';

test('Expired Slack activity describes the last recorded delivery when refresh fails', () => {
    expect(currentServices({"checkedAt":"1970-01-01T23:59:59.000Z","context":"","services":[{"id":"slack","name":"Slack · connected app","kind":"activity","status":"connected","statusLabel":"Delivery verified","checkedAt":"1970-01-01T00:00:00.000Z","checkedLabel":"Last confirmed delivery","expiresAt":"1970-01-02T00:00:00.000Z","detail":"Within the last 24 hours, a message was confirmed through the worker’s Slack app. This records working access at that time; no separate login probe is available."}]}, undefined, 86400000)).toStrictEqual([{"id":"slack","name":"Slack · connected app","kind":"activity","status":"unknown","statusLabel":"Previously working","checkedAt":"1970-01-01T00:00:00.000Z","checkedLabel":"Last confirmed delivery","expiresAt":"1970-01-02T00:00:00.000Z","detail":"The last recorded message was confirmed through the worker’s Slack app. This records working access at that time; no separate login probe is available."}]);
});
