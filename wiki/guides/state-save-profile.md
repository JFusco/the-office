# SQLite save profile

The change in `redact-entries.ts` compares each serialized entry directly with its original span. It reuses the existing `redactedText` path when the writer needs JSON. This removes the extra parse and stringify of the sanitized value. The original serialized input still determines whether a save can reuse a redacted entry. The database settings, transaction, rollback and recovery rules are unchanged.

## Paired check

On December 12, 2026, a local experiment used identical inputs in one process. For each size, change one job in an isolated copy of a saved coordination object. Reuse the same pre-change entry map and raw input in both implementations. Alternate order, drop four warm-up pairs, then compare 30 pairs. Every pair had identical redacted text and redacted character count. Times below are median and 95th percentile in milliseconds.

| Jobs | Prior entry redaction | Revised entry redaction |
| ---: | ---: | ---: |
| 10 | 6.67 / 8.89 | 6.42 / 8.48 |
| 60 | 22.62 / 25.01 | 18.88 / 21.08 |
| 101 | 43.27 / 61.00 | 35.59 / 37.85 |

## Store exercise

Start each sample from a separate temporary copy of the same frozen SQLite backup with a fixed clock and learning disabled. Keep the last 10, 60 or all jobs, messages, work records, investigations, follow-ups, exposures and lookups. Prime the store and blocker reconciliation. Repeat the same observation 20 times, then change a synthetic blocked job's detail 20 times. For each iteration, reconcile the follow-ups, project delivery work without running it, and call save once. A change also invokes the follow-up's own save. Count inserted `state_parts.body` bytes with a temporary trigger. Measure elapsed time to a queued immediate callback as a proxy for loop delay. No workers or providers ran. No errors occurred.

The totals below were identical in both runs. Payload bytes exclude SQLite overhead and journal traffic.

| Jobs | Unchanged saves / bytes | Changed saves / bytes |
| ---: | ---: | ---: |
| 10 | 20 / 0 | 40 / 52,022,765 |
| 60 | 20 / 0 | 40 / 75,168,865 |
| 101 | 20 / 0 | 40 / 188,027,205 |

| Jobs | Input | Version | Follow-up ms | Projection ms | Serialization ms | Redaction ms | Loop delay ms |
| ---: | --- | --- | ---: | ---: | ---: | ---: | ---: |
| 10 | Repeat | Prior | 1.2 / 1.5 | 2.6 / 3.3 | 10.4 / 13.6 | 0.5 / 0.7 | 15.1 / 18.4 |
| 10 | Repeat | Revised | 1.5 / 2.3 | 2.7 / 3.8 | 10.7 / 14.9 | 0.9 / 1.7 | 16.5 / 20.6 |
| 10 | Changed | Prior | 75.9 / 182.8 | 3.1 / 3.5 | 22.1 / 23.6 | 13.8 / 15.3 | 90.9 / 198.0 |
| 10 | Changed | Revised | 52.3 / 77.2 | 2.9 / 7.0 | 22.5 / 24.5 | 15.8 / 19.1 | 67.7 / 104.2 |
| 60 | Repeat | Prior | 2.9 / 3.4 | 6.4 / 7.5 | 14.5 / 17.0 | 0.6 / 0.9 | 25.1 / 27.6 |
| 60 | Repeat | Revised | 3.1 / 4.5 | 6.9 / 9.4 | 15.0 / 18.3 | 1.0 / 1.5 | 26.9 / 34.4 |
| 60 | Changed | Prior | 105.9 / 279.2 | 7.2 / 7.7 | 30.6 / 38.4 | 33.5 / 35.1 | 129.4 / 302.2 |
| 60 | Changed | Revised | 86.3 / 106.7 | 6.8 / 8.4 | 31.2 / 38.8 | 31.6 / 36.1 | 112.0 / 131.7 |
| 101 | Repeat | Prior | 52.5 / 56.1 | 39.1 / 43.9 | 46.3 / 48.8 | 2.9 / 5.1 | 143.7 / 147.3 |
| 101 | Repeat | Revised | 53.5 / 68.8 | 39.8 / 48.2 | 45.6 / 55.5 | 1.5 / 5.4 | 139.0 / 175.9 |
| 101 | Changed | Prior | 312.6 / 359.1 | 39.1 / 50.8 | 95.4 / 98.7 | 98.8 / 121.3 | 404.6 / 449.8 |
| 101 | Changed | Revised | 263.4 / 285.4 | 39.1 / 49.7 | 89.5 / 92.6 | 77.2 / 81.7 | 350.5 / 379.2 |

The store runs were sequential on a shared machine. Follow-up time includes its own save, so the columns overlap. The isolated improvement in entry redaction did not translate consistently to lower event-loop delay. In particular, the repeated observations had higher tail latency at all three sizes. These samples do not establish a service-wide speedup. The store still serializes unchanged keys to detect in-place mutations.
