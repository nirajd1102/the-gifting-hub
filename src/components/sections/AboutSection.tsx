"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Target, Eye } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { assetPath } from "@/lib/assets";
import { useCounter } from "@/hooks/useScrollReveal";

const stats = [
  { label: "Happy Customers", value: 2500 },
  { label: "Gifts Delivered", value: 5000 },
  { label: "Unique Designs", value: 150 },
  { label: "5-Star Reviews", value: 980 },
];

export default function AboutSection() {
  return (
    <section id="about" className="section-padding gradient-soft overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="About The Gifting Hub"
          subtitle="Where every gift tells a story and every moment becomes a memory"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative h-80 md:h-[500px] rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 border-4 border-white">
              <Image
                src={assetPath("/images/about/storefront.png")}
                alt="The Gifting Hub storefront - Dombivli West, Kopargaon"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 px-4 py-2.5 rounded-2xl bg-white/90 backdrop-blur-sm border border-border shadow-md">
                <p className="text-sm font-semibold text-text">📍 Dombivli West, Kopargaon</p>
                <p className="text-xs text-text-light mt-0.5">Visit us at our store — Gifts By Pragati</p>
              </div>
            </div>
            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-6 -right-6 w-32 h-32 rounded-3xl gradient-primary flex items-center justify-center shadow-xl hidden md:flex"
            >
              <Heart size={40} className="text-white" fill="white" />
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <div>
              <h3 className="font-heading text-xl font-bold text-text mb-2 flex items-center gap-2">
                <Heart size={20} className="text-primary" />
                Our Story
              </h3>
              <p className="text-text-light leading-relaxed">
                The Gifting Hub — Gifts By Pragati — was born from a simple belief that
                the right gift can transform an ordinary day into an unforgettable memory.
                From our store in Dombivli West, we create personalized frames, hampers,
                polaroids, scrapbooks, and unique gift boxes loved by customers across the city.
              </p>
            </div>

            <div>
              <h3 className="font-heading text-xl font-bold text-text mb-2 flex items-center gap-2">
                <Target size={20} className="text-primary" />
                Our Mission
              </h3>
              <p className="text-text-light leading-relaxed">
                To craft premium, personalized gifts that celebrate every
                relationship and occasion — making gift-giving effortless, meaningful,
                and absolutely delightful for everyone.
              </p>
            </div>

            <div>
              <h3 className="font-heading text-xl font-bold text-text mb-2 flex items-center gap-2">
                <Eye size={20} className="text-primary" />
                Our Vision
              </h3>
              <p className="text-text-light leading-relaxed">
                To become India&apos;s most loved gifting brand — where creativity
                meets quality, and every customer feels the warmth and care woven
                into each handcrafted creation.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <CounterCard key={stat.label} {...stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CounterCard({
  label,
  value,
  index,
}: {
  label: string;
  value: number;
  index: number;
}) {
  const counterRef = useCounter(value);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="text-center p-6 rounded-3xl glass-card card-lift"
    >
      <span
        ref={counterRef}
        className="font-heading text-3xl md:text-4xl font-bold text-gradient"
      >
        0
      </span>
      <span className="font-heading text-3xl md:text-4xl font-bold text-gradient">
        +
      </span>
      <p className="text-sm text-text-light mt-2">{label}</p>
    </motion.div>
  );
}
