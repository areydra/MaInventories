# Code Convention — MaInventories

> Code standards for this React Native + Expo (TypeScript) project.

**Scope:** this document covers *code style within files*. **Project structure, file
organization, and layer boundaries live in [`ARCHITECTURE.md`](./ARCHITECTURE.md)** —
read it first for where a file belongs (`src/screens/{name}/{components,hooks,utils}`,
shared `src/{components,hooks,utils}`, `db`/`services`/`store`, the promotion rule, and
the one-directional `screen → hook → db` flow). Nothing here overrides `ARCHITECTURE.md`.

## Table of Contents

- [Naming Conventions](#naming-conventions)
- [Component Patterns](#component-patterns)
- [useEffect](#useeffect)
- [Prop Functions](#prop-functions)
- [State Management](#state-management)
- [Styling](#styling)
- [TypeScript Conventions](#typescript-conventions)
- [Import / Export Patterns](#import--export-patterns)
- [Routing & Navigation](#routing--navigation)
- [Error Handling & React Compiler](#error-handling--react-compiler)
- [Testing](#testing)
- [Git Commit Guidelines](#git-commit-guidelines)
- [Best Practices Summary](#best-practices-summary)
- [Tools & Libraries](#tools--libraries)

---

## Naming Conventions

**No abbreviations.** Names spell out what they are. The theme exports are `Color`,
`Radius`, `Shadow`, `FontFamily` — never `C`, `R`, `S`. This applies to every exported
constant, token, and shared identifier: prefer a full descriptive word over a cryptic
short form.

### Files

| Type | Convention | Example |
|------|------------|---------|
| React components | **PascalCase** | `ProductCard`, `SearchBar` |
| Screens | folder = domain (lowercase); component = **PascalCase + `Screen`** | `screens/product/index.tsx` → `ProductScreen` |
| Hooks | **camelCase** with `use` prefix | `useProducts.ts`, `useContactForm.ts` |
| Utils | **camelCase** (or short domain word) | `stockStatus.ts`, `validateProduct.ts`, `tx.ts`, `inventory.ts` |
| Types | **`types.ts`** per screen | `screens/contact/types.ts` |
| Styles | **`styles.ts`** co-located with the component | `ProductCard/styles.ts` |
| DB / services / store | lowercase domain word | `products.ts`, `firebase.ts`, `refreshBus.ts` |
| Constants | lowercase | `theme.ts` |

### Variables & Functions

| Type | Convention | Example |
|------|------------|---------|
| Components | **PascalCase** | `function ProductCard(...) {}` |
| Hooks | **camelCase** `use` prefix | `function useProducts() {}` |
| Functions | **camelCase** | `const handleSubmit = () => {}` |
| Module/exported constants | **PascalCase** object or **SCREAMING_SNAKE** scalar | `export const Color = {...}`, `export const PIN_LEN = 4` |
| Component-local constants | **SCREAMING_SNAKE_CASE** | `const CORRECT_PIN = '0877'` |
| Booleans | **is / has / should** prefix | `const isPurchase = ...` |
| Event handlers | **handle / on** prefix | `const handlePrint = ...`, prop `onEdit` |
| Async functions | descriptive verb | `const loadContacts = async () => {}` |

---

## Component Patterns

- **Plain function components** — no `React.FC`. Type the props inline (1–2 props) or with
  a local `interface` (complex).
- **Screens use `export default`**; **sub-components use named exports**.
- The screen file only displays and wires (see `ARCHITECTURE.md`). A self-contained
  form/modal component may call its own form hook — e.g. `EditProductModal` →
  `useProductForm` — keeping logic in the hook while the component just renders.

### Internal order

```tsx
// 1. imports (see Import / Export)
import { View, Text } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';
import styles from './styles';

// 2. types
interface ProductCardProps {
  product: Product;
  onEdit: () => void;
  onDelete: () => void;
}

// 3. component
export function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
  // a. hooks / state
  // b. derived values
  // c. handlers (useCallback — see Prop Functions)
  // d. return JSX
}
```

### Props

```tsx
// simple — inline type
export function WebView({ uri }: { uri: string }) { ... }

// complex — interface
interface ModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
}

export function Modal({ visible, onClose, title }: ModalProps) { ... }
```

### JSX formatting

Elements with **2+ props** use one prop per line with the closing bracket on its own line.
Zero/one-prop elements may stay on one line.

```tsx
<ProductTile
  name={p.name}
  imageUri={p.imageUri}
  size={48}
/>

<Text style={styles.title}>Produk</Text>
```

---

## useEffect

`useEffect` callbacks are **named functions** describing the effect's purpose — never
anonymous. Named effects make intent and stack traces readable.

```tsx
useEffect(function refreshOnMount() {
  refresh();
}, [refresh]);

useEffect(function subscribeIoT() {
  const unsubscribe = subscribeToIoT(handleSnapshot);
  return unsubscribe;
}, []);
```

Use concise, purpose-driven names: `refreshOnMount`, `loadDashboard`, `subscribeIoT`,
`authenticateOnMount`, `initDatabase`.

---

## Prop Functions

Functions passed to child components are declared with **`useCallback`** and passed by
reference — do not pass inline arrow functions to children. This keeps prop references
stable and avoids needless child re-renders.

```tsx
const handleEdit = useCallback((product: Product) => {
  setEditing(product);
}, []);

const confirmDelete = useCallback((product: Product) => {
  Alert.alert(...);
}, [refresh]);

return <ProductCard p={p} onEdit={handleEdit} onDelete={confirmDelete} />;
```

Avoid:

```tsx
return <ProductCard onEdit={() => setEditing(p)} />; // inline arrow to a child
```

**Exception — `.map()` closures.** An arrow inside a `.map()` that closes over the
iteration item may stay inline; there is no stable identity to hoist:

```tsx
{items.map((tx) => (
  <TxCard key={tx.id} tx={tx} onEdit={() => setFormTx({ tx })} />
))}
```

---

## State Management

- **`useState`** — component-local UI state (form inputs, toggles, modal visibility).
- **`useRef`** — component refs and mutable values that must not trigger re-renders
  (e.g. `scrollY`, animated values).
- **zustand** — used here as a lightweight **cross-screen signal**, not a data cache.
  `src/store/refreshBus.ts` holds a monotonic `productsRevision` counter; db mutations
  call `bumpProductsRevision()` and screens re-fetch on focus when it changes. It is read
  via **non-reactive `getState()` accessors** (`getProductsRevision()`), not the reactive
  hook, since consumers poll on focus rather than subscribe.

Keep state in the lowest component that owns it; lift to the screen only when siblings
share it or the screen coordinates navigation / persistence (see `ARCHITECTURE.md`).

---

## Styling

- **React Native `StyleSheet`**, always in a co-located **`styles.ts`**:

```ts
// ProductCard/styles.ts
import { StyleSheet } from 'react-native';
import { Color, FontFamily } from '@/constants/theme';

const styles = StyleSheet.create({
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 13 },
  productName: { fontFamily: FontFamily.extraBold, fontSize: 17.5, color: Color.ink },
});

export default styles;
```

```tsx
// ProductCard/index.tsx
import styles from './styles';
```

- A component with styles lives in a folder: `ComponentName/index.tsx` + `ComponentName/styles.ts`.
  A component with no styles (e.g. `Icons`) stays a single file.
- **Theme tokens** come from `@/constants/theme`: `Color`, `FontFamily`, `Radius`,
  `Shadow`, plus formatting helpers (`formatRupiah`, `groupThousands`, `formatDateISO`).
  Prefer tokens over raw values.
- **Dynamic styles stay inline** via arrays; static styles live in `styles.ts`:

```tsx
<View style={[styles.stepButton, { backgroundColor: qty <= 1 ? '#E3A8A0' : Color.red }]} />
<TouchableOpacity style={[styles.button, isDisabled && styles.buttonDisabled]} />
```

- **Platform differences** via `Platform.select` / `Platform.OS`.

---

## TypeScript Conventions

- **`interface`** for object shapes, component props, db row types, store shapes.
- **`type`** for unions, intersections, aliases: `type TxSeg = 'sale' | 'purchase'`.
- Object-shaped `interface` / `type` declarations use multiline formatting — one field
  per line. Do not write `type Row = { id: number; name: string };`.
- **`as const`** for constant token objects (`export const Color = {...} as const`).
- **Explicit `| null`** for nullable fields; `?` for optional props.
- In `utils`, import db row types **type-only**: `import type { Product } from '@/db/products'`
  (keeps utils free of runtime db imports — see `ARCHITECTURE.md`).

---

## Import / Export Patterns

### Order

```tsx
// 1. React / React Native
import { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

// 2. Third-party
import { useRouter } from 'expo-router';

// 3. Absolute (@/) — constants, components, db, services, store
import { Color, FontFamily } from '@/constants/theme';
import { Card } from '@/components/Card';
import { createProduct } from '@/db/products';

// 4. Relative (co-located) — hooks, components, styles, types
import { useProducts } from './hooks/useProducts';
import styles from './styles';
import type { Contact } from './types';
```

### Aliases

- Use the **`@/` alias** for cross-folder imports; **relative paths** for co-located files
  (same screen/component folder).

### Exports

- Screens: `export default function XScreen() {}`.
- Sub-components, hooks, utils: **named exports**.
- `styles.ts`: `export default styles`.
- Route files re-export their screen: `export { default } from '@/screens/product';`.

---

## Routing & Navigation

- **Expo Router** file-based routing. Route files under `src/app/**` are **thin
  re-exports** of the screen implementation (see `ARCHITECTURE.md`); `_layout.tsx` files
  hold routing config.
- Navigate with `useRouter` (`router.replace('/(tabs)/home')`, `router.back()`).
- External links via `expo-web-browser` `openBrowserAsync`.

---

## Error Handling & React Compiler

**React Compiler is enabled** in this project (confirmed in the build). Its static
analysis constrains a few patterns — follow these to keep components/hooks compilable:

1. **No `try` without a `catch`.** React Compiler rejects `try/finally`. Reset flags in a
   `catch` (rethrow) and on each exit path:

   ```ts
   setSaving(true);
   try {
     await persist(...);
     onSaved();
     setSaving(false);
   } catch (error) {
     setSaving(false);
     throw error;
   }
   ```

2. **No value-block expressions inside `try/catch`** — no ternary `?:`, `||`, `??`, or
   optional chaining `?.` in the `try` body. Keep those out of the block.

3. **Extract I/O orchestration into plain module-level helpers.** Branching, numeric
   coercions (`Number(x) || 0`), and picker ternaries go in a lowercase module function
   (React Compiler only compiles components/hooks, so it skips these). See
   `persistContact` / `persistProduct` / `persistTransaction` in the form hooks:

   ```ts
   async function persistContact(seg, contact, values) {
     const create = seg === 'supplier' ? createSupplier : createCustomer;
     return create({ ...values } as any);
   }
   ```

### Validation & error state

- Validation lives in `utils` as pure functions returning a boolean or an errors object
  (`validateProduct`, `validateContact`).
- UI error state: a boolean flag or a message string in `useState`; db mutations that can
  fail return `{ error?: string }` (see `db/customers.ts`).

---

## Testing

No test runner is configured yet. The **`utils` layer is the unit-test surface** — pure
`(input) → output` functions (COGS math, stock reconciliation, profit, aggregation,
validation) with no React/expo/db dependencies. When a runner is added (`jest-expo` +
`@testing-library/react-native`), map the `@/` alias via `moduleNameMapper` (there is no
Babel config to inherit it from). See `ARCHITECTURE.md` → Testability.

Test files **colocate with the source they test** (see `TESTING_CONVENTION.md`) — e.g.
`useProductForm.test.ts` beside `useProductForm.ts`, `ProductCard/index.test.tsx` beside
`ProductCard/index.tsx`. Only Detox E2E specs live in a centralized `tests/e2e/` tree.

---

## Git Commit Guidelines

Conventional commits:

```
<type>(<scope>): <subject>

<body>
```

- **Types:** `feat`, `fix`, `refactor`, `style`, `docs`, `test`, `chore`, `perf`.
- **Scopes:** the domains — `home`, `product`, `transaction`, `contact`, `auth`, `db`,
  `theme`, or `deps`.

```
feat(transaction): add weighted-average COGS on purchase
fix(contact): show duplicate-name error on save
refactor(theme): rename tokens to full names (Color/Radius/Shadow)
```

---

## Best Practices Summary

- **Components** small, presentational, single responsibility; logic in hooks, pure logic
  in utils.
- **State** local by default; zustand only for cross-screen signals.
- **Performance** — `useCallback` for prop functions; `useMemo` for expensive derives;
  `React.memo` for components that render often.
- **Quality** — TypeScript strict; no abbreviations; validate inputs; `@/` alias;
  respect the React Compiler constraints above.
- **Styling** — `styles.ts` co-located; theme tokens, no hardcoded values where a token
  exists.

---

## Tools & Libraries

- **Framework:** React Native 0.85 + Expo SDK 56 · **Language:** TypeScript
- **Routing:** expo-router · **Local DB:** expo-sqlite · **State signal:** zustand
- **Styling:** React Native `StyleSheet` · **Animations:** react-native-reanimated
- **Icons/graphics:** react-native-svg · **PDF/share:** expo-print, expo-sharing ·
  **Images:** expo-image, expo-image-picker · **Backend/IoT:** firebase

---

**See also:** [`ARCHITECTURE.md`](./ARCHITECTURE.md) for structure, file organization, and
layer boundaries.
