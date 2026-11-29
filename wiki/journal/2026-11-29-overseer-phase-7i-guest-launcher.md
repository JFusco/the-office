---
topics: [releases-and-incidents]
plans: [2026-11-29-overseer-phase-7i-guest-launcher-and-scratch-disk-fb4b4c5638.md]
issue: 'https://github.com/jfusco/the-office/issues/794'
issues:
  [
    'https://github.com/jfusco/the-office/issues/794',
    'https://github.com/jfusco/the-office/issues/690',
  ]
---

# Overseer phase 7i: guest launcher and scratch disk

Phase 7i ([issue #794](https://github.com/JFusco/the-office/issues/794), part of [#690](https://github.com/JFusco/the-office/issues/690)) is draft 5's slice 3 of 7 for the per-run Linux VM backend Joe approved. It adds the program that starts a guest with exactly the approved devices, the guest's disposable scratch disk, and the host side that runs one attempt and settles it. No guest OS exists yet, so nothing boots. The dispatch gate stays closed, and both readers stay disabled.

**Why.** Slices 1 and 2 defined what a guest is bound to and its two channels. Nothing yet created a guest with only those devices, enforced its deadline and kill, or gave it a disk it could write without touching the host.

What it adds:

- **The guest launcher** (`server/overseer/guest/launcher/`). This is a Swift binary on Apple's Virtualization framework. "Launcher" alone still means the runner's launchd launcher.
  - It reads one strict JSON description on stdin, and checks that its working directory is the run's allocation.
  - It opens every input without following links, and refuses any alias of the packet or scratch disk by device and inode. That check runs before any role check, so a hard link is named as an alias.
  - It measures the inputs, builds the configuration, and reads every device list back against the description before validating.
  - `check` prints that inventory. `run` consumes a single-use hand-off and starts one guest under a deadline, with signals and one destructive stop.
- **The build** (`scripts/build-guest-launcher.mjs`). It ad-hoc signs with the hardened runtime and exactly the virtualization entitlement, and publishes by an exclusive hard link outside the repository. The identity records the published file's digest.
- **The scratch disk** (`scratch-disk.ts`): a sparse 256 MiB file at `0600`, created exclusively for each run and rechecked by inode at hand-off.
- **One attempt** (`launch-description.ts`, `launcher-run.ts`, `vm-service.ts`).
  - The description builder accepts only a read-only root. It refuses a boot path that is an allocation file, and refuses a console on the verdict port.
  - The attempt is bounded by an absolute deadline, checks the launcher's digest, and runs it with an empty environment.
  - It settles once, on the join of the launcher's exit, an orderly end of its output, and the VM service observation.
- **The VM service observer.** It identifies the framework's XPC service by PID, start time, UID and exact path, and never signals it.
  - On this Mac, `ps`'s `comm` is a process's argv[0], so each phase checks its listing against its own `/bin/sleep` control, spawned by absolute path.
  - A service row that names the service other than by its exact path, or by `ps`'s parenthesized accounting name, makes the observation unknown.

**Measured on this Mac** (macOS 15.3.1, synthetic inputs, the approved host step):

- **Scratch allocation:** 268,435,456 logical bytes and zero initially allocated 512-byte blocks
  (`st_blocks = 0`) on APFS (`/System/Volumes/Data`). The disposable allocation and designated
  runner root shared `st_dev = 16777233`. The disposable directory was removed after measurement.
  A second measurement outside the review's sandbox, in a new private folder on `/dev/disk3s5`,
  found the same values with a preferred I/O size (`st_blksize`) of 4,096, and removed its folder. The live runner root
  was only read with `stat`.
- **Fixture interruption (FIND-001):** the `--measure` path was run against a stub launcher. Both its
  verbs drain stdin; `check` then prints `{}` and exits, and `run` execs `/bin/sleep 600`. There is no VM. SIGTERM went only to the fixture's own process.
  - It reported `interruptedBy: SIGTERM`, and an `interrupted` attempt whose launcher was sent
    SIGTERM and exited with it.
  - No stub child was left, and the fixture removed its folder.
- **Builds:** two builds were both `adhoc,runtime` and verified strictly, with exactly the one entitlement. They are not byte-identical (`953d0948…` and `81730d1d…`), so the identity binds to the published digest.
- **Self-test:** 38 cases each gave their named first fault. Nested virtualization was skipped, because it is unsupported here.
- **`check`:** it passed against the real producers at both packet bounds. Every refusal and all seven alias diagnostics were exact.
- **Start attempts:** they failed fast (exit 73), so **Running-state teardown is unmeasured** and carried to the slice 4 and slice 6 batteries. The VM service was never visible, and every observation was clean.

**Recorded for later slices:**

- writable-clone root provenance;
- usable scratch capacity with the real image;
- console silence, trusted run-ID delivery and packet extraction at both size bounds, which need boot evidence;
- the VM service's own argv[0] and its behaviour after a launcher is killed;
- why two builds from the same sources differ.

The plan review (run `76f0bf3c`) accepted 18 findings, and all 18 passed recheck. Its two-refinement limit then stopped it with one finding open, FIND-019: the listing control had relied on the observing process's `comm`. Joe's Codex coordinator authorized one focused follow-up (run `8ebf0d33`). It resolved FIND-019 with the `/bin/sleep` control, measured on this Mac, and its five follow-on findings all passed.

The implementation review (run `79701828`) accepted 15 findings. FIND-004 was the one blocker: an exit 0 first seen after the deadline could release a payload.

- Two findings needed process-level host evidence, so Joe's Codex coordinator authorized two synthetic host checks on one shared slot: FIND-001, the fixture's interruption path, and FIND-003, the scratch disk's blocks on the runner volume.
- The Codex implementer repaired all 15. The independent recheck passed 14, with 183/183 tests, and raised nothing new.
- FIND-001 was blocked only because its process-level receipt was not in the review's packet. A separate host run supplied the fixture-interruption receipt above for this report-only check against the reviewed commit.

**Mutation check.** 150 explicit mutants across the four modules and the build script, run one at a time in a disposable copy of the worktree. Each was run against its mirrored suite and counted as killed only when an assertion failed, and the suites were green before and after. 141 are killed.

- **New cases came first.** Before the run, about twenty cases were added for guards no test could tell apart: the wire-bound boundary, a control that never starts, a foreign marker that must survive, the first latched cause winning, TERM sent once, no signal after exit, a hung observer, a held pipe across the deadline, and scratch substituted before hand-off.
- **Two seams were added for them:** stat seams for the scratch disk's owner check, and a bounded lister that can run any command.
- **Six of the original nine survivors are equivalent or unreachable:**
  - `isAbsolute` beside `resolve(value) === value`, which already refuses a relative path;
  - the device-role check, because `guestIdentity()` only returns the canonical three roles;
  - the exit term of the settlement join, because the service observation starts only after exit;
  - the signal rule, because a signal is only ever sent after a cause is latched, and that cause decides first;
  - the duplicate-exit guard, because a child emits `exit` once;
  - the TERM deferred to the `spawn` event, because Node sets the PID synchronously on a successful spawn.

**Follow-up mutation checks.** The original run recorded 141 kills and nine survivors. The review
retested three survivors by removing each guard separately. Each targeted test failed an assertion
with the mutation and passed with the guard restored:

- A packet receipt with the string size `'4096'` would pass the range and alignment checks by coercion.
- The clock can cross the deadline between the two entry reads. The entry guard keeps scratch unallocated.
- The injected spawn can abort before the listener is registered. The registration-time check still
  records interruption and sends TERM to the owned launcher.
