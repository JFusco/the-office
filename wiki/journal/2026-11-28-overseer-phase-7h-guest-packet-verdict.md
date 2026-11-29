---
topics: [releases-and-incidents]
plans: [2026-11-28-overseer-phase-7h-guest-evidence-packet-and-verdict-frame-52f41c25d2.md]
issue: 'https://github.com/jfusco/the-office/issues/789'
issues:
  [
    'https://github.com/jfusco/the-office/issues/789',
    'https://github.com/jfusco/the-office/issues/690',
  ]
---

# Overseer phase 7h: guest evidence packet and verdict frame

Phase 7h ([issue #789](https://github.com/JFusco/the-office/issues/789), part of [#690](https://github.com/JFusco/the-office/issues/690)) is draft 5's slice 2 of 7 for the per-run Linux VM backend that Joe approved. It builds the host side of the guest's two channels. Nothing launches. The dispatch gate stays closed, and both readers stay disabled.

**Why.** A guest has no shared folder and no host stdin. So its whole input travels on a read-only packet disk, and its only result comes back as one record on its guest-to-host verdict port. That port takes no host input and carries no console output.

What it adds (`server/overseer/guest/`):

- **The packet** (`packet-contents.ts`, `packet-image.ts`).
  - **Members:** exactly the frozen evidence, checked against its identity, the verdict schema, and the input's own `opinionPrompt`. A prompt from another input, or one differing by a single byte, is refused.
  - **Format:** a POSIX ustar archive with fixed metadata and a fixed member order. Its size is exactly `2,560 + Σ 512·⌈size/512⌉`.
  - **Caps:** a member may be at most 32 MiB and the image at most 64 MiB, both inclusive and both checked before anything is allocated.
  - **Identity:** the bytes are determined by the members alone, so two reservations with the same input get identical packets.
- **The packet file** (`packet-file.ts`). `run.root/packet.img` is written once for the run's reservation.
  - The run folders are checked against the trusted layout first.
  - The file is created exclusively, without following a link, at `0400`. It is then read back through the runner's bounded reader, from the same device and inode the held descriptor wrote, and checked by digest.
  - Once the file exists, any failure spends the allocation.
- **The verdict frame** (`verdict-frame.ts`). The record is `overseer-guest-result 1 <run-id> <length> <sha256>\n<payload>\n`.
  - The header is at most 256 bytes, the payload at most 1 MiB.
  - Faults are checked by position, so every way of chunking the stream gives the same refusal, on the deciding push. The refusal reasons are a closed set of nine.
  - Only `end()` yields a payload, and only after an orderly end of file.
- **The verdict** (`guest-verdict.ts`). The payload is exactly `{ run, verdict }`, each member once, as strict UTF-8 JSON. A byte-order mark is refused. It must be for the expected run, and the verdict must pass `TriageResultSchema` with its cross-field rules. The decoder never throws.

**Recorded for later slices:**

- Packets carry no reservation ID. The launcher and init must give the guest its trusted `run.id` through an approved per-run input.
- The launcher and image slices must verify attachment and extraction at the smallest and largest permitted sizes.
- Provider session and accounting evidence belong to later qualification.

The plan review ([plan](../plans/2026-11-28-overseer-phase-7h-guest-evidence-packet-and-verdict-frame-52f41c25d2.md), run `39694ed1`) accepted 13 findings, and all 13 passed recheck. The most material:

- the prompt compared with `opinionPrompt` rather than trusted;
- caps whose image limit is actually reachable, with an exact size formula;
- refusal order fixed by byte position;
- the packet file written through the existing run-folder checks and bounded reader, and verified against the writer's own descriptor;
- the decoder refusing a byte-order mark and duplicate members.

Implementation review `af4ffc32` accepted six findings. All six were repaired and passed recheck:

- the packet file now passes Node's own `EEXIST` error through, names its path in every later failure, and returns no receipt when a close fails;
- an unknown member name is reported by its index, without converting the value;
- the guide states the evidence limit as its two exact inequalities, and gives the frame's field encodings and that console output is excluded;
- the frame tests check the refusal on the push that decides it, and the test's ustar reader requires an eleven-digit octal size.

After that review, the writer's close gained a test seam beside the write seam, so the close guard the repair added can be tested and mutated.

**Mutation check.** 70 explicit mutants across the five modules, run on the repaired source. Each ran alone against its mirrored suite and counted as killed only when an assertion failed. 66 are killed.

- **The first run left four live mutants.** Each now has a killing test:
  - the exact file mode, checked under a umask that would strip it;
  - the write-progress guard, which had timed out, checked with a bounded stall;
  - string tracking and escape handling in the decoder's separator count, checked with run strings that hold commas, closing brackets, and a comma between two escaped quotes.
- **Three new packet-file mutants are killed:** the close guard disabled, the path wrapper removed, and the writer's close skipped.
- **The four survivors are equivalent**, so no test could tell them apart:
  - the octal-width guard is unreachable, because the largest size and checksum fit their fields;
  - the checksum's trailing space is already set by the space fill;
  - the header's printable-byte check refuses only bytes that a field pattern refuses anyway, with the same reason;
  - the magic comparison repeats the prefix check made byte by byte as the header arrives.
