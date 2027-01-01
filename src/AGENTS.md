# UI and shared contracts

Apply the [root agreement](../AGENTS.md) to `src/` and its tests.

## Shared contracts

- Extend existing types at their definitions. Put new shared shapes in focused
  modules under `contracts/`. Preserve existing exports in `shared.ts` and limit
  additions there to necessary re-exports.
- Keep shared code usable in both environments. Never import `server/` at
  runtime in browser code. Keep React and browser globals out of shared
  contracts. Change the producer, readers and compatibility tests together.
- Use explicit `import type` or `export type` for type-only dependencies.
  The [architecture check](../wiki/guides/architecture-audit.md) follows
  re-exports and literal lazy imports across the browser boundary. It also
  rejects new top-level definitions in `shared.ts`.

## UI changes

- Keep `main.tsx` for startup and `office/` for the shell, inspector, settings
  and live snapshot. Derive display values in the consuming domain. Keep
  transient interaction state local. Reuse the accepted snapshot and server
  decisions instead of copying them into component state or polling again.
- Use `work/` for queues, tickets and approvals, `features/` for feature work,
  `initiative/` for team reviews, `knowledge/` for Brain and lessons, `health/`
  for service and IT status, `timing/` for clocks and `telemetry/` for costs.
  `scene/` owns the 3D office, `conversations/` team messages, `leadership/` CTO
  views and `people/` the directory. The registry lives in `contracts/people.ts`.
  Update this map when adding or moving a domain.
- Reuse `ui/` controls and `tokens/` per the [styling guide](../wiki/guides/frontend-styling.md).
  Keep `style.css` for imports and document defaults. Use named colors, complete
  Tailwind classes and native controls with accessible names and visible focus.
- Test display logic with fixtures under `tests/unit/ui/`. Check styling with
  the [UI source guard](../tests/unit/ui/ui-source-guard.test.ts). For interaction
  changes, check keyboard use and relevant loading, empty or error states.
  Run the matching synthetic scenario with `pnpm test:browser <spec>` when
  available.
