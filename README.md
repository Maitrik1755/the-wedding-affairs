# Photography Portfolio Template

A responsive, editorial wedding photography & films portfolio built with **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Quick Start

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Easy Customization Guide

### 1. Edit Text, Brand, Contact Details & Links
All copy, titles, descriptions, stats, testimonials, navigation items, social links, phone numbers, and email addresses are stored in one centralized file:

- `src/config/siteConfig.ts`

Inside `siteConfig.ts`, update:
- **`brand`** – Photographer/studio name (`nameFirst`, `nameItalic`), optional custom `logoUrl`
- **`hero`** – Eyebrow, headline, subtitle, CTA buttons, and hero background image
- **`about`** – Bio paragraphs, team stats, portrait image, and CTA
- **`portfolio`** – Categories (`Pre-Wedding`, `Wedding`), couple collections, client reviews, and gallery photo arrays
- **`featured`** – Highlighted editorial frames
- **`services`** – Photography/film packages and enquiry links
- **`whyChooseUs`** – Numbered highlights (`01`–`04`)
- **`philosophy`** – Brand quote
- **`videoTestimonials`** – Couple film cards (add a `youtubeId` to embed a YouTube video, or keep thumbnail previews)
- **`instagram`** – Handle, profile URL, and preview tiles
- **`contact` & `footer`** – Phone, WhatsApp number (`WHATSAPP_NUMBER`), email, office address, social links, and copyright

### 2. Replace Placeholder Photographs
Drop your own photographs into the organized `public/images/` folders (keeping the same filenames or updating paths in `src/config/siteConfig.ts`):

- `public/images/hero/` – Hero background (`hero-cover.jpg`)
- `public/images/about/` – Studio/couple portrait (`studio-portrait.jpg`)
- `public/images/portfolio/` – Collection cover cards (`prewedding-1.jpg`..`5`, `wedding-1.jpg`..`3`)
- `public/images/gallery/` – Collection gallery photos (`gallery-1.jpg`..`6`)
- `public/images/featured/` – Featured frames (`featured-1.jpg`..`3`)
- `public/images/services/` – Service card photos (`candid.jpg`, `traditional.jpg`, `cinematic.jpg`, `prewedding.jpg`)
- `public/images/instagram/` – Instagram grid tiles (`insta-1.jpg`..`3`)
