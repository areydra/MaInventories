# MaInventories — Agent Guidance

Read this before contributing. Read `guidance/ARCHITECTURE.md` for where code goes, then
`guidance/CODE_CONVENTION.md` for how to write it.

## Expo HAS CHANGED

Read the exact versioned docs at https://docs.expo.dev/versions/v56.0.0/ before writing any code.

## Project identity

MaInventories is an offline-first inventory app for a beverage distribution business
("Agen Minuman Azham"). It tracks products, purchases from suppliers (Pemasok), sales to
customers (Pelanggan), a home dashboard, PIN-gated auth, and Firebase-based IoT stock
reconciliation. Built with Expo Router, React 19, SQLite (expo-sqlite), React Compiler
enabled.

## Reading order

1. This file — identity, values, verification ritual.
2. `guidance/ARCHITECTURE.md` — folder structure, layering, where a file belongs.
3. `guidance/CODE_CONVENTION.md` — naming, component patterns, styling, React Compiler
   constraints.
4. `guidance/TESTING_CONVENTION.md` — testing pyramid, colocation convention, Detox E2E
   setup (for when a test runner is added).

## Core values

- **Scope before sharing.** Code lives screen-local (`src/screens/{name}/...`) by
  default; promote to a shared top-level folder only when a second consumer actually
  needs it.
- **No abbreviations.** Full descriptive names everywhere — theme tokens are `Color`,
  `Radius`, `Shadow`, not `C`/`R`/`S`.
- **Single responsibility across layers.** Screens display and wire only; hooks own
  state/effects/orchestration; `utils` are pure `(input) → output` with no React/expo/db
  imports; `db` is data access that delegates calculation to `utils`.
- **Composition over HOCs.** Combine logic via custom hooks and component composition.
- **React Compiler constraints are non-negotiable** (enabled and enforced at build time):
  no `try` without a `catch`; no ternary/`||`/`??`/`?.` inside a `try/catch`; extract I/O
  orchestration with branching into plain module-level helper functions.
- **Behavior-preservation discipline during refactors.** Verify identical behavior
  before claiming a mechanical change is done.

## Verification ritual — run before calling anything done

1. `npx tsc --noEmit` — no *new* errors vs. the known baseline below.
2. `yarn lint` — no new React Compiler / `exhaustive-deps` errors.
3. `npx expo export --platform ios` — confirms the module graph resolves and bundles
   with React Compiler enabled.

## Known, accepted gaps (don't "fix" these unless asked)

- No test runner configured yet. `utils` (screen-local and shared) is the designated
  future unit-test surface.
- 1 pre-existing `tsc` error in `app-tabs.web.tsx` (dead `/explore` route reference,
  Expo web boilerplate) — unrelated to the MaInven app.
- 2 pre-existing lint warnings: `usePinEntry`'s ref-during-render and `useAuth`'s
  missing-`tryAuth`-dependency — known, not blockers.

## Domain glossary (Indonesian terms in code/strings)

| Indonesian | English |
|---|---|
| Pemasok | Supplier |
| Pelanggan | Customer |
| Pembelian | Purchase |
| Penjualan | Sale |
| Produk | Product |
| Stok | Stock |
| Transaksi | Transaction |
