# IMAC AT HOME — Next.js SEO-Optimized Website

A modern, high-performance, and SEO-friendly implementation of **IMAC AT HOME** (Healthcare & Nursing at Home in Mumbai Metropolitan Region), built with **Next.js 15 (App Router)**, **Pure JavaScript (JSX)**, and **Vanilla CSS** (zero Tailwind dependencies).

---

## 🌟 Highlights & Features

- **SEO & Performance Engineered:**
  - **Full Static Site Generation (SSG)**: Pre-renders all 20 pages at build time for instant page loads and maximum crawlability.
  - **Comprehensive JSON-LD Schemas**:
    - `MedicalBusiness` & `HomeHealthService` schema on all pages
    - `MedicalProcedure` / `Service` schema for each healthcare offering
    - `FAQPage` schema on every service and area page for Google Rich Snippets
    - `BreadcrumbList` schema for structured search result display
  - **Automated XML Sitemap & Robots.txt**: Dynamic routes at `/sitemap.xml` and `/robots.txt`.
  - **Open Graph & Twitter Cards**: Complete social sharing cards with metadata and branded imagery.
  - **Font Optimization**: Uses `next/font/google` with `Poppins` and `Inter` for zero cumulative layout shift (CLS).

- **Multi-Page Routing Architecture:**
  - `/` — Homepage (Hero, Booking bar, 4 Services, Why Choose Us, Photo Mosaic, How it Works, Bedside Carousel, Care Plans, Area Coverage, FAQ, CTA)
  - `/nursing` — Nursing at Home (Injections, IV therapy, wound care, catheter, shift plans)
  - `/attendant` — Patient Attendant at Home (Bathing, mobility, companionship, 24h care)
  - `/equipment` — Medical Equipment on Rent (Hospital beds, oxygen concentrators, BiPAP/CPAP, patient monitors, wheelchairs)
  - `/icu` — ICU Setup at Home (Doctor-led critical care, suitability checklist, itemised pricing table)
  - `/area` — Local Coverage Hub with interactive region switcher
  - `/area/[slug]` — Dedicated landing pages for **Thane**, **Andheri**, **Mumbai**, **Navi Mumbai**, and **Panvel** for hyper-local SEO.
  - `/about` — About Us, Mission, Vision, and Healthcare Standards
  - `/contact` — Contact channels, phone, WhatsApp, email, and callback form
  - `/terms` & `/privacy` — Terms & Conditions and Privacy Policy

- **Interactive User Experience:**
  - Sticky header with animated services dropdown and responsive mobile drawer
  - Hero section with floating credential badges and care heart pulse indicator
  - Interactive multi-field callback request bar
  - Touch-friendly, auto-sliding photo carousel
  - Expandable FAQ accordions
  - Bottom quick-action bar for mobile devices (Direct Call, WhatsApp, Callback)
  - Notification toast system for form interactions

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build
```bash
npm run build
npm run start
```

### 4. Deploy to Netlify
The repository includes a ready-to-deploy [`netlify.toml`](file:///Users/manojbose/Desktop/Arghya_Work/IMAC/netlify.toml) configured with:
- Next.js 15 App Router runtime plugin (`@netlify/plugin-nextjs`)
- Node.js 20 LTS runtime environment
- Global security and caching headers for static chunks and images
To deploy:
- Push the repository to GitHub/GitLab and link it to Netlify, or run `npx netlify deploy --prod`.

---

## 📁 Project Structure

```
├── public/
│   └── images/
│       └── logo.png              # IMAC AT HOME high-res logo
├── src/
│   ├── app/
│   │   ├── about/page.jsx        # About page
│   │   ├── area/
│   │   │   ├── [slug]/page.jsx   # Local SEO dynamic area pages (Thane, Andheri, etc.)
│   │   │   ├── area.css          # Area selector styles
│   │   │   └── page.jsx          # Area coverage hub
│   │   ├── attendant/page.jsx    # Patient attendant page
│   │   ├── blog/
│   │   │   ├── [slug]/page.jsx   # HubSpot-style single blog post with Table of Contents & Comparison Table
│   │   │   ├── [slug]/singleBlog.css # Single article styles
│   │   │   ├── blog.css          # Blog hub styles
│   │   │   └── page.jsx          # Blog list page with category filters & featured article
│   │   ├── contact/page.jsx      # Contact page
│   │   ├── equipment/page.jsx    # Medical equipment on rent page
│   │   ├── icu/page.jsx          # ICU setup at home page
│   │   ├── nursing/page.jsx      # Nursing at home page
│   │   ├── not-found.jsx         # 404 page
│   │   ├── privacy/page.jsx      # Privacy policy
│   │   ├── terms/page.jsx        # Terms & conditions
│   │   ├── globals.css           # Global tokens, reset, frame, grids & primitives
│   │   ├── layout.jsx            # Global layout, fonts & metadata
│   │   ├── page.jsx              # Homepage
│   │   ├── robots.js             # robots.txt generator
│   │   └── sitemap.js            # sitemap.xml generator
│   ├── components/
│   │   ├── AreaLinksSection/     # AreaLinksSection.jsx, AreaLinksSection.css, index.js
│   │   ├── BlogAuthorBio/        # BlogAuthorBio.jsx, BlogAuthorBio.css, index.js
│   │   ├── BlogCard/             # BlogCard.jsx, BlogCard.css, index.js
│   │   ├── BlogShareBar/         # BlogShareBar.jsx, BlogShareBar.css, index.js
│   │   ├── BlogTable/            # BlogTable.jsx, BlogTable.css, index.js
│   │   ├── BlogTableOfContents/  # BlogTableOfContents.jsx, BlogTableOfContents.css, index.js
│   │   ├── BookingBar/           # BookingBar.jsx, BookingBar.css, index.js
│   │   ├── CallbackForm/         # CallbackForm.jsx, CallbackForm.css, index.js
│   │   ├── CarouselSection/      # CarouselSection.jsx, CarouselSection.css, index.js
│   │   ├── CtaSection/           # CtaSection.jsx, CtaSection.css, index.js
│   │   ├── FaqSection/           # FaqSection.jsx, FaqSection.css, index.js
│   │   ├── Footer/               # Footer.jsx, Footer.css, index.js
│   │   ├── Header/               # Header.jsx, Header.css, index.js
│   │   ├── Hero/                 # Hero.jsx, Hero.css, index.js
│   │   ├── Icons/                # Icons.jsx, index.js
│   │   ├── InnerHero/            # InnerHero.jsx, InnerHero.css, index.js
│   │   ├── JsonLd/               # JsonLd.jsx, index.js
│   │   ├── MobileActionBar/      # MobileActionBar.jsx, MobileActionBar.css, index.js
│   │   ├── PhotoMosaic/          # PhotoMosaic.jsx, PhotoMosaic.css, index.js
│   │   ├── PlansSection/         # PlansSection.jsx, PlansSection.css, index.js
│   │   ├── ServicesGrid/         # ServicesGrid.jsx, ServicesGrid.css, index.js
│   │   ├── StepsSection/         # StepsSection.jsx, StepsSection.css, index.js
│   │   ├── Toast/                # Toast.jsx, Toast.css, index.js
│   │   ├── WhyChooseUs/          # WhyChooseUs.jsx, WhyChooseUs.css, index.js
│   │   └── index.js              # Barrel export for all components
│   └── data/
│       ├── blogData.js           # Blog repository & data models (ready for backend API)
│       └── siteData.js           # Centralised site content & metadata
├── jsconfig.json
├── next.config.mjs
└── package.json
```
