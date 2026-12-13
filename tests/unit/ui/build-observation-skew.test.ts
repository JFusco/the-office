import { test, expect } from 'vitest';
import { liveBuildTiming } from '../../../src/timing/live-timing';

test('A future build observation stays last confirmed as the same snapshot ticks', () => {
    expect(liveBuildTiming({"id":1,"name":"CI","status":"inProgress","result":"","commit":"","branch":"","url":"","stages":[],"startedAt":"1970-01-01T00:00:10Z","observedAt":"1970-01-01T00:01:20Z","durationMs":70000,"queueMs":0}, 60000, 21000, true)).toStrictEqual({"id":1,"name":"CI","status":"inProgress","result":"","commit":"","branch":"","url":"","stages":[],"startedAt":"1970-01-01T00:00:10Z","observedAt":"1970-01-01T00:01:20Z","durationMs":70000,"queueMs":0,"timerStatus":"last-confirmed"});
});
