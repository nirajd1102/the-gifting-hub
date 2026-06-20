"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { scrollToSection } from "@/lib/utils";
import { assetPath } from "@/lib/assets";
import categories from "@/data/categories.json";
import type { Category } from "@/types";

export default function CategorySection() {
  return (
    <section id="categories" className="section-padding gradient-soft">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Shop by Category"
          subtitle="Explore our curated collections of premium gifts for every occasion"
        />

        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
          {(categories as Category[]).map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => scrollToSection("products")}
              className="group relative cursor-pointer rounded-3xl overflow-hidden border border-border bg-card card-lift glow-hover"
            >
              <div className="relative h-32 sm:h-40 md:h-48 overflow-hidden">
                <Image
                  src={assetPath(category.image)}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, (max-width: 1200px) 50vw, 25vw"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${category.gradient} opacity-40 group-hover:opacity-60 transition-opacity`} />
              </div>

              <div className="p-3 sm:p-5">
                <h3 className="font-heading font-semibold text-sm sm:text-lg text-text group-hover:text-primary transition-colors line-clamp-2">
                  {category.name}
                </h3>
                <p className="text-xs sm:text-sm text-text-light mt-1 line-clamp-2 hidden sm:block">
                  {category.description}
                </p>
                {category.subcategories && (
                  <div className="hidden sm:flex flex-wrap gap-1.5 mt-3">
                    {category.subcategories.map((sub) => (
                      <span
                        key={sub}
                        className="text-[10px] px-2 py-0.5 rounded-full bg-accent/60 text-text-light"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="absolute inset-0 rounded-3xl ring-2 ring-primary/0 group-hover:ring-primary/30 transition-all duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
