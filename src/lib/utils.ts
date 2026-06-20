export function cn(...inputs: (string | undefined | null | false)[]): string {
  return inputs.filter(Boolean).join(" ");
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function calculateDiscount(price: number, offerPrice: number): number {
  return Math.round(((price - offerPrice) / price) * 100);
}

export function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function shareProduct(productName: string, productId: string) {
  const url = typeof window !== "undefined" ? window.location.href : "";
  const text = `Check out ${productName} (${productId}) from The Gifting Hub!`;

  if (navigator.share) {
    navigator.share({ title: productName, text, url });
  } else {
    navigator.clipboard.writeText(`${text}\n${url}`);
  }
}
