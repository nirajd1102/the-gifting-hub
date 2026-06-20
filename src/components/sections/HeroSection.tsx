"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { scrollToSection } from "@/lib/utils";
import { assetPath } from "@/lib/assets";
import heroSlides from "@/data/hero-slides.json";
import type { HeroSlide } from "@/types";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

export default function HeroSection() {
  const slides = heroSlides as HeroSlide[];
  const [activeIndex, setActiveIndex] = useState(0);
  const active = slides[activeIndex];

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* Background — single layer, changes with active slide */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${active.gradient} transition-all duration-700`}
      />
      <div className="absolute top-20 left-[10%] w-64 h-64 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-[20%] w-80 h-80 rounded-full bg-secondary/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between min-h-screen max-w-7xl mx-auto px-4 pt-28 pb-20 lg:pt-24 gap-8 lg:gap-12">
        {/* Text — single block, no overlap */}
        <div className="flex-1 text-center lg:text-left max-w-xl min-h-[280px] sm:min-h-[320px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/70 backdrop-blur-sm text-primary text-sm font-medium mb-4 border border-primary/20 shadow-sm">
                ✨ Premium Gifting Experience
              </span>

              <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-text leading-tight mb-4">
                {active.title.split(" ").map((word, i) =>
                  i === 0 ? (
                    <span key={i} className="text-gradient">
                      {word}{" "}
                    </span>
                  ) : (
                    <span key={i}>{word} </span>
                  )
                )}
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-primary font-medium mb-2">
                {active.subtitle}
              </p>
              <p className="text-text-light text-sm sm:text-base mb-8 max-w-md mx-auto lg:mx-0">
                {active.description}
              </p>

              <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => scrollToSection("products")}
                >
                  {active.cta}
                  <ChevronRight size={18} />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => scrollToSection("categories")}
                >
                  Explore Collection
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Image carousel — images only */}
        <div className="flex-1 flex justify-center lg:justify-end w-full max-w-md lg:max-w-lg xl:max-w-xl">
          <div className="relative w-full">
            <Swiper
              modules={[Autoplay, EffectFade, Pagination]}
              effect="fade"
              fadeEffect={{ crossFade: true }}
              autoplay={{ delay: 5000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              loop
              onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
              className="w-full hero-image-swiper !pb-12"
            >
              {slides.map((slide, index) => (
                <SwiperSlide key={slide.id}>
                  <div className="relative w-full aspect-[4/5] sm:aspect-square lg:aspect-[4/5] max-h-[400px] lg:max-h-[480px] mx-auto pb-2">
                    <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/30 via-secondary/40 to-accent/50 blur-sm" />

                    <div className="relative h-full w-full rounded-[1.75rem] overflow-hidden border-4 border-white shadow-2xl shadow-primary/20 bg-white">
                      <Image
                        src={assetPath(slide.image)}
                        alt={slide.title}
                        fill
                        className="object-cover"
                        priority={index === 0}
                        sizes="(max-width: 1024px) 90vw, 480px"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl sm:rounded-2xl bg-white/95 backdrop-blur-md shadow-lg border border-white/80 text-xs sm:text-sm font-semibold text-primary z-10 whitespace-nowrap">
                        Made With Love 💝
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
}
