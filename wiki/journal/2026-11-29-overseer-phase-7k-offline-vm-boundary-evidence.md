---
topics: [releases-and-incidents]
plans: [2026-11-29-overseer-phase-7k-offline-vm-boundary-and-reader-evidence-fb0c8d244a.md]
issue: 'https://github.com/jfusco/the-office/issues/808'
issues:
  [
    'https://github.com/jfusco/the-office/issues/808',
    'https://github.com/jfusco/the-office/issues/690',
  ]
---

# Overseer phase 7k: offline VM-boundary and reader evidence

Phase 7k ([issue #808](https://github.com/JFusco/the-office/issues/808), part of [#690](https://github.com/JFusco/the-office/issues/690)) is draft 5's step 5 of 7 for the per-run Linux VM backend under uniform A2. It measures what the guest boundary and each pinned reader actually do offline, with synthetic records. Both readers stay disabled, and the dispatch gate, eligibility, routing and the runtime pin keep their settings.

**Why.** Slices 1–4 built the launcher, the image and its init. Section 7.2 of draft 5 lists the guest evidence that qualification needs. Until now, none of it was tied to a requirement, and teardown by TERM and KILL was unmeasured.

**Decisions** (Codex, coordinating for Joe, 2026-11-29):

- **The plan:** plan review `e1c1c34c` accepted 17 findings, and all passed.
- **Host steps:** the approved offline step covers disposable networkless boots with synthetic records, pausing the fixture's own launcher child for the lifecycle check, and local-only version/digest and benign synthetic checks of the pinned binaries.
- **Deferred:** production model and effort choices, sign-in and real inference.
- **A surviving VM service:** a VM service that survives the launcher's KILL blocks qualification. Its evidence is kept, and the defect goes to the launcher owner.

**What it adds:**

- **A requirement map** (`server/overseer/guest/battery/`). It is a closed set of 28 observations, each with its observer, subject and exact expectations, and 24 requirement entries, each with its prior evidence, observations, and gap or scope limit.
  - A contradicted claim fails.
  - A broken control or absent field is missing.
  - A requirement is met only with complete support.
- **The battery image variant:** the battery stubs at the provider paths, and the pinned Claude and Codex executables beside them under `pinned/`.
- **A host fixture** with these parts:
  - boundary probes run inside the guest as UID 1000;
  - an image-clean scan by origin;
  - a pristine two-boot pair;
  - five teardown rows observing the same live VM service, among them a launcher paused by SIGSTOP, so the host deadline escalates through TERM to KILL;
  - holder checks and removal of each teardown allocation;
  - four exact, local-only invocations of the pinned binaries.
- **Its receipt:** one once-only, source-bound battery receipt, with a read-only check. It names the #803 receipt by its bytes.

**Development runs on this Mac** (2026-11-29, synthetic records, before the receipt):

- **Builds:** two byte-identical two-part builds. The kernel and initramfs are unchanged from #803, and the battery root is 269,037,568 bytes.
- **Scan:** 860 entries, with no host-specific path, owned credential or credential-store entry.
- **Rows:** 27 of 28 passed. They include every boundary row and the pristine pair.
  - **Readers:** both readers' settings and pinned digests, and the three version and help probes.
  - **Teardown:** TERM ended with exit 72. On KILL, the same live service was seen between TERM and KILL and was gone within the standard window.
  - **Retirement:** all five, with no other holder.
- **Codex's sandbox diagnostic** stopped with "error building bubblewrap command: Read-only file system (os error 30)", before running its command. That is what was observed. The tagged source creates a synthetic mount registry under the process temp directory. The inferred cause, not measured, is that this resolves to the read-only root. `RDR-CODEX-SANDBOX` is a stated gap (decision A), followed up in [issue #811](https://github.com/JFusco/the-office/issues/811).

**The once-only battery receipt** (`2026-11-29T18:34:21.796Z`, SHA-256 `44fee75b…`, 18 boots, bound to commit `56477e39`):

- **Results:** 25 of 28 rows passed. 13 requirements met, 0 not met and 11 gaps.
- **Device inventory and sharing** are explicit gaps for this receipt. The receipt records the guest's USB count as unknown. The probe it binds could return unknown whenever `/sys/bus/usb` was absent, and which lookup failed on that boot was not recorded. The probe was corrected afterwards, and the receipt keeps its scores.
  - Confirmation is tracked on [#690](https://github.com/JFusco/the-office/issues/690).
  - In the same run, the launcher's read-back required every USB and sharing device list to be empty before Running.

**Carried forward:**

- Confirm the guest's device-inventory and sharing observations in the next authorized offline qualification window ([#690](https://github.com/JFusco/the-office/issues/690)).

- [#811](https://github.com/JFusco/the-office/issues/811): establish the cause of Codex's read-only error in the guest, resolve it without widening host privileges or inner restrictions, and verify the pinned Codex's restrictions independently before qualification or activation.
- Production startup, effective authentication and model-command enforcement, which all need a model turn.
- Eligibility under the VM backend, and runner integration.
- The staged TUF timestamp expires at `2026-12-05T19:20:07Z`.
