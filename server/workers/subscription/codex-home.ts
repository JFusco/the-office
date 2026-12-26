import { join } from 'node:path';
import type { Context } from './request';

// Only the Codex child gets this home. Keep the installed executable,
// per-user reservation and report at their original OS locations.
export function codexHome({ home, provider, review }: Context) {
    if (!review?.recovery?.isolatedCodex) return join(home, '.codex');
    if (provider !== 'codex' || review.run !== undefined) throw Error('Unexpected isolated login');
    return join(home, '.office-codex-pilot', '.codex');
}
