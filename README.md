# Estia — Landing

Premium dark-mode landing for an AI-powered real estate sales assistant focused on WhatsApp + Instagram automation.

## Stack

- Next.js 14 (App Router)
- Tailwind CSS
- Framer Motion
- lucide-react icons
- TypeScript

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Build

```bash
npm run build
npm run start
```

## Structure

```
app/
  layout.tsx        # Root layout, fonts, BackgroundFX, Navbar, Footer
  page.tsx          # Composes all sections
  globals.css       # Glass, noise, glow utilities
components/
  Navbar.tsx
  BackgroundFX.tsx  # Floating green orbs + particles
  Hero.tsx
  hero/
    ConversationMockup.tsx
    PropertyCard.tsx
    AIProcessingBadge.tsx
    AudioWave.tsx
  Features.tsx
  HowItWorks.tsx
  Architecture.tsx
  Roadmap.tsx
  Process.tsx
  FinalCTA.tsx
  Footer.tsx
  SectionLabel.tsx
```

## Design system

- Matte dark background (#070809), never pure black
- Soft green ambient glow accent (#34f5a8)
- Glassmorphism cards (`.glass`, `.glass-strong`)
- SVG fractal noise overlay
- Fine grid background masked radially
- Subtle floating particles + drifting orbs
