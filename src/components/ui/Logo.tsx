"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { assetPath } from "@/lib/assets";

interface LogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  animated?: boolean;
  priority?: boolean;
}

const sizeMap = {
  sm: 44,
  md: 56,
  lg: 80,
  xl: 280,
};

export default function Logo({
  size = "md",
  className,
  animated = true,
  priority = false,
}: LogoProps) {
  const dimension = sizeMap[size];

  const logo = (
    <div
      className={cn(
        "relative shrink-0 rounded-full overflow-hidden bg-white",
        className
      )}
      style={{ width: dimension, height: dimension }}
    >
      <Image
        src={assetPath("/logo.png?v=2")}
        alt="The Gifting Hub"
        fill
        unoptimized
        className="object-contain bg-white"
        sizes={`${dimension}px`}
        priority={priority || size === "xl"}
      />
    </div>
  );

  if (!animated) return logo;

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className="shrink-0"
    >
      {logo}
    </motion.div>
  );
}
