"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  MessageCircle,
  Clock,
  Send,
} from "lucide-react";
import InstagramIcon from "@/components/ui/InstagramIcon";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { openWhatsApp } from "@/lib/storage";
import business from "@/data/business.json";

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello The Gifting Hub!\n\nName: ${form.name}\nEmail: ${form.email}\n\nMessage: ${form.message}`;
    openWhatsApp(business.whatsapp, message);
    setSubmitted(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 3000);
  };

  const contactCards = [
    {
      icon: MapPin,
      title: "Address",
      content: business.address,
      link: business.googleMapsUrl,
    },
    {
      icon: Phone,
      title: "Phone",
      content: business.phone,
    },
    {
      icon: InstagramIcon,
      title: "Instagram",
      content: "@the_giftinghub11",
      link: business.instagram,
    },
    {
      icon: Clock,
      title: "Business Hours",
      content: business.businessHours,
    },
  ];

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="Get In Touch"
          subtitle="We'd love to hear from you. Reach out for custom orders or any questions!"
        />

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {contactCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-3xl border border-border bg-card text-center card-lift"
            >
              <div className="w-12 h-12 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 shadow-lg shadow-primary/20">
                <card.icon size={22} className="text-white" />
              </div>
              <h4 className="font-heading font-semibold text-text mb-2">
                {card.title}
              </h4>
              {card.link ? (
                <a
                  href={card.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-light hover:text-primary transition-colors text-left block"
                >
                  {card.content}
                </a>
              ) : (
                <p className="text-sm text-text-light">{card.content}</p>
              )}
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="p-8 rounded-3xl border border-border bg-card space-y-5"
          >
            <h3 className="font-heading text-xl font-bold text-text">
              Send us a Message
            </h3>
            <div>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your Name"
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
              />
            </div>
            <div>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="Your Email"
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all"
              />
            </div>
            <div>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Your Message"
                className="w-full rounded-xl border border-border px-4 py-3 text-sm outline-none focus:border-primary/40 focus:ring-2 focus:ring-primary/10 transition-all resize-none"
              />
            </div>
            <Button variant="primary" type="submit" className="w-full">
              <Send size={18} />
              {submitted ? "Opening WhatsApp..." : "Send Message"}
            </Button>
          </motion.form>

          {/* Google Maps */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl border border-border overflow-hidden bg-accent/20 min-h-[300px] flex flex-col"
          >
            <div className="flex-1 min-h-[320px] relative">
              <iframe
                src={`https://maps.google.com/maps?q=${encodeURIComponent(business.address)}&hl=en&z=16&output=embed`}
                title="The Gifting Hub Location"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="p-4 bg-card border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-sm text-text-light">{business.address}</span>
              <div className="flex gap-2 shrink-0">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.open(business.googleMapsUrl, "_blank")}
                >
                  <MapPin size={16} />
                  Directions
                </Button>
                <Button
                  variant="whatsapp"
                  size="sm"
                  onClick={() => openWhatsApp(business.whatsapp)}
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
