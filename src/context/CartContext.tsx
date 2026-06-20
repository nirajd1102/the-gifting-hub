"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { Product, CartItem, CheckoutForm } from "@/types";
import {
  getCartFromStorage,
  saveCartToStorage,
  getWishlistFromStorage,
  saveWishlistToStorage,
  generateWhatsAppUrl,
} from "@/lib/storage";
import business from "@/data/business.json";

interface CartContextType {
  cart: CartItem[];
  wishlist: string[];
  cartOpen: boolean;
  checkoutOpen: boolean;
  productModal: Product | null;
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  setCartOpen: (open: boolean) => void;
  setCheckoutOpen: (open: boolean) => void;
  setProductModal: (product: Product | null) => void;
  cartCount: number;
  cartTotal: number;
  placeOrder: (form: CheckoutForm) => void;
  buyNow: (product: Product, quantity?: number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [productModal, setProductModal] = useState<Product | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setCart(getCartFromStorage());
    setWishlist(getWishlistFromStorage());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) saveCartToStorage(cart);
  }, [cart, mounted]);

  useEffect(() => {
    if (mounted) saveWishlistToStorage(wishlist);
  }, [wishlist, mounted]);

  const addToCart = useCallback((product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.offerPrice * item.quantity,
    0
  );

  const placeOrder = useCallback(
    (form: CheckoutForm) => {
      const url = generateWhatsAppUrl(business.whatsapp, cart, form);
      window.open(url, "_blank");
      setCheckoutOpen(false);
    },
    [cart]
  );

  const buyNow = useCallback((product: Product, quantity = 1) => {
    addToCart(product, quantity);
    setCheckoutOpen(true);
  }, [addToCart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        wishlist,
        cartOpen,
        checkoutOpen,
        productModal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        setCartOpen,
        setCheckoutOpen,
        setProductModal,
        cartCount,
        cartTotal,
        placeOrder,
        buyNow,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
