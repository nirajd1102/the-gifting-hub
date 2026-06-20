"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import ProductCard from "@/components/ui/ProductCard";
import products from "@/data/products.json";
import type { Product } from "@/types";

import "swiper/css";
import "swiper/css/navigation";

export default function TrendingProductsSection() {
  const trending = (products as Product[]).filter((p) => p.trending);

  return (
    <section className="section-padding gradient-soft overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Trending Products"
          subtitle="Our most loved gifts that customers can't stop raving about"
        />

        <div className="relative">
          <Swiper
            modules={[Autoplay, Navigation]}
            spaceBetween={12}
            slidesPerView={2}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            navigation={{
              prevEl: ".trend-prev",
              nextEl: ".trend-next",
            }}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 16 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
              1280: { slidesPerView: 4, spaceBetween: 24 },
            }}
          >
            {trending.map((product, index) => (
              <SwiperSlide key={product.id}>
                <ProductCard product={product} index={index} />
              </SwiperSlide>
            ))}
          </Swiper>

          <button className="trend-prev absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 p-3 rounded-full bg-white shadow-lg border border-border hover:bg-accent/40 transition-colors cursor-pointer hidden md:flex">
            <ChevronLeft size={20} />
          </button>
          <button className="trend-next absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 p-3 rounded-full bg-white shadow-lg border border-border hover:bg-accent/40 transition-colors cursor-pointer hidden md:flex">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
