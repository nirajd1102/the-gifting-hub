import type { CartItem, CheckoutForm } from "@/types";

const CART_KEY = "tgh_cart";
const WISHLIST_KEY = "tgh_wishlist";

export function getCartFromStorage(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(CART_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveCartToStorage(cart: CartItem[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export function getWishlistFromStorage(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(WISHLIST_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function saveWishlistToStorage(wishlist: string[]): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
}

export function generateWhatsAppUrl(
  phone: string,
  cart: CartItem[],
  form: CheckoutForm
): string {
  const total = cart.reduce(
    (sum, item) => sum + item.product.offerPrice * item.quantity,
    0
  );

  const productLines = cart
    .map(
      (item) =>
        `${item.product.name}\n${item.product.id}\nQty: ${item.quantity}\n${formatCurrency(item.product.offerPrice * item.quantity)}`
    )
    .join("\n\n");

  const message = `Hello The Gifting Hub 👋

I would like to place an order.

Customer Name: ${form.name}
Phone: ${form.phone}
Address: ${form.address}${form.notes ? `\nNotes: ${form.notes}` : ""}

---

Products

${productLines}

---

Total Amount: ${formatCurrency(total)}

Please confirm my order.

Thank You.`;

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function openWhatsApp(phone: string, message?: string): void {
  const url = message
    ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${phone}`;
  window.open(url, "_blank");
}
