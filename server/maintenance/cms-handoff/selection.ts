export const cmsHandoffAction = 'verify-cms-source-handoff';

const maximumId = BigInt(Number.MAX_SAFE_INTEGER);
const decimalId = /^[1-9][0-9]{0,15}$/;

// The wire contains only three JSON string pairs. Checking both the wire and the decoded
// keys catches duplicate members that the shared JSON parser would otherwise collapse.
const jsonString = String.raw`"(?:[^"\\\u0000-\u001f]|\\.)*"`;
const pair = jsonString + String.raw`\s*:\s*` + jsonString;
const flatCommand = new RegExp(String.raw`^\s*\{\s*` + pair + String.raw`\s*,\s*` + pair + String.raw`\s*,\s*` + pair + String.raw`\s*\}\s*$`, 'u');

export function selectedGitHubId(value: unknown): number | undefined {
    if (typeof value !== 'string' || value.trim() !== value || !decimalId.test(value) || BigInt(value) > maximumId) return;
    return Number(value);
}

export function cmsHandoffSelection(body: string, value: unknown) {
    if (!flatCommand.test(body) || !value || typeof value !== 'object' || Object.keys(value).length !== 3) return;
    const command = value as { action?: unknown; run?: unknown; attempt?: unknown };
    if (command.action !== cmsHandoffAction) return;
    const run = selectedGitHubId(command.run), attempt = selectedGitHubId(command.attempt);
    if (run && attempt) return { run, attempt };
}
