# RagZAI — AI Company Website

A modern, high-converting marketing website for RagZAI built with Next.js, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework:** Next.js 14
- **Styling:** Tailwind CSS + Custom CSS Variables
- **Animations:** Framer Motion
- **Fonts:** Syne (headings) + DM Sans (body) via Google Fonts

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — Hero, use cases, testimonials, pricing, FAQ |
| `/services` | AI services breakdown (6 service cards) |
| `/products` | Product showcase (6 AI products with pricing) |
| `/about` | Mission, vision, founder message, why us |
| `/blog` | Blog/insights grid |
| `/contact` | Contact form + consultation CTA |

## Project Structure

```
ragzai/
├── components/
│   ├── Cards.js       # Reusable card components (UseCase, Testimonial, Service, Product, Pricing)
│   ├── Footer.js      # Site-wide footer
│   ├── Layout.js      # Page wrapper with Navbar + Footer
│   └── Navbar.js      # Responsive navigation with mobile menu
├── pages/
│   ├── _app.js        # Global app wrapper
│   ├── _document.js   # HTML document with SEO meta tags
│   ├── index.js       # Home page
│   ├── services.js    # Services page
│   ├── products.js    # Products page
│   ├── about.js       # About page
│   ├── blog.js        # Blog page
│   └── contact.js     # Contact page
├── styles/
│   └── globals.css    # Global CSS, design tokens (CSS variables), utility classes
├── public/            # Static assets (add favicon.ico, og-image.png here)
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# 1. Navigate into the project folder
cd ragzai

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm run start
```

## Customization

### Brand Colors
Edit CSS variables in `styles/globals.css`:
```css
:root {
  --accent: #f97316;    /* Primary orange */
  --accent2: #8b5cf6;   /* Purple */
  --accent3: #06d6a0;   /* Green */
}
```

### Content
All copy is inline in each page file under `pages/`. Update arrays like `useCases`, `testimonials`, `products`, etc.

### Fonts
Change fonts in `styles/globals.css` and `tailwind.config.js` under `fontFamily`.

## Integrations

### Calendly
Replace the placeholder in `pages/contact.js`:
```jsx
// Add Calendly inline widget
<div className="calendly-inline-widget" data-url="https://calendly.com/YOUR_LINK" />
```

### Stripe
Add payment links to product CTA buttons in `pages/products.js` and pricing cards in `pages/index.js`.

### Analytics
Add Google Analytics or Plausible to `pages/_document.js` in the `<Head>`.

### Contact Form Backend
The form in `pages/contact.js` currently shows a success state. Connect to:
- **Resend / SendGrid** for email
- **Formspree** for a quick no-backend solution
- A Next.js API route at `pages/api/contact.js`

## Deployment

### Vercel (Recommended)
```bash
npm i -g vercel
vercel
```

### Other Platforms
```bash
npm run build
# Deploy the .next folder
```

## License
MIT — free to use and modify for commercial projects.
