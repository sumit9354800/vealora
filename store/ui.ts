'use client';

/**
 * Transient UI state: drawers, overlays and the quick-view modal.
 * Not persisted.
 */
import { create } from 'zustand';
import type { Product } from '@/lib/types';

interface UIState {
  cartOpen: boolean;
  searchOpen: boolean;
  menuOpen: boolean;
  quickView: Product | null;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openMenu: () => void;
  closeMenu: () => void;
  openQuickView: (p: Product) => void;
  closeQuickView: () => void;
}

export const useUI = create<UIState>()((set) => ({
  cartOpen: false,
  searchOpen: false,
  menuOpen: false,
  quickView: null,
  openCart: () => set({ cartOpen: true, searchOpen: false, menuOpen: false, quickView: null }),
  closeCart: () => set({ cartOpen: false }),
  openSearch: () => set({ searchOpen: true, cartOpen: false, menuOpen: false }),
  closeSearch: () => set({ searchOpen: false }),
  openMenu: () => set({ menuOpen: true }),
  closeMenu: () => set({ menuOpen: false }),
  openQuickView: (p) => set({ quickView: p }),
  closeQuickView: () => set({ quickView: null }),
}));
