# Preview deployment backups

From the checkout configured for the Office data root, run `pnpm office backup-preview`. The command reads local metadata and directory entries. It never opens SQLite, calls a provider, moves a file or takes a deployment lock. Write redirected output outside the backups directory.

`sets` records operation time, inventory SHA-256, per-database declared checksums, recovery dependencies, calendar reasons and exclusions. `logicalBytes` sums inventoried database and recovery file lengths in complete sets. The count excludes metadata, incomplete sets, manual directories, external evidence and archives. It does not predict physical space reclaimed on APFS.

Policy 1 keeps the newest five successful deployments plus the most recent successful set per calendar day, Monday-based week and month in the current and preceding 29 days, 11 weeks and 11 months in New York. It also keeps the active release, future timestamps, deployments without a matching success receipt, both sides of membership or schema changes, and the last successful example of each layout. The last rule covers a project retired during a failed deployment.

`needs-review` means a set falls outside those rules. `reviewBytes` is the ceiling before exclusions. All legacy sets lack restore proof. Version 2 copies may also have missing dependencies. A same-size change in database contents requires a separate hash and restore check. Unknown entries are excluded. A deployment lock, STOP, incomplete set or missing active receipt puts the preview on hold.

`previewSha256` identifies the reported metadata and policy. It never authorizes cleanup. Every item remains excluded, with `eligibleBytes` fixed at zero. Before any move, verify a restore in isolation, resolve dependencies on incidents and deployments, and obtain operator review of the exact list and policy. Recheck under exclusive ownership and skip any changed or held item. This preview includes no removal command.
