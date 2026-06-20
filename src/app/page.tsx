"use client";

import { useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SplashScreen from "@/components/layout/SplashScreen";
import HeroSection from "@/components/sections/HeroSection";
import CategorySection from "@/components/sections/CategorySection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import TrendingProductsSection from "@/components/sections/TrendingProductsSection";
import AllProductsSection from "@/components/sections/AllProductsSection";
import AboutSection from "@/components/sections/AboutSection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import InstagramSection from "@/components/sections/InstagramSection";
import ContactSection from "@/components/sections/ContactSection";
import ProductModal from "@/components/ui/ProductModal";
import CartDrawer from "@/components/ui/CartDrawer";
import CheckoutModal from "@/components/ui/CheckoutModal";

export default function HomePage() {
  const [showSplash, setShowSplash] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  return (
    <>
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showSplash ? 0 : 1 }}
        transition={{ duration: 0.5 }}
      >
        <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        <main>
          <HeroSection />
          <CategorySection />
          <TrendingProductsSection />
          <AllProductsSection searchQuery={searchQuery} />
          <AboutSection />
          <ReviewsSection />
          <InstagramSection />
          <WhyChooseUsSection />
          <ContactSection />
        </main>

        <Footer />

        <ProductModal />
        <CartDrawer />
        <CheckoutModal />
      </motion.div>
    </>
  );
}
