import { describe, expect, it } from 'vitest';
import type { HarnessRequest } from '../../../src/contracts/work';
import { lessonIssueFeedback } from '../../../src/knowledge/lesson-issue-feedback';

function filing(id: string, status: HarnessRequest['status'], head = 'lesson'): HarnessRequest {
  return { id, action: 'file-lesson-issue', head, key: '', requestedAt: '', status, detail: 'GitHub could not be reached.', lane: 'operations' };
}

describe('lesson filing feedback', () => {
  it('waits for the new receipt before using durable statuses from a previous attempt', () => {
    const old = filing('previous', 'blocked');
    expect(lessonIssueFeedback([old], 'lesson', 'new')).toEqual({ pending: 'Queued to file issue…' });
    expect(lessonIssueFeedback([old, filing('new', 'queued')], 'lesson', 'new')).toEqual({ pending: 'Queued to file issue…' });
    expect(lessonIssueFeedback([old, filing('new', 'working')], 'lesson', 'new')).toEqual({ pending: 'Filing issue…' });
  });

  it('reads durable progress after remount and tracks only matching filing requests', () => {
    const requests = [filing('unrelated', 'working', 'other'), {...filing('different-action', 'blocked'), action:'decline-lesson-issue'}];
    expect(lessonIssueFeedback(requests, 'lesson')).toEqual({});
    expect(lessonIssueFeedback([...requests, filing('matching', 'working')], 'lesson')).toEqual({ pending: 'Filing issue…' });
  });

  it('omits earlier failed attempts after reopening while retaining unresolved and legacy receipts', () => {
    for (const status of ['blocked', 'interrupted'] as const) {
      const request = filing('previous', status);
      const old = { ...request, lessonRevision: 1 };
      expect(lessonIssueFeedback([old], 'lesson', undefined, 2)).toEqual({});
      expect(lessonIssueFeedback([old], 'lesson', undefined, 1)).toEqual({ error: request.detail });
      expect(lessonIssueFeedback([request], 'lesson', undefined, 2)).toEqual({ error: request.detail });
      expect(lessonIssueFeedback([old], 'lesson', 'retry', 2)).toEqual({ pending: 'Queued to file issue…' });
      expect(lessonIssueFeedback([{ ...old, status: 'working' }], 'lesson', undefined, 2)).toEqual({ pending: 'Filing issue…' });
    }
  });

  it('only reports filing progress while waiting for an issue link or a durable outcome', () => {
    expect(lessonIssueFeedback([filing('done', 'completed')], 'lesson')).toEqual({ pending: 'Waiting for the issue link…' });
    for (const status of ['blocked', 'interrupted'] as const) {
      expect(lessonIssueFeedback([filing('stopped', status)], 'lesson')).toEqual({ error: 'GitHub could not be reached.' });
    }
  });
});
