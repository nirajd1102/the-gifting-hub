"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, Star, ShoppingBag, Zap, Share2, Check } from "lucide-react";
import Button from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { formatPrice, calculateDiscount, shareProduct } from "@/lib/utils";
import { assetPath } from "@/lib/assets";
import categories from "@/data/categories.json";

export default function ProductModal() {
  const { productModal, setProductModal, addToCart, buyNow } = useCart();

  if (!productModal) return null;

  const product = productModal;
  const discount = calculateDiscount(product.price, product.offerPrice);
  const category = categories.find((c) => c.id === product.category);
  const outOfStock = product.stock === "out-of-stock";

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
        onClick={() => setProductModal(null)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", damping: 25 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl"
        >
          <button
            onClick={() => setProductModal(null)}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 hover:bg-accent/50 transition-colors cursor-pointer shadow-md"
          >
            <X size={20} />
          </button>

          <div className="grid md:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative h-64 md:h-full min-h-[300px] bg-accent/20">
              <Image
                src={assetPath(product.images[0])}
                alt={product.name}
                fill
                className="object-cover rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {discount > 0 && (
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-primary text-white text-sm font-bold">
                  {discount}% OFF
                </div>
              )}
            </div>

            {/* Details */}
            <div className="p-6 md:p-8">
              <p className="text-xs text-text-light mb-1">ID: {product.id}</p>
              {category && (
                <span className="inline-block text-xs font-medium text-primary bg-primary/10 px-3 py-1 rounded-full mb-3">
                  {category.name}
                </span>
              )}
              <h2 className="font-heading text-2xl font-bold text-text mb-3">
                {product.name}
              </h2>

              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={i < Math.floor(product.rating) ? "text-amber-400 fill-amber-400" : "text-gray-200"}
                  />
                ))}
                <span className="text-sm text-text-light ml-1">{product.rating} rating</span>
              </div>

              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl font-bold text-primary">
                  {formatPrice(product.offerPrice)}
                </span>
                {product.price > product.offerPrice && (
                  <span className="text-lg text-text-light line-through">
                    {formatPrice(product.price)}
                  </span>
                )}
              </div>

              <p className="text-sm text-text-light leading-relaxed mb-5">
                {product.description}
              </p>

              <div className="mb-6">
                <h4 className="font-semibold text-sm text-text mb-3">Features</h4>
                <ul className="space-y-2">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-text-light">
                      <Check size={14} className="text-success shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-3">
                <Button
                  variant="primary"
                  className="flex-1"
                  disabled={outOfStock}
                  onClick={() => {
                    addToCart(product);
                    setProductModal(null);
                  }}
                >
                  <ShoppingBag size={18} />
                  Add to Cart
                </Button>
                <Button
                  variant="outline"
                  disabled={outOfStock}
                  onClick={() => {
                    buyNow(product);
                    setProductModal(null);
                  }}
                >
                  <Zap size={18} />
                  Buy Now
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => shareProduct(product.name, product.id)}
                >
                  <Share2 size={18} />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
