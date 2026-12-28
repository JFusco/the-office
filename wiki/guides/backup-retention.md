# Preview deployment backups

From the checkout configured for the Office data root, run `pnpm office backup-preview`. The command reads local metadata and directory entries. It never opens SQLite, calls a provider, moves a file or takes a deployment lock. Write redirected output outside the backups directory.

`sets` records operation time, inventory SHA-256, per-database declared checksums, recovery dependencies, calendar reasons and exclusions. `logicalBytes` sums inventoried database and recovery file lengths in complete sets. The count excludes metadata, incomplete sets, manual directories, external evidence and archives. It does not predict physical space reclaimed on APFS.

Policy 1 keeps the newest five successful deployments plus the most recent successful set per calendar day, Monday-based week and month in the current and preceding 29 days, 11 weeks and 11 months in New York. It also keeps the active release, future timestamps, deployments without a matching success receipt, both sides of membership or schema changes, and the last successful example of each layout. The last rule covers a project retired during a failed deployment.

`needs-review` means a set falls outside those rules. `reviewBytes` is the ceiling before exclusions. All legacy sets lack restore proof. Version 2 copies may also have missing dependencies. A same-size change in database contents requires a separate hash and restore check. Unknown entries are excluded. A deployment lock, STOP, incomplete set or missing active receipt puts the preview on hold.

`previewSha256` identifies the reported metadata and policy. It never authorizes cleanup. Every item remains excluded, with `eligibleBytes` fixed at zero. Before any move, verify a restore in isolation, resolve dependencies on incidents and deployments, and obtain operator review of the exact list and policy. Recheck under exclusive ownership and skip any changed or held item. This preview includes no removal command.

## Review the first cleanup

Run `pnpm office backup-review` locally and save the JSON outside the backup directory. It takes no action on backups. It can be slower than the preview because it reads the incident and controller ledgers and tests isolated restores. It reports operation IDs, sizes and digests without including the database paths or incident text.

Review `holds` first. Missing deployment or incident evidence stops the review. An incident reference, controller work or rollback protects its affected operation. Each candidate must have a completed deployment, its own verified restore and a newer protected restore with the same project and private database layout. The first verified example remains protected even if several newer backups fail verification. Old inventories and relocated sets stay in place.

Joe must approve the exact review list and policy before the first cleanup. Keep the approved `reviewSha256` separately from the saved JSON. The digest identifies that review and cannot grant approval by itself. The guard checks the supplied digest, policy and data root, then intersects the approved pairs of targets and retained copies with a fresh local review. New entries, changed receipts and altered recovery evidence cannot inherit approval. This review command does not move or remove anything.

## Rotate a reviewed list

Joe must approve the saved review and its policy before the first cleanup. Keep his approved digest independently. Reading a digest from a file and automatically feeding it back into the command bypasses human review. No schedule or unattended cleanup is enabled.

1. Confirm the intended Office data root and check for any outstanding receipt in `backup-rotation/pending.json`.
2. Only after approval, run `pnpm office backup-rotate --review FILE --approved-sha256 DIGEST`. Supply the saved review and the digest Joe approved. The command takes the deployment lock, regenerates the review, and can only narrow the decision. A hold or a failure to verify any remaining pair stops the operation.
3. The command writes its pending receipt before staging directories under `backup-rotation/`. It checks each staged copy and its protected survivor before removal. **Removal is irreversible once the files are unlinked.** A failure before removal restores the staged copies. The command never recursively deletes a directory or removes an unlisted file.
4. Inspect `backup-rotation/DIGEST.json` for the operation IDs, retained proofs and outcome. A repeated approval cannot remove another set. A `restored` or `partial` receipt ends that approval, so the same digest only returns the stored receipt and a new cleanup requires a fresh `backup-review` and a different digest separately approved by Joe. A changed policy needs a fresh review.

After interruption, stop other cleanup attempts. Check the pending receipt, deployment lock and staged files. Use `pnpm office backup-recover` to undo outstanding moves. Recovery never resumes removal. A completed deletion stays recorded. A conflicting destination or an interrupted deletion remains pending for manual inspection. Preserve both copies and the receipt. A `partial` receipt lists the completed removals and what was restored. Recheck restored material with the isolated restore drill.

## Storage on macOS

A deployment controller that includes this change tries filesystem compression on staged SQLite
copies of at least 1 MiB. It uses macOS `ditto` with cloning disabled, one file at a time, with
eight seconds shared across commands. The volume needs room for the temporary copy and 64 MiB of
headroom. The controller replaces a staged file only when the copy takes fewer blocks with the
same permissions, owner, length and SHA-256. A failed command or unsupported volume leaves the
ordinary SQLite backup available. A failed scratch cleanup stops publication of the incomplete set.

The [controller pin](deployment.md) determines when deployments pick this up. No migration or
special restore tool is needed. Use `du -sk` to check allocated blocks in KiB. Inventory sizes and
retention reviews continue to report logical bytes. This operation leaves the retention policy,
prior backup sets and approval procedure unchanged.
