import { generateKeyPairSync } from 'node:crypto';
import { expect, test } from 'vitest';
import { assertAlertAssessors } from '../../../server/office/alert-assessors';
test('recognizes only one canonical Ed25519 assessor key for each configured GitHub project', () => {
    const publicKey = generateKeyPairSync('ed25519').publicKey.export({ format: 'pem', type: 'spki' }).toString();
    const projects = [{ id: 'project', provider: 'github', repository: 'org/repo' }],
        row = { project: 'project', repository: 'org/repo', assessor: 'independent', publicKey };
    expect(() => assertAlertAssessors([row], projects)).not.toThrow();
    for (const rows of [[row, row], [{ ...row, publicKey: 'not a key' }], [{ ...row, repository: 'other/repo' }]])
        expect(() => assertAlertAssessors(rows, projects)).toThrow();
});
