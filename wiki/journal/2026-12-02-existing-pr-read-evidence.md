---
topics: [delivery-and-recovery]
plans: [2026-12-02-retain-existing-pr-reads-in-bound-implementation-results-4d3a32d056.md]
issue: 'https://github.com/jfusco/the-office/issues/1058'
issues: ['https://github.com/jfusco/the-office/issues/1058']
---

# Existing PR reads in implementation results

Two blocked workers cited a merged dependency fix. The Office interpreted each saved PR read as a publication proposal and rejected its filename before saving the implementation step. [Office issue 1058](https://github.com/JFusco/the-office/issues/1058)

An implementation worker can now cite the saved read as `pr-read`. The bound writer seals the file in its private output directory at the returned local candidate commit. The blocked step preserves the original reason and evidence. A proposal retains its `pr` kind, exact `pr.json` path and existing publication checks.

The on-disk worker fixtures cover both original filenames, changed evidence and an unchanged checkout. Quota proof fixtures cover a blocked reader and a passed implementation missing its proposal. Historical filename failures keep their original disposition.
