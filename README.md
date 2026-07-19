# Culinary League 2026 — Redesign

A bold, modern redesign of the Culinary League event website. Dark luxury aesthetic with premium typography, fluid animations, and seamless user experience.

## 🎨 Design Direction

**Aesthetic**: Dark luxury sports event platform
- **Color Palette**: Deep ink blacks, flame orange, amber gold, platinum whites
- **Typography**: Playfair Display (display) + Montserrat (sans)
- **Vibe**: Premium, energetic, championship-focused
- **Motion**: Framer Motion for smooth, sophisticated animations

## 🚀 Quick Start

```bash
# Install dependencies
npm install
# or
yarn install

# Start development server
npm run dev
# Runs on http://localhost:3002

# Build for production
npm run build

# Start production server
npm start
```

## 📁 Project Structure

```
culinary-league-redesign/
├── app/
│   ├── layout.tsx          # Root layout with font setup
│   ├── page.tsx            # Main page composition
│   ├── globals.css         # Global styles & utilities
│   └── favicon.ico
├── components/
│   ├── Hero.tsx            # Landing hero section
│   ├── About.tsx           # About + stats
│   ├── EventDetails.tsx    # Event highlights
│   ├── Sponsors.tsx        # Partner showcase
│   ├── Contact.tsx         # Contact form with emailjs
│   └── Footer.tsx          # Footer with links
├── public/                 # Static assets (to add)
├── tailwind.config.ts      # Tailwind theme + extensions
├── tsconfig.json           # TypeScript config
├── next.config.mjs         # Next.js config
└── package.json            # Dependencies
```

## 🎯 Features

- **Responsive Design**: Mobile-first, fully responsive layout
- **Animations**: Framer Motion for page scroll reveals, hover effects, staggered reveals
- **Contact Form**: EmailJS integration for instant message delivery
- **Dark Theme**: Premium dark UI with custom color tokens
- **Typography**: Google Fonts (Playfair Display + Montserrat)
- **Performance**: Next.js optimization, image lazy-loading ready

## 🎭 Sections

1. **Hero** — Bold headline, event info card, CTA buttons
2. **About** — Stats grid, value propositions
3. **Event Details** — Highlights, venue/date info
4. **Sponsors** — Partner showcase (placeholder grid)
5. **Contact** — Contact form + info cards
6. **Footer** — Links, social, copyright

## 🔧 Tech Stack

- **Next.js 14.2.15** — React framework
- **TypeScript** — Type safety
- **Tailwind CSS 3.4.14** — Utility-first CSS
- **Framer Motion 11.11** — Animation library
- **EmailJS 4.4.1** — Email delivery
- **Lenis 1.1.16** — Smooth scrolling (optional)

## 📧 EmailJS Setup

Contact form uses EmailJS. Already pre-configured with the existing service IDs from the Culinary app.

Update in `components/Contact.tsx` if needed:
```typescript
await emailjs.send(
  "service_vu9nhui",        // Service ID
  "template_g6wd567",       // Template ID
  templateParams,
  "Ls8HTlnAMkyl7Ss-J"       // Public Key
);
```

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` → `theme.extend.colors`:
```typescript
flame: "#E84D25",      // Primary accent
amber: "#F5A623",      // Secondary
ink: "#0A0E1A",        // Dark background
cream: "#F9F9F7",      // Light text
```

### Typography
- Display font: **Playfair Display** (serif)
- Body font: **Montserrat** (sans)

Change in `app/layout.tsx` under `Playfair_Display` and `Montserrat` imports.

### Animations
Framer Motion animations are in each component. Adjust:
- `duration`: animation speed
- `delay`: stagger timing
- `transition`: easing function

## 📱 Responsive Breakpoints

- Mobile: `<640px`
- Tablet: `640px - 1024px`
- Desktop: `>1024px`

Uses Tailwind's `md:` and `lg:` prefixes.

## 🚀 Deployment

### Vercel (Recommended)

```bash
vercel deploy
```

### Manual Build

```bash
npm run build
npm start
```

## 📝 SEO

Metadata configured in `app/layout.tsx`:
- Title: "Culinary League 2026 | Premium Cooking Championship"
- Description: Event details + call-to-action
- Viewport & theme-color meta tags

Add Open Graph tags in layout if needed for social sharing.

## 🤝 Contributing

This is a redesign of the Culinary League event platform. Follows the same pattern as `pastryqueenindia-redesign`.

## 📄 License

© 2026 Culinary League. Presented by Agropure.

---

**Built with ❤️ using Next.js + Framer Motion**
