"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductCard from "@/components/ui/ProductCard";
import products from "@/data/products.json";
import categories from "@/data/categories.json";
import type { Product, SortOption } from "@/types";

interface AllProductsSectionProps {
  searchQuery: string;
}

const ITEMS_PER_PAGE = 8;

export default function AllProductsSection({ searchQuery }: AllProductsSectionProps) {
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const filteredProducts = useMemo(() => {
    let result = [...(products as Product[])];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.id.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    if (categoryFilter !== "all") {
      result = result.filter((p) => p.category === categoryFilter);
    }

    switch (sortBy) {
      case "price-low":
        result.sort((a, b) => a.offerPrice - b.offerPrice);
        break;
      case "price-high":
        result.sort((a, b) => b.offerPrice - a.offerPrice);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "discount":
        result.sort(
          (a, b) =>
            (b.price - b.offerPrice) / b.price -
            (a.price - a.offerPrice) / a.price
        );
        break;
    }

    return result;
  }, [searchQuery, categoryFilter, sortBy]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProducts.length;

  return (
    <section id="products" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="All Products"
          subtitle="Browse our complete collection of premium gifts"
        />

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex-1 overflow-x-auto">
            <div className="flex gap-2 pb-2">
              <button
                onClick={() => {
                  setCategoryFilter("all");
                  setVisibleCount(ITEMS_PER_PAGE);
                }}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                  categoryFilter === "all"
                    ? "bg-primary text-white shadow-md shadow-primary/25"
                    : "bg-white border border-border text-text-light hover:border-primary/30"
                }`}
              >
                All
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setCategoryFilter(cat.id);
                    setVisibleCount(ITEMS_PER_PAGE);
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                    categoryFilter === cat.id
                      ? "bg-primary text-white shadow-md shadow-primary/25"
                      : "bg-white border border-border text-text-light hover:border-primary/30"
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="px-4 py-2 rounded-xl border border-border bg-white text-sm text-text outline-none focus:border-primary/40 cursor-pointer"
          >
            <option value="default">Sort: Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="discount">Best Discount</option>
          </select>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-text-light text-lg">No products found</p>
            <p className="text-text-light/60 text-sm mt-2">
              Try adjusting your search or filters
            </p>
          </div>
        ) : (
          <>
            <motion.div layout className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
              <AnimatePresence>
                {visibleProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </AnimatePresence>
            </motion.div>

            {hasMore && (
              <div className="text-center mt-10">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setVisibleCount((prev) => prev + ITEMS_PER_PAGE)}
                  className="px-8 py-3 rounded-2xl border-2 border-primary/30 text-primary font-medium hover:bg-primary/5 transition-all cursor-pointer"
                >
                  Load More Products
                </motion.button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
