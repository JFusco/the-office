---
topics: [releases-and-incidents]
plans: [2026-11-29-overseer-phase-7j-guest-image-init-and-build-inputs-2a8b75b728.md]
issue: 'https://github.com/jfusco/the-office/issues/803'
issues:
  [
    'https://github.com/jfusco/the-office/issues/803',
    'https://github.com/jfusco/the-office/issues/690',
  ]
---

# Overseer phase 7j: guest image, init and build inputs

Phase 7j ([issue #803](https://github.com/JFusco/the-office/issues/803), part of [#690](https://github.com/JFusco/the-office/issues/690)) is draft 5's slice 4 of 7 for the per-run Linux VM backend. It builds the reader guest that slice 3's launcher boots: a kernel, an initramfs and a read-only root, made from authenticated public inputs by a disposable, networkless builder guest. It also adds the guest's own init, supervisor and result collector. Both readers stay disabled, and the dispatch gate stays closed.

**Why.** Slices 1–3 defined what a guest is bound to, its two channels and the launcher. Nothing yet existed to boot, so console silence, the run ID handoff, packet extraction and teardown had no evidence.

**Decisions** (Codex, coordinating for Joe, 2026-11-29), recorded in the review run and the issue:

1. **The builder:** a disposable networkless Linux builder guest with a read-only Squashfs root. The verifiers run inside it: maintained `gpgv`, `cosign` and `apk-tools` from authenticated Alpine packages. The host authenticates the Alpine inputs first, with existing crypto primitives.
2. **The Claude build:** Claude Code 2.1.328 for `linux-arm64-musl`. Retrieval of exactly the enumerated public inputs was approved.
3. **The Sigstore trust root:** read-only retrieval of Sigstore's TUF metadata from its CDN, cross-checked against a newer pinned `root-signing` revision. The `c9bda74a` candidate, whose staged `trusted_root.json` was not the target its own signed metadata named, was excluded.
4. **Where the artifacts are made:** the Linux builder produces all three final artifacts. The Mac supervises two independent builds and compares them.

**What it adds:**

- **Host verifiers** for Alpine APK v2: bounded gzip-member and tar readers, the RSA signature, the signed index and each package. They bind the package's control checksum to the index, check its own signature, and match the signed data hash against its data stream.
- **The recorded inputs:** 58 objects with their roles, URLs, revisions, lengths, digests, verification and trust, admitted only by content address.
- **Layouts:** an allowlisted, link-safe tree assembler, the deterministic newc writer and the EFI-zboot kernel unwrap.
- **The builder guest:**
  - verifies with `apk verify`, `gpgv` (VALIDSIG for the pinned primary key) and cosign;
  - runs cosign's TUF client from root 13 over a loopback-only mirror inside the guest, then `verify-blob` for each Codex bundle;
  - runs the guest-side Python tests;
  - writes `kernel.Image` and `initrd.cpio` with Python ports of the host writers, and `root.squashfs` with pinned `mksquashfs`.

  It returns them through the scratch disk, with one receipt frame.
- **The reader guest:** a BusyBox early init, then a Python supervisor as PID 1. The supervisor:
  - takes the run ID from the scratch disk's new header;
  - formats scratch as ext4 and extracts the packet read-only;
  - runs the reader once through `setpriv` as UID 1000 with no capabilities;
  - kills and reaps everything else;
  - writes one frame on `hvc0` with translation off, and powers off.

**Baseline measurements on this Mac** (synthetic packets, stub providers):

- **Console silence:** Alpine's kernel has no `NULL_TTY`, yet `console=ttynull` left no console at all, and nothing reached the verdict port before a frame.
- **The verdict port:** `hvc0` resets its terminal settings on close, so the frame is written on the same descriptor that turns off translation.
- **Builds:** two builder runs gave byte-identical artifacts, and the guest's kernel and initramfs equal the host's own. Every verifier passed, and both bundles printed "Verified OK".
- **Reader rows:** all seven held:
  - Claude and Codex success, as UID 1000 with every capability set empty and `no_new_privs`;
  - a stray descendant, killed and reaped;
  - the largest packet, accepted;
  - nonzero exit and inner timeout, with no frame;
  - a host-deadline hang, stopped by the launcher itself.

**Post-repair evidence:** one once-only run produced a receipt at `2026-11-29T14:20:29Z`, and the read-only receipt check passes on it.

- **Builds:** two builds were byte-identical: `kernel.Image` `a81de310…`, `initrd.cpio` `6b196409…` and `root.squashfs` `061ec9b4…`.
- **Rows:** all eight held, including the 2,560-byte smallest packet and `claude descendant left running`. The three refused rows wrote 0 serial bytes.

**Carried forward:**

- The production image needs a reader model and effort for each provider. The pinned TUF timestamp expires at `2026-12-05T19:20:07Z`, the earliest staged expiry. Builds after expiry require refreshed pins verified under decision 3.
- TERM and KILL of a launcher that does not stop its own guest are still unmeasured.
