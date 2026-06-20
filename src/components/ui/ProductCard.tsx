"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Heart,
  Share2,
  Eye,
  ShoppingBag,
  Star,
  Zap,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { formatPrice, calculateDiscount, shareProduct, cn } from "@/lib/utils";
import { assetPath } from "@/lib/assets";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart, toggleWishlist, isInWishlist, setProductModal, buyNow } =
    useCart();
  const [imageLoaded, setImageLoaded] = useState(false);
  const inWishlist = isInWishlist(product.id);
  const discount = calculateDiscount(product.price, product.offerPrice);
  const outOfStock = product.stock === "out-of-stock";

  const stockLabel = {
    "in-stock": { text: "In Stock", color: "text-success bg-success/10" },
    "low-stock": { text: "Low Stock", color: "text-amber-600 bg-amber-50" },
    "out-of-stock": { text: "Out of Stock", color: "text-red-500 bg-red-50" },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative bg-card rounded-2xl sm:rounded-3xl border border-border overflow-hidden card-lift glow-hover h-full flex flex-col"
    >
      {discount > 0 && (
        <div className="absolute top-2 left-2 sm:top-4 sm:left-4 z-10 px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-primary text-white text-[10px] sm:text-xs font-bold">
          -{discount}%
        </div>
      )}

      <div className="absolute top-2 right-2 sm:top-4 sm:right-4 z-10 hidden sm:flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={() => toggleWishlist(product.id)}
          className={cn(
            "p-2 rounded-full backdrop-blur-sm transition-all cursor-pointer",
            inWishlist ? "bg-primary text-white" : "bg-white/80 text-text hover:bg-primary hover:text-white"
          )}
        >
          <Heart size={16} fill={inWishlist ? "currentColor" : "none"} />
        </button>
        <button
          onClick={() => shareProduct(product.name, product.id)}
          className="p-2 rounded-full bg-white/80 text-text hover:bg-primary hover:text-white backdrop-blur-sm transition-all cursor-pointer"
        >
          <Share2 size={16} />
        </button>
        <button
          onClick={() => setProductModal(product)}
          className="p-2 rounded-full bg-white/80 text-text hover:bg-primary hover:text-white backdrop-blur-sm transition-all cursor-pointer"
        >
          <Eye size={16} />
        </button>
      </div>

      <div
        className="relative h-36 sm:h-44 md:h-56 lg:h-64 overflow-hidden bg-accent/20 cursor-pointer shrink-0"
        onClick={() => setProductModal(product)}
      >
        {!imageLoaded && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-accent/40 to-secondary/40" />
        )}
        <Image
          src={assetPath(product.images[0])}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          onLoad={() => setImageLoaded(true)}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
      </div>

      <div className="p-3 sm:p-5 flex flex-col flex-1">
        <p className="text-[10px] sm:text-xs text-text-light mb-0.5 sm:mb-1 hidden sm:block">{product.id}</p>
        <h3
          className="font-heading font-semibold text-text text-xs sm:text-base mb-1.5 sm:mb-2 line-clamp-2 cursor-pointer hover:text-primary transition-colors"
          onClick={() => setProductModal(product)}
        >
          {product.name}
        </h3>

        <div className="flex items-center gap-0.5 sm:gap-1 mb-2 sm:mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={12}
              className={cn(
                "sm:w-3.5 sm:h-3.5",
                i < Math.floor(product.rating) ? "text-amber-400 fill-amber-400" : "text-gray-200"
              )}
            />
          ))}
          <span className="text-[10px] sm:text-xs text-text-light ml-0.5 sm:ml-1">({product.rating})</span>
        </div>

        <div className="flex flex-wrap items-center gap-1 sm:gap-2 mb-2 sm:mb-3">
          <span className="font-bold text-primary text-sm sm:text-lg">
            {formatPrice(product.offerPrice)}
          </span>
          {product.price > product.offerPrice && (
            <span className="text-[10px] sm:text-sm text-text-light line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        <span className={cn("inline-block text-[10px] sm:text-xs font-medium px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full mb-2 sm:mb-4 w-fit", stockLabel[product.stock].color)}>
          {stockLabel[product.stock].text}
        </span>

        <div className="flex gap-1.5 sm:gap-2 mt-auto">
          <Button
            variant="primary"
            size="sm"
            className="flex-1 text-xs sm:text-sm px-2 sm:px-4"
            disabled={outOfStock}
            onClick={() => addToCart(product)}
          >
            <ShoppingBag size={14} className="sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Add to Cart</span>
            <span className="sm:hidden">Add</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="px-2 sm:px-4"
            disabled={outOfStock}
            onClick={() => buyNow(product)}
          >
            <Zap size={14} className="sm:w-4 sm:h-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
