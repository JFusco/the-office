import { boundFormatFailure, choice, hasSingleCodedAnswer, InvalidReply, offeredReplies, type ReviewCheck } from './reply';
import type { Rejection } from './rejection';
import type { Context } from '../request';
import { retryableFormat } from './retry-format';

// Called only after a single completed native turn and matching evidence.
// Classification never returns a choice from a rejected response.
export function verifiedChoice({ provider, review, tag }: Context, result: string,
    checking: (step: ReviewCheck) => void, rejected?: (record: Rejection) => void) {
    if (!review) throw Error('Missing review');
    const tracked = review.run || review.recovery;
    try {
        const selected = choice(provider, tag, result);
        if (provider === 'claude' && tracked && !hasSingleCodedAnswer(result))
            throw new InvalidReply('review reply format');
        return selected;
    } catch (error) {
        if (!(error instanceof InvalidReply)) throw error;
        const reason = error.step;
        checking(reason);
        const expected = offeredReplies(provider, tag);
        if (provider === 'claude') {
            if (!rejected) throw error;
            rejected({ review, expected, reason, answer: result });
        }
        if (!tracked) throw error;
        if (reason === 'review reply format') {
            if (review.recovery && retryableFormat(provider, tag, result))
                return review.recovery.attempt === 'first' ? 'format-retryable' : 'format-invalid';
            if (provider === 'claude' && boundFormatFailure(tag, result, expected)) return 'format-invalid';
        }
        return { unverified: reason };
    }
}
