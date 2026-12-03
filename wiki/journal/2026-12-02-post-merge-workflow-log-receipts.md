---
topics: [delivery-and-recovery]
plans: [2026-12-02-prospective-workflow-log-provenance-acd7228323.md]
issues: ['https://github.com/jfusco/the-office/issues/1096']
issue: 'https://github.com/jfusco/the-office/issues/1096'
---

# Who wrote the diagnostic archive

A successful shell log read and a ZIP with matching bytes can coexist without showing
which process wrote the ZIP. For a new supported post-merge diagnosis, the Office
reserves one read of the failed run and attempt. GitHub CLI supplies the response.
The Office records the writes it observes on its own file descriptor and verifies
the named archive before the PM receives excerpts. The receipt identifies the reader
and writer separately. Sole authorship remains undetermined.

The delivery owner retains the receipt when the read fails, evidence conflicts, or
the claim changes before PM dispatch. The PM marker still belongs to the current
claim. Reconciliation reads the retained input locally and keeps an uncovered shell
write unknown. A model’s read-only label for an opaque call leaves the automatic
no-write check unresolved. Historical diagnoses keep their previous interpretation.

The plan review verified nine accepted findings. Its final recheck raised a further
authority check between the archive read and first PM dispatch. The coordinator
approved that correction for implementation and independent verification.
