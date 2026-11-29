import { gzipMembers } from './gzip-members';
import { sha256 } from './package-files';
import { tarEntries } from './tar-entries';

/**
 * The single regular executable a Codex release archive holds (#803), measured on the host. The
 * archive must be one gzip member holding exactly one regular entry with the expected name, within
 * the bound. The builder guest extracts and checks it again before cosign verifies its bundle.
 */

export const CODEX_ARCHIVE_LIMITS = Object.freeze({ executableMaxBytes: 536_870_912 });

export interface ArchiveExecutable { readonly member: string; readonly bytes: Uint8Array; readonly sha256: string; readonly mode: number }

export function archiveExecutable(archive: Uint8Array, member: string): ArchiveExecutable {
    const members = gzipMembers(archive, { maxMembers: 1, maxOutputBytes: CODEX_ARCHIVE_LIMITS.executableMaxBytes + 4096 });
    const entries = tarEntries(members[0].data, { maxEntries: 1 });
    if (entries.length !== 1 || entries[0].path !== member || entries[0].type !== 'file')
        throw new Error(`the archive must hold exactly the regular file ${member}`);
    const [entry] = entries;
    if (entry.data.length > CODEX_ARCHIVE_LIMITS.executableMaxBytes) throw new Error(`${member} is over ${CODEX_ARCHIVE_LIMITS.executableMaxBytes} bytes`);
    if (!(entry.mode & 0o100)) throw new Error(`${member} is not executable`);
    return Object.freeze({ member, bytes: entry.data, sha256: sha256(entry.data), mode: entry.mode });
}
