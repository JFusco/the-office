import { compare } from '../../server/workers/subscription/review/compare';

// A bounded, offline report. Nothing here can invoke the manual pilot.
async function readTally() {
    if (process.argv.length !== 3 || process.argv[2] !== '--score' || process.stdin.isTTY) throw Error();
    let input = '';
    process.stdin.setEncoding('utf8');
    for await (const chunk of process.stdin) {
        input += chunk;
        if (input.length > 4096) throw Error();
    }
    return input.replace(/\r?\n$/, '').split(/\r?\n/);
}

try {
    const result = compare(await readTally());
    console.log(JSON.stringify({ source: 'unverified operator tally', ...result }, null, 2));
    if ('reason' in result) process.exitCode = 1;
} catch {
    console.error('Use --score with a bounded tally on standard input.');
    process.exitCode = 1;
}
