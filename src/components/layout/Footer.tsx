"use client";

import {
  MapPin,
  Phone,
  MessageCircle,
} from "lucide-react";
import InstagramIcon from "@/components/ui/InstagramIcon";
import Logo from "@/components/ui/Logo";
import { scrollToSection } from "@/lib/utils";
import { openWhatsApp } from "@/lib/storage";
import business from "@/data/business.json";
import categories from "@/data/categories.json";

const quickLinks = [
  { label: "Home", id: "home" },
  { label: "Products", id: "products" },
  { label: "About Us", id: "about" },
  { label: "Reviews", id: "reviews" },
  { label: "Contact", id: "contact" },
];

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-background to-accent/30 pt-16 pb-8">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Logo size="lg" />
            <p className="mt-4 text-sm text-text-light leading-relaxed">
              Creating beautiful, personalized gifts that turn ordinary moments
              into extraordinary memories. Premium quality, made with love.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href={business.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-xl bg-white/80 border border-border hover:bg-primary/10 hover:border-primary/30 transition-all"
              >
                <InstagramIcon size={18} className="text-primary" />
              </a>
              <button
                onClick={() => openWhatsApp(business.whatsapp)}
                className="p-2.5 rounded-xl bg-white/80 border border-border hover:bg-[#25D366]/10 hover:border-[#25D366]/30 transition-all cursor-pointer"
              >
                <MessageCircle size={18} className="text-[#25D366]" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold text-text mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-sm text-text-light hover:text-primary transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-heading font-semibold text-text mb-4">Categories</h4>
            <ul className="space-y-2.5">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => scrollToSection("categories")}
                    className="text-sm text-text-light hover:text-primary transition-colors cursor-pointer"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-text mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-text-light">
                <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
                <a
                  href={business.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  {business.address}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-text-light">
                <Phone size={16} className="text-primary shrink-0" />
                {business.phone}
              </li>
              <li className="flex items-center gap-3 text-sm text-text-light">
                <InstagramIcon size={16} className="text-primary shrink-0" />
                <a
                  href={business.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  @the_giftinghub11
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-text-light">
            © {new Date().getFullYear()} {business.name}. All rights reserved.
          </p>
          <p className="text-xs text-text-light">
            Designed by{" "}
            <span className="text-primary font-medium">{business.designedBy}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
