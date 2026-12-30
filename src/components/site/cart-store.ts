import { createContext, useContext } from "react";
import { z } from "zod";

const cartItemSchema = z.object({
  planId: z.enum(["juno-starter", "juno-pro"]),
  billing: z.enum(["monthly", "yearly"]),
});

export type CartItem = z.infer<typeof cartItemSchema>;

export type CartContextValue = {
  item: CartItem | null;
  hydrated: boolean;
  addToCart: (item: CartItem) => void;
  clearCart: () => void;
};

export const CartContext = createContext<CartContextValue | null>(null);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
}

export { cartItemSchema };
