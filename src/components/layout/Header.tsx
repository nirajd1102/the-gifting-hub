"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  MessageCircle,
  Menu,
  X,
} from "lucide-react";
import Logo from "@/components/ui/Logo";
import SearchBar from "@/components/ui/SearchBar";
import Button from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";
import { scrollToSection } from "@/lib/utils";
import { openWhatsApp } from "@/lib/storage";
import business from "@/data/business.json";

const navLinks = [
  { label: "Home", id: "home" },
  { label: "Categories", id: "categories" },
  { label: "Products", id: "products" },
  { label: "Reviews", id: "reviews" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Header({ searchQuery, onSearchChange }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cartCount, setCartOpen } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (id: string) => {
    scrollToSection(id);
    setMobileOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "py-2 mx-2 md:mx-4 mt-2 rounded-2xl glass shadow-lg shadow-primary/5"
            : "py-4 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4">
          <button onClick={() => handleNav("home")} className="cursor-pointer shrink-0">
            <Logo size={scrolled ? "sm" : "md"} />
          </button>

          <div className="hidden lg:block flex-1 max-w-md mx-4">
            <SearchBar value={searchQuery} onChange={onSearchChange} />
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className="px-3 py-2 text-sm font-medium text-text-light hover:text-primary transition-colors rounded-xl hover:bg-accent/30 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2.5 rounded-xl hover:bg-accent/40 transition-colors cursor-pointer"
            >
              <ShoppingBag size={22} className="text-text" />
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>

            <Button
              variant="whatsapp"
              size="sm"
              className="hidden sm:flex"
              onClick={() => openWhatsApp(business.whatsapp, "Hello The Gifting Hub! I'd like to know more about your gifts.")}
            >
              <MessageCircle size={18} />
              WhatsApp
            </Button>

            <button
              onClick={() => setMobileOpen(true)}
              className="md:hidden p-2.5 rounded-xl hover:bg-accent/40 transition-colors cursor-pointer"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/30 backdrop-blur-sm md:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 h-full w-80 glass p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <Logo size="sm" />
                <button onClick={() => setMobileOpen(false)} className="p-2 cursor-pointer">
                  <X size={22} />
                </button>
              </div>

              <SearchBar
                value={searchQuery}
                onChange={onSearchChange}
                className="mb-6"
              />

              <nav className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => handleNav(link.id)}
                    className="px-4 py-3 text-left text-base font-medium text-text hover:bg-accent/40 rounded-xl transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>

              <div className="mt-6">
                <Button
                  variant="whatsapp"
                  className="w-full"
                  onClick={() => openWhatsApp(business.whatsapp)}
                >
                  <MessageCircle size={18} />
                  Chat on WhatsApp
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
