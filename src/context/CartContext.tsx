import { createContext, useContext, useEffect, useMemo, useState, useRef, type ReactNode } from "react";
import { PRODUCTS, type Product } from "@/data/products";
import { useServerFn } from "@tanstack/react-start";
import { readCart, writeCart } from "@/lib/cart.functions";
import { toast } from "sonner";

export type CartItem = { productId: string; qty: number };

type CartCtx = {
  items: CartItem[];
  itemsWithProduct: Array<CartItem & { product: Product }>;
  count: number;
  subtotal: number;
  add: (productId: string, qty?: number) => void;
  remove: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartCtx | null>(null);


export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const load = useServerFn(readCart);
  const save = useServerFn(writeCart);
  const queue = useRef(Promise.resolve());
  useEffect(() => {
    let active = true;
    void load().then(cart => { if (active) { setItems(cart); setHydrated(true); } }).catch(() => {
      if (active) { toast.error("تعذر استعادة السلة"); setHydrated(true); }
    });
    return () => { active = false; };
  }, [load]);

  useEffect(() => {
    if (!hydrated) return;
    queue.current = queue.current.then(async () => { await save({ data: items }); }).catch(() => { toast.error("تعذر حفظ السلة"); });
  }, [items, hydrated, save]);

  const value = useMemo<CartCtx>(() => {
    const itemsWithProduct = items
      .map((it) => {
        const product = PRODUCTS.find((p) => p.id === it.productId);
        return product ? { ...it, product } : null;
      })
      .filter((x): x is CartItem & { product: Product } => x !== null);
    const count = itemsWithProduct.reduce((s, it) => s + it.qty, 0);
    const subtotal = itemsWithProduct.reduce((s, it) => s + it.qty * it.product.price, 0);
    return {
      items,
      itemsWithProduct,
      count,
      subtotal,
      add: (productId, qty = 1) =>
        setItems((prev) => {
          const found = prev.find((p) => p.productId === productId);
          if (found) return prev.map((p) => (p.productId === productId ? { ...p, qty: p.qty + qty } : p));
          return [...prev, { productId, qty }];
        }),
      remove: (productId) => setItems((prev) => prev.filter((p) => p.productId !== productId)),
      setQty: (productId, qty) =>
        setItems((prev) =>
          qty <= 0 ? prev.filter((p) => p.productId !== productId) : prev.map((p) => (p.productId === productId ? { ...p, qty } : p)),
        ),
      clear: () => setItems([]),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
