# The Gifting Hub

A premium, modern business website for **The Gifting Hub** — a gifting brand showcasing products and allowing customers to place orders through WhatsApp.

## Tech Stack

- **Next.js 15** (App Router)
- **React 19** + **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion** + **GSAP** (animations)
- **Swiper.js** (carousels)
- **Local JSON** data files
- **Browser Local Storage** for cart

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/              # Next.js app router pages
├── components/
│   ├── layout/       # Header, Footer, SplashScreen
│   ├── sections/     # Page sections (Hero, Categories, etc.)
│   └── ui/           # Reusable UI components
├── context/          # React context (Cart)
├── data/             # JSON data files (products, categories, etc.)
├── hooks/            # Custom hooks
├── lib/              # Utilities, storage, animations
└── types/            # TypeScript type definitions
```

## Customization

To adapt this for another client, update:

1. **`src/data/business.json`** — Business name, contact info, social links
2. **`src/data/products.json`** — Product catalog
3. **`src/data/categories.json`** — Product categories
4. **`src/app/globals.css`** — Color palette in `@theme`
5. **`src/components/ui/Logo.tsx`** — Logo component
6. **Images** — Replace Unsplash placeholders with client images

## Features

- Premium animated splash screen
- Sticky glassmorphism header
- Hero slider with parallax
- Category cards with hover effects
- Product grid with search, filter, sort, pagination
- Product detail modal
- Shopping cart (localStorage)
- WhatsApp checkout integration
- Customer reviews carousel
- Instagram reels section
- Contact form
- Fully responsive design

## Built by

Sensea Technology
