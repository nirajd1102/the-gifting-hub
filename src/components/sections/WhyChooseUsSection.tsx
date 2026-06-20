"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Pagination, Navigation } from "swiper/modules";
import { motion } from "framer-motion";
import {
  Sparkles,
  Heart,
  Tag,
  Truck,
  Gift,
  Palette,
  Smile,
  Shield,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import whyChooseUs from "@/data/why-choose-us.json";
import type { WhyChooseUs } from "@/types";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

const iconMap: Record<string, React.ElementType> = {
  sparkles: Sparkles,
  heart: Heart,
  tag: Tag,
  truck: Truck,
  gift: Gift,
  palette: Palette,
  smile: Smile,
  shield: Shield,
};

const accentGradients = [
  "from-[#FF5E9C] to-[#FF8FB8]",
  "from-[#F472B6] to-[#F8C8DC]",
  "from-[#FF5E9C] to-[#FFD6E7]",
  "from-[#EC4899] to-[#F8C8DC]",
  "from-[#FF5E9C] to-[#F472B6]",
  "from-[#DB2777] to-[#F8C8DC]",
  "from-[#FF5E9C] to-[#FDA4AF]",
  "from-[#BE185D] to-[#FFD6E7]",
];

export default function WhyChooseUsSection() {
  const items = whyChooseUs as WhyChooseUs[];

  return (
    <section className="section-padding bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Why Choose Us"
          subtitle="Discover what makes The Gifting Hub special — swipe through our promise to you"
        />

        <div className="relative px-2 sm:px-12">
          <Swiper
            modules={[Autoplay, EffectCoverflow, Pagination, Navigation]}
            effect="coverflow"
            grabCursor
            centeredSlides
            loop
            slidesPerView={1.15}
            spaceBetween={20}
            autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{ clickable: true, dynamicBullets: true }}
            navigation={{
              prevEl: ".why-prev",
              nextEl: ".why-next",
            }}
            breakpoints={{
              640: { slidesPerView: 1.4, spaceBetween: 24 },
              1024: { slidesPerView: 1.6, spaceBetween: 32 },
              1280: { slidesPerView: 1.8, spaceBetween: 36 },
            }}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 120,
              modifier: 2,
              slideShadows: false,
            }}
            className="why-choose-swiper !pb-14"
          >
            {items.map((item, index) => {
              const Icon = iconMap[item.icon] || Sparkles;
              const gradient = accentGradients[index % accentGradients.length];

              return (
                <SwiperSlide key={item.id} className="!h-auto">
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="relative mx-auto max-w-lg rounded-[2rem] border border-border/60 bg-white/80 backdrop-blur-xl shadow-xl shadow-primary/10 overflow-hidden"
                  >
                    {/* Top gradient strip */}
                    <div className={`h-2 w-full bg-gradient-to-r ${gradient}`} />

                    {/* Decorative blobs */}
                    <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-primary/5 blur-2xl pointer-events-none" />
                    <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-secondary/20 blur-2xl pointer-events-none" />

                    <div className="relative p-6 sm:p-8 text-center">
                      {/* Icon */}
                      <div className="relative inline-flex mb-5">
                        <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${gradient} blur-md opacity-40 scale-110`} />
                        <div className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg shadow-primary/25 ring-4 ring-white`}>
                          <Icon size={36} className="text-white" strokeWidth={1.5} />
                        </div>
                      </div>

                      {/* Highlight badge */}
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/60 text-primary text-xs font-semibold mb-4 border border-primary/10">
                        <CheckCircle2 size={13} />
                        {item.highlight}
                      </span>

                      <h3 className="font-heading text-xl sm:text-2xl font-bold text-text mb-3">
                        {item.title}
                      </h3>

                      <p className="text-sm sm:text-base text-text-light leading-relaxed max-w-sm mx-auto">
                        {item.description}
                      </p>

                      {/* Bottom accent dots */}
                      <div className="flex justify-center gap-1.5 mt-6">
                        {[0, 1, 2].map((dot) => (
                          <div
                            key={dot}
                            className={`h-1.5 rounded-full bg-gradient-to-r ${gradient} ${
                              dot === 1 ? "w-6 opacity-80" : "w-1.5 opacity-40"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Navigation */}
          <button
            aria-label="Previous"
            className="why-prev absolute left-0 top-[42%] -translate-y-1/2 z-10 p-3 rounded-full bg-white shadow-lg border border-border hover:bg-accent/40 transition-all cursor-pointer hidden sm:flex"
          >
            <ChevronLeft size={22} className="text-text" />
          </button>
          <button
            aria-label="Next"
            className="why-next absolute right-0 top-[42%] -translate-y-1/2 z-10 p-3 rounded-full bg-white shadow-lg border border-border hover:bg-accent/40 transition-all cursor-pointer hidden sm:flex"
          >
            <ChevronRight size={22} className="text-text" />
          </button>
        </div>
      </div>
    </section>
  );
}
