---
topics: [releases-and-incidents]
plans: [2026-11-28-overseer-phase-7g-guest-backend-selection-and-receipt-identity-782-28ea015986.md]
issue: 'https://github.com/jfusco/the-office/issues/782'
issues:
  [
    'https://github.com/jfusco/the-office/issues/782',
    'https://github.com/jfusco/the-office/issues/690',
  ]
---

# Overseer phase 7g: guest backend selection and receipt identity

Phase 7g ([issue #782](https://github.com/JFusco/the-office/issues/782), part of [#690](https://github.com/JFusco/the-office/issues/690)) is the first slice of the per-run Linux VM outer backend. It records the backend Joe approved for both readers and defines what every guest receipt is bound to. No guest runs yet. The dispatch gate stays closed, and both readers are still refused.

**The decision.** On 2026-11-28, Codex, coordinating for Joe, relayed Joe's reply "Approved!!". The decision it approved is "to use a fresh local Linux VM per reader invocation as the whole-process boundary for BOTH Phase 7 readers and to start offline work under the uniform A2 design in draft 5." Codex also required that "Both exact provider-specific inner restrictions are required." The approval covers offline engineering and synthetic guest testing. It does not cover live sign-ins, live inference, deployment, runner pin changes, the live pilot or general reader activation.

It follows from the phase 7 isolation assessment. Under srt's Seatbelt profile, launchd stayed reachable and Seatbelt did not nest on this Mac. No supported macOS change met the recorded outer requirements, and a VM moves the host boundary into the hypervisor. Under uniform A2 the VM is the outer whole-process boundary for both readers. Codex keeps its own bubblewrap read-only sandbox, and Claude keeps its restricted tool set.

What it adds (`server/overseer/guest/`):

- **The approved backend.** `linux-vm` for `claude-reader` and `codex-reader`, with the approval quoted and frozen. srt's code and its 0.0.83 pin stay as they are, and no profile selects them. `SANDBOX_STATUS` names the backend for each profile and reports `guestReceipt: 'missing'`.
- **A closed device inventory.** Exactly three devices: a read-only evidence packet disk, a writable scratch disk and a guest-to-host verdict serial port. No other role exists, so an identity with a network, share, vsock, audio, console, clipboard, USB or entropy device cannot be built.
- **The guest identity:**
  - the host's macOS build and `arm64`;
  - the launcher's path and digest;
  - the kernel's digest and its complete command line;
  - the initrd, or none;
  - the root image's digest and whether it is attached read-only or as a fresh per-run clone;
  - the CPUs and memory;
  - the inventory.

  Each reader's provider identity adds its measured guest executable and the argv and tools its reviewed builder produces. Codex's also adds the `bwrap` its invocation selects, and Claude's can never carry one.
- **Where policy is bound** (delegated engineering decision, plan finding FIND-002):
  - the outer policy is this effective VM configuration;
  - the guest-internal policy is the content of the pinned root image and initrd;
  - each reader's restrictions are its provider identity and invocation.

  There is no separate policy document. The image slice must keep the guest to these bound inputs. Any policy that can vary independently must have its bytes bound under a new receipt shape before it is used.
- **A comparison that cannot be fooled by its input.** Both sides are revalidated strictly: exact key sets, no invoked accessors, plain prototypes, recorded side first. The first fault, or the first differing field in a fixed order, is the mismatch. It never throws.

The plan review ([plan](../plans/2026-11-28-overseer-phase-7g-guest-backend-selection-and-receipt-identity-782-28ea015986.md), run `22650bd2`) accepted 11 findings, and all 11 passed recheck. The most material:

- the inventory held to exactly what the issue allows. The draft's extra `root` and `log` roles were dropped, so the root image lives only in `root`;
- what "policy" means for the guest, settled by Codex's delegated decision rather than assumed;
- a fixed order for faults and comparisons, and comparators that revalidate both sides;
- exact import closures and per-file built-ins, so a new `node:fs` or `node:child_process` import fails a test;
- an explicit mutation inventory. The phase 7e scanner finds only `if (` guards and would have missed these modules' ternaries.

**A supplemental review and three fixes.** Codex coordinating for Joe ran an independent static review of the frozen candidate: implementation review run `26e3cc09`, target `4f6d2835`. That run was kept as the baseline and never run. The supplemental static review's three findings against that target were accepted:

- **S1:** `launcher.path` accepted a filesystem root and an embedded NUL. It now must name a file.
- **S2:** array elements were collected before any value was checked, so a later structural fault could outrank an earlier bad value. Each element's descriptor and its value are now checked together, in index order, after the array's own shape.
- **S3:** classifying a caught value with `instanceof` could itself throw, for example on a thrown revoked proxy. `GuestIdentityError.fieldOf` now reads a private brand, and the comparators can no longer throw.

The phase 7 session fixed S1 and S2. A Codex writer supplied S3 and its regression test, plus a test-only fixture correction so the test reaches both constructors' first inspection. The phase 7 session applied each patch once, with its preimage and postimage verified. One report-only diff recheck covered the combined candidate.

**The focused recheck and its corrections.** One report-only diff recheck (run `42b42d7a`, target `c5116cab`) confirmed S1–S3 and that the reader gate stays closed. It raised five more findings, all accepted:

- **FIND-001 (blocker):** `readArray` re-read `length` on each pass of the loop, so an array that reported a shorter length partway through could drop a trailing argument. The length and key set are now read once, and each index must be in that set.
- **FIND-002:** the provider comparison looked up `bwrap` on a Claude identity, which reaches `Object.prototype`. Both helper projections now apply to Codex only. A Codex writer supplied this.
- **FIND-003:** `'value' in descriptor` matched through the prototype chain. Each reader now requires an own `value`.
- **FIND-004:** the `guestIdentity` comment now promises a field-bearing error only for schema faults.
- **FIND-005:** S1–S3 are attributed to the supplemental static review.

A narrow report-only recheck (run `af4890f0`, against baseline commit `11878d93`, which is byte-identical to `c5116cab` in all 19 scoped files) confirmed these corrections. It found one more blocker: an array whose `length` descriptor was shorter than its ordinary length could hide a trailing hole. `readArray` now also requires one ordinary `length` read to agree with the descriptor. It also suggested tighter regression tests and this record.

Targeted mutants for the corrections were killed:

- FIND-001: the loop bound read again, and key membership dropped, for devices and for argv;
- FIND-003: the own-`value` check, for records and for elements;
- the length descriptor's validity;
- FIND-002: both unguarded helper lookups, and the dropped path.

The `length`-key-present check is equivalent, because the engine requires an array proxy's `ownKeys` to report its own `length`.

**Mutation check.** 73 mutants on the combined candidate (`c5116cab`), each run alone against its suite, counted killed only when an assertion failed:

| Module | Mutants | Killed |
|---|---|---|
| `guest-devices.ts` | 25 | 24 |
| `guest-identity.ts` | 38 | 37 |
| `guest-receipt.ts` | 8 | 7 |
| `outer-backend.ts` | 2 | 2 |

The three survivors are equivalent:

- **Host-path check:** removing `isAbsolute` changes nothing, because `path.resolve` of a relative path is never the same string.
- **Comparison order:** removing `devices` changes nothing today, because the closed vocabulary admits exactly one valid inventory and any other is a validation fault.
- **`fieldOf`:** removing its object guard changes nothing, because `WeakMap.prototype.get` returns `undefined` for a key that is not an object, and `?? '(root)'` covers that.

Each S1–S3 fix's own regression test kills its mutant. So do the mutants that defer the visit for devices and for argv, and the one that reads `.field` off the caught value.

Taking the inventory exposed earlier gaps, which got their own tests: record-level extra keys at `host`, `kernel`, `root` and `resources`; array subclasses and prototype-swapped objects; null-prototype records; non-string paths; and accessor-specific refusals.

**What remains**, in order:

1. the packet disk and the bounded verdict reader;
2. the Virtualization framework launcher;
3. the guest image and its supply chain;
4. the guest and boundary batteries;
5. eligibility under the VM backend;
6. runner integration.

See [Guest backend (in progress)](../../docs/overseer.md#guest-backend-in-progress).
