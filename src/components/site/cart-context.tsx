import { useCallback, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { CartContext, cartItemSchema, type CartItem, type CartContextValue } from "./cart-store";

const CART_STORAGE_KEY = "juno-ai-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [item, setItem] = useState<CartItem | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        const parsed = cartItemSchema.safeParse(JSON.parse(stored));
        if (parsed.success) {
          setItem(parsed.data);
        } else {
          console.error("Saved cart data is invalid; clearing it");
          window.localStorage.removeItem(CART_STORAGE_KEY);
        }
      }
    } catch (error) {
      console.error("Could not read the saved cart", error);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    try {
      if (item) {
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(item));
      } else {
        window.localStorage.removeItem(CART_STORAGE_KEY);
      }
    } catch (error) {
      console.error("Could not save the cart", error);
    }
  }, [hydrated, item]);

  const addToCart = useCallback((nextItem: CartItem) => {
    setItem(cartItemSchema.parse(nextItem));
  }, []);
  const clearCart = useCallback(() => setItem(null), []);
  const value = useMemo(
    () => ({ item, hydrated, addToCart, clearCart }),
    [item, hydrated, addToCart, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
