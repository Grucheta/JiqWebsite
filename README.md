# JIQ — Showcase Website

Showcase website for handmade jewelry and embroidery creations. Built with Next.js, TypeScript, and Tailwind CSS, with a floral theme throughout.

## Tech Stack

| Tech | Role |
|---|---|
| **Next.js 14** (App Router) | React framework with SSR/SSG, great for SEO |
| **TypeScript** | Static typing for reliability |
| **Tailwind CSS** | Utility-first CSS for fast, consistent styling |
| **Jest + Testing Library** | Unit tests |

## Project Structure

```
JiqWebsite/
├── public/
│   ├── images/             # Creation images (put your photos here)
│   └── fonts/              # Custom fonts (Poster Bodoni BT)
├── src/
│   ├── app/                # Pages (Next.js App Router)
│   │   ├── layout.tsx      # Global layout (navbar + footer)
│   │   ├── page.tsx        # Home page (hero + featured)
│   │   ├── creations/      # Gallery page with filters
│   │   ├── about/          # About page
│   │   ├── contact/        # Contact page with form
│   │   └── not-found.tsx   # Custom 404 page
│   ├── components/         # Reusable React components
│   │   ├── Navbar.tsx      # Responsive navigation bar
│   │   ├── Footer.tsx      # Page footer
│   │   ├── JewelryCard.tsx # Creation card (image + info)
│   │   ├── CategoryFilter.tsx # Category filter buttons
│   │   ├── ContactForm.tsx # Contact form (mailto)
│   │   └── FlowerDecorations.tsx # Floral SVG decorations
│   ├── data/
│   │   └── jewelry.ts      # ⭐ Creation catalog (edit here!)
│   └── lib/
│       └── config.ts       # ⭐ Site config (name, email, etc.)
├── __tests__/              # Unit tests
│   ├── jewelry.test.ts     # Catalog & helper tests
│   ├── config.test.ts      # Configuration tests
│   └── components.test.tsx # React component tests
├── tailwind.config.js      # Color theme (gold, rose, sage)
├── jest.config.js          # Jest configuration
└── package.json
```

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Site is available at http://localhost:3000
```

## How to Add a Creation

All content management is done in **one file**: `src/data/jewelry.ts`

### 1. Add the photo

Place the image in `public/images/` (e.g. `my-necklace.jpg`)

### 2. Add the entry to the catalog

Open `src/data/jewelry.ts` and add an object to the `creationPieces` array:

```typescript
{
  id: "my-new-necklace",                   // Unique ID (no spaces)
  name: "My New Necklace",                  // Display name
  description: "Description of the piece",  // Short text
  category: "necklace",                     // necklace | bracelet | earring | ring | embroidery | other
  imagePath: "/images/my-necklace.jpg",     // Path to the photo
  featured: true,                           // true = shown on the home page
  materials: ["Gold", "Pearls"],            // List of materials used
}
```

## Site Customization

Edit `src/lib/config.ts` to change:

- **siteName**: Site name (displayed in the navbar and title)
- **tagline**: Slogan on the home page
- **description**: SEO description for search engines
- **contactEmail**: Email shown on the contact page
- **social**: Social media links (Instagram, Facebook, Pinterest)

## Available Scripts

```bash
npm run dev          # Development server (hot reload)
npm run build        # Production build
npm run start        # Start production build
npm run lint         # Check code (ESLint)
npm test             # Run tests
npm run test:watch   # Tests in watch mode (auto-rerun)
npm run test:coverage # Tests with coverage report
```

## Deployment

The site can be easily deployed to:

- **[Vercel](https://vercel.com)** (recommended, free) — connect your GitHub repo and you're done
- **Netlify** — similar to Vercel
- **Any static host** — after `npm run build`, deploy the `.next/` folder

## Color Palette

The theme uses an elegant floral palette:

- **Gold** (#de9029 → shades 50-900) — primary accent color
- **Rose** (#f43f5e → shades 50-600) — floral pink accents
- **Sage** (#788a64 → shades 50-600) — leafy green touches
- **Cream** (#faf7f2) — page background
- **Charcoal** (#2d2d2d) — main text

## Font

The site uses **Poster Bodoni BT** as the primary serif font. Place your font file in `public/fonts/PosterBodoniBT-Roman.woff2`. Falls back to Georgia if the font file is missing.
