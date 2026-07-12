# Crystal Shine Car Wash

A premium, animated marketing site for a car wash & detailing business, built with Next.js 16 (App Router), TypeScript, and Tailwind CSS v4.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site. `npm run build && npm run start` runs a production build.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **Tailwind CSS v4** (CSS-first `@theme` config in `src/app/globals.css`)
- **Framer Motion** for scroll reveals and micro-interactions
- **React Hook Form** for the Booking and Contact forms
- **Swiper** for the testimonials carousel
- **next-themes** for dark mode
- **lucide-react** / **react-icons** for iconography

## Structure

- `src/app/*` — one route per page (Home, About, Services, Pricing, Gallery, Testimonials, Booking, Contact, FAQ, Privacy Policy, Terms) plus `sitemap.ts`, `robots.ts`, and `api/booking` / `api/contact` route handlers (currently mocked — wire these up to your real backend/email provider).
- `src/components/*` — grouped by feature (`layout`, `home`, `services`, `pricing`, `gallery`, `testimonials`, `booking`, `contact`, `ui`).
- `src/data/*` — editable content for services, pricing, testimonials, gallery, and FAQ.
- `src/lib/site-config.ts` — business info (name, contact details, hours, social links, nav) in one place.

## Notes

- Visuals (hero, gallery, cards) use custom SVG illustrations, gradients, and glassmorphism instead of stock photography, since no real brand photos were provided. Swap in real photos via `next/image` — `images.remotePatterns` in `next.config.ts` is already pre-configured for Unsplash/Pexels.
- Fonts intentionally use the system font stack (no `next/font/google`) so the build never depends on network access to Google Fonts.
