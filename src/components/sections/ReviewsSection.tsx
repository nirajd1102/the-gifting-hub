"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow } from "swiper/modules";
import { Star, BadgeCheck } from "lucide-react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import reviews from "@/data/reviews.json";
import type { Review } from "@/types";

import "swiper/css";
import "swiper/css/effect-coverflow";

export default function ReviewsSection() {
  return (
    <section id="reviews" className="section-padding bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Customer Reviews"
          subtitle="See what our happy customers have to say about their gifting experience"
        />

        <Swiper
          modules={[Autoplay, EffectCoverflow]}
          effect="coverflow"
          grabCursor
          centeredSlides
          slidesPerView="auto"
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2,
            slideShadows: false,
          }}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop
          className="reviews-swiper !pb-4"
        >
          {(reviews as Review[]).map((review) => (
            <SwiperSlide key={review.id} className="!w-[320px] md:!w-[380px]">
              <motion.div
                whileHover={{ y: -4 }}
                className="glass-card rounded-3xl p-6 h-full border border-border/50"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative h-14 w-14 rounded-full overflow-hidden ring-2 ring-primary/20">
                    <Image
                      src={review.photo}
                      alt={review.name}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-text">{review.name}</h4>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          size={14}
                          className="text-amber-400 fill-amber-400"
                        />
                      ))}
                    </div>
                  </div>
                  {review.verified && (
                    <BadgeCheck
                      size={20}
                      className="text-primary ml-auto shrink-0"
                    />
                  )}
                </div>
                <p className="text-sm text-text-light leading-relaxed italic">
                  &ldquo;{review.review}&rdquo;
                </p>
                {review.verified && (
                  <span className="inline-block mt-3 text-[10px] font-medium text-success bg-success/10 px-2 py-0.5 rounded-full">
                    Verified Purchase
                  </span>
                )}
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
