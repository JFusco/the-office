import { closeSync, fsyncSync, linkSync, openSync, unlinkSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ReviewCheck } from './reply';
import type { Review } from './selection';

export interface Rejection {
    review: Review;
    expected: readonly string[];
    reason: ReviewCheck;
    answer: string;
}

// Write only final text that matched both Claude events. Keep control and
// invisible characters visible even when someone reads the JSON in a terminal.
export function saveRejection(directory: string, { review, expected, reason, answer }: Rejection) {
    const data = JSON.stringify({
        case: review.id, approach: review.approach, reason, expected, answer,
    }, null, 2).replace(/[^\n -~]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));

    // Publish a complete file without replacing a prior file or following a link.
    const group = review.recovery?.study ?? review.run;
    const suffix = review.recovery ? '-' + review.recovery.attempt : '';
    const stem = group ? 'rejected-review-' + group + '-' + review.id + '-' + review.approach + suffix : 'rejected-review';
    const pending = join(directory, stem + '.pending');
    const fd = openSync(pending, 'wx', 0o600);
    try {
        try {
            writeFileSync(fd, data + '\n');
            fsyncSync(fd);
        } finally { closeSync(fd); }
        linkSync(pending, join(directory, stem + '.json'));
    } finally { unlinkSync(pending); }
}
