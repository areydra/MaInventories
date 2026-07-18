import { create } from 'zustand';

// Cross-screen "products changed" signal.
// Bumped by any DB mutation that affects the products table; consumed by
// screens (via useFocusEffect) to re-fetch only when data actually changed.
// A monotonic counter (not a boolean) lets multiple screens each detect the
// change independently instead of one consumer clearing the flag for the rest.
interface RefreshState {
  productsRevision: number;
  bumpProductsRevision: () => void;
}

export const useRefreshStore = create<RefreshState>((set) => ({
  productsRevision: 0,
  bumpProductsRevision: () => set((s) => ({ productsRevision: s.productsRevision + 1 })),
}));

// Non-reactive accessors for use outside React (DB layer, focus effects).
export function bumpProductsRevision(): void {
  useRefreshStore.getState().bumpProductsRevision();
}

export function getProductsRevision(): number {
  return useRefreshStore.getState().productsRevision;
}
