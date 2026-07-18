import { useRef, useState } from 'react';
import type { ScrollView } from 'react-native';

export type SubView = 'problem' | 'lowStock' | 'profit' | 'topSales' | null;

/** Manages the home screen's full-list sub-views and restores scroll position on close. */
export function useSubView() {
  const [subView, setSubView] = useState<SubView>(null);
  const scrollRef = useRef<ScrollView>(null);
  const scrollY = useRef(0);

  const openSubView = (v: SubView) => setSubView(v);

  const closeSubView = () => {
    setSubView(null);
    setTimeout(() => {
      scrollRef.current?.scrollTo({ y: scrollY.current, animated: false });
    }, 0);
  };

  const onScroll = (y: number) => { scrollY.current = y; };

  return { subView, openSubView, closeSubView, scrollRef, onScroll };
}
