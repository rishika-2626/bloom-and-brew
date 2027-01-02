# Bloom & Brew ☕

**Good coffee. Good food. Better mornings.**

A modern, responsive café website designed for a fictional specialty coffee and all-day brunch brand. Bloom & Brew combines minimal aesthetics, warm colours and intuitive navigation to create an inviting digital experience.

## Live Demo

[Explore Bloom & Brew](https://bloom-and-brew-one.vercel.app/)

## Screenshots

### Homepage
![Homepage](docs/screenshots/homepage.webp)

### Menu
![Menu](docs/screenshots/menu.webp)

### About
![About](docs/screenshots/about.webp)

## Features

- Responsive, mobile-first design
- Custom café branding and visual identity
- Interactive menu with category-based filtering
- About page with brand storytelling
- Filterable photo gallery with fullscreen lightbox
- Reservation enquiry form with input validation
- Smooth animations and transitions
- Accessible navigation and reduced-motion support
- Custom 404 page
- Page-specific metadata

## Tech Stack

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type safety |
| Vite | Development and build tooling |
| Tailwind CSS | Responsive styling |
| Motion | Animations |
| React Router | Client-side routing |
| Lucide React | Icons |
| Vercel | Deployment |

## Design Philosophy

Bloom & Brew embraces a warm, minimal aesthetic inspired by contemporary specialty cafés.

- **Typography:** Playfair Display and DM Sans
- **Colour palette:** Ivory, sand, sage, caramel and charcoal
- **Visual approach:** Natural photography, generous whitespace and subtle motion

## Performance

The website incorporates several performance optimisations:

- WebP image compression
- Image assets reduced from approximately 14 MB to 1.6 MB
- Route-based code splitting
- Self-hosted fonts
- Lazy loading for non-critical images

### Lighthouse Results

Local production build, mobile audit:

| Metric | Score |
|---|---:|
| Performance | 84/100 |
| Accessibility | 95/100 |
| Best Practices | 100/100 |
| SEO | 58/100 |

Search engine indexing is intentionally disabled because this website represents a fictional business.

## Getting Started

Clone the repository and navigate to the project directory.

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
bloom-and-brew/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── types/
│   ├── utils/
│   ├── App.tsx
│   └── index.css
├── vercel.json
└── README.md
```

## Customisation

The website is designed with reusable components and centralised content, making it adaptable to cafés, restaurants, bakeries and other hospitality businesses.

Brand information, menu items, gallery photographs, opening hours and contact details can be customised for individual businesses.

## Disclaimer

Bloom & Brew is an independent portfolio project representing a fictional café. Menu prices, business information and reservation functionality are for demonstration purposes only.

The reservation form does not transmit information or create actual bookings.

---

Designed and developed by **Rishika Thatipamula**.