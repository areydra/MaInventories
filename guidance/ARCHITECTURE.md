# Project Architecture

How this codebase is organized and where new code belongs. The guiding idea is
**scope, not file type**: code lives as close as possible to the single screen
that uses it, and only graduates to a shared top-level folder when a second
consumer appears. This makes scope obvious at a glance — you always know whether
something is local to one screen or shared — which keeps search, editing, and
debugging fast.

> This document owns **structure, file organization, and layer boundaries**. For
> code-style conventions — naming, `useEffect`, prop functions, styling details,
> TypeScript, and the React Compiler constraints — see [`CODE_CONVENTION.md`](./CODE_CONVENTION.md).

## Folder layout

```
src/
  app/                  # Expo Router routes ONLY. Each file is a thin re-export.
    (tabs)/home.tsx     →  export { default } from '@/screens/home'
    (auth)/pin.tsx      →  export { default } from '@/screens/pin'
    (tabs)/_layout.tsx  #  layout files stay here (routing config)

  screens/{name}/       # everything a single screen needs, colocated
    index.tsx           #   the screen: display + wiring only
    styles.ts           #   the screen's StyleSheet
    components/          #   components used ONLY by this screen
      Thing/            #     a component with styles is a folder:
        index.tsx       #       the component
        styles.ts       #       its StyleSheet
    hooks/              #   hooks used ONLY by this screen
    utils/              #   pure logic used ONLY by this screen
    types.ts            #   (optional) screen-local types
    config.ts           #   (optional) screen-local constants

  components/           # SHARED presentational components (used by 2+ screens)
  hooks/               # SHARED hooks (used by 2+ screens)
  utils/               # SHARED pure logic (incl. logic the db layer needs)

  db/                  # data access (SQLite). One file per table/aggregate.
  services/            # external I/O (Firebase, PDF)
  store/               # cross-cutting state signals (zustand)
  constants/           # theme, formatting helpers
```

Screen folder names use their domain (`home`, `product`, `transaction`,
`contact`, `signin`, `pin`) — not necessarily the route file name.

## The layers and their rules

| Layer | Lives in | Responsibility | May import |
|---|---|---|---|
| **Route** | `app/**` | File-based routing entry. One-line re-export of a screen. | `@/screens/*` |
| **Screen** | `screens/{name}/index.tsx` | Display + wiring. Renders components, calls hooks, passes props. | components, hooks |
| **Component** | `screens/{name}/components/*` or `components/*` | Presentational. Data in via props, events out via callbacks. | components, constants, types |
| **Hook** | `screens/{name}/hooks/*` or `hooks/*` | React state, side effects, orchestration. Calls db + utils. | db, services, store, utils |
| **Utils** | `screens/{name}/utils/*` or `utils/*` | Pure functions. `(input) → output`. | nothing (types only) |
| **DB** | `db/*` | Data access + transactions. Delegates calculation to `utils`. | utils, store |
| **Service** | `services/*` | External I/O. | — |
| **Store** | `store/*` | Cross-screen signals. | — |

Data flows one direction: **screen → hook → db → SQLite**. Lower layers never
import from higher ones. In particular, **`db/` must never import from
`screens/`** — any pure logic the db layer needs lives in the shared `src/utils`.

## Hard rules

1. **A screen file only displays and wires.** No component definitions inside it,
   no business calculations, no direct create/update mutation calls. If `index.tsx`
   is growing past ~150 lines, something belongs in a component or hook.
2. **Components are presentational.** No `db`/`services` imports inside a component.
   The one allowed exception: a self-contained form/modal component may call its
   own form hook (e.g. `EditProductModal` → `useProductForm`) — the logic still
   lives in the hook file; the component just renders it.
3. **Business logic goes in hooks; pure logic goes in utils.** Rule of thumb:
   if a function does arithmetic or a decision and doesn't need `await`, it's a
   util. If it holds React state or performs I/O, it's a hook.
4. **`utils` files are pure** — no React, no `expo`, no runtime `db` imports.
   Type-only imports (`import type { Product } from '@/db/products'`) are fine.
5. **Styles live in a co-located `styles.ts`.** A component with styles is a folder —
   `Name/index.tsx` + `Name/styles.ts` (`export default StyleSheet.create(...)`, imported
   `import styles from './styles'`); a screen keeps a sibling `styles.ts`. Never inline a
   static `StyleSheet.create` in the component file, and never share one stylesheet across
   a folder. (A component with no styles, e.g. `Icons`, stays a single file.)

## Where does new code go? (decision tree)

- **A visual piece?** → a component.
  - Used by one screen → `screens/{name}/components/`
  - Used by 2+ screens → `src/components/`
- **State / effects / data fetching / a form's save flow?** → a hook.
  - One screen → `screens/{name}/hooks/`
  - 2+ screens → `src/hooks/`
- **A calculation, validation, or transformation (no React, no I/O)?** → a util.
  - One screen → `screens/{name}/utils/`
  - Needed by the db layer or 2+ screens → `src/utils/`
- **A database query or mutation?** → `src/db/`
- **A talks-to-the-outside-world call?** → `src/services/`

**Promotion rule:** start screen-local. Only move something to a top-level `src/`
folder when a second consumer actually needs it — don't promote pre-emptively.

## Adding a new screen

1. Create `src/screens/{name}/index.tsx` (default-exported component).
2. Add the route: `src/app/(group)/{route}.tsx` →
   `export { default } from '@/screens/{name}';`
3. Register it in the relevant `_layout.tsx` if it needs a tab/stack entry.
4. Add `components/`, `hooks/`, `utils/` under the screen folder as needed.

## Testability

Because `utils` are pure `(input) → output` with no React/expo/db dependencies,
they are the natural unit-test surface (COGS math, stock reconciliation, profit,
aggregation, validation). No test runner is configured yet; when one is added
(`jest-expo` + `@testing-library/react-native`), map the `@/` alias via
`moduleNameMapper` since there is no Babel config to inherit it from. See
`TESTING_CONVENTION.md` for the full testing pyramid, the colocation convention, and
Detox E2E setup once a runner is added.

## Worked example — the `transaction` screen

```
screens/transaction/
  index.tsx                     # lists transactions, opens the form modal
  styles.ts                     # the screen's StyleSheet
  types.ts                      # TxSeg, FormItem
  utils/tx.ts                   # txTotal, mergeLineItem, pickDefaultPrice,
                                #   validateTransaction, calcProfit  (all pure)
  hooks/
    usePurchases.ts             # read list
    useSales.ts                 # read list
    useTransactionForm.ts       # form state + create/update orchestration
    useQuickAddProduct.ts       # inline product-create form
  components/                   # each is a folder: index.tsx + styles.ts
    TxCard/  TxFormModal/  ItemCard/
    PickerModal/  QuickAddProductModal/  Stepper/
```

The screen renders `TxCard`s and a `TxFormModal`. `TxFormModal` calls
`useTransactionForm`, which owns all state and calls `db/purchases` / `db/sales`
for persistence and `utils/tx` for the math. Nothing computes a total or a profit
inside a component.
