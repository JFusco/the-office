// Only synthetic data crosses this boundary. Keep the CLI session and the
// approval challenge out of the prompt. Never include the expected sum.
export function exercise(tag: string) {
    if (!/^[0-9a-f]{24}$/.test(tag)) throw Error('Invalid exercise');
    const a = 10 + Number.parseInt(tag.slice(0, 2), 16) % 90;
    const b = 10 + Number.parseInt(tag.slice(2, 4), 16) % 90;
    const prompt = [
        `Compute ${a} + ${b}. Replace SUM with the decimal sum, without spaces or leading zeros.`,
        `Return only this JSON object with that replacement: {"answer":"${tag}-SUM"}.`,
        'No Markdown. Use no tools.',
    ].join(' ');
    return {
        prompt,
        matches(result: unknown) {
            // Match exactly one field. JSON.parse alone accepts duplicate keys.
            const match = typeof result === 'string' && /^[ \t\r\n]*\{[ \t\r\n]*"answer"[ \t\r\n]*:[ \t\r\n]*"([a-f0-9]{24}-[0-9]{2,3})"[ \t\r\n]*\}[ \t\r\n]*$/.exec(result);
            return !!match && match[1] === tag + '-' + (a + b);
        },
    };
}
