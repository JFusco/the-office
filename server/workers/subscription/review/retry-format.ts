import type { Provider } from '../../../telemetry/subscription/boundary';
import { offeredReplies } from './reply';

// Only after native completion and rejection by the ordinary format check.
// Match whole strings. A presentation defect never supplies a choice.
export function retryableFormat(provider: Provider, tag: string, text: string) {
    if (!/^[a-f0-9]{24}$/.test(tag)) return false;
    return offeredReplies(provider, tag).some(line => provider === 'claude'
        ? text === line + '\n'
        : text === '```json\n' + line + '\n```');
}
