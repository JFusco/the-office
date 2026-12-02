---
topics: [office-ui-and-telemetry]
issue: 'https://github.com/jfusco/the-office/issues/1011'
issues: ['https://github.com/jfusco/the-office/issues/1011']
---

# Office Brain segmented rings

The Brain overview faces forward and places notes in amber arcs sized by their domain. It keeps the original near-black graph and inspector backgrounds. The implementation was checked in the browser with the live project view's anonymized topology of 500 records and 46 saved links at desktop and phone widths.

Ring guides are decorative. Search and filters keep each loaded record at its position, and selecting a record still reveals its saved links and opens the inspector. Manual orbit and zoom remain available. The graph returns to a face-on overview when focus clears.

The graph has a single presentation. Reverting and deploying the delivery restores the earlier look without changing saved records or requiring a data migration. [Delivery issue #1011](https://github.com/JFusco/the-office/issues/1011)
