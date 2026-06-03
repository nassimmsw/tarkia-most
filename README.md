# Terkia Mostefai — Lifestyle Creator Portfolio

A modern, interactive React portfolio website for lifestyle content creator Terkia Mostefai.

## Features

- ✨ Fully responsive design optimized for mobile (430px max-width)
- 🎨 Beautiful gradient animations and parallax effects
- 📊 Animated stats counters
- 🎬 Interactive content tiles with bottom sheet modals
- 🚀 Smooth scroll animations and reveal effects
- 📱 Touch-friendly interactions
- ⚡ Built with React 18 + TypeScript + Vite

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool & dev server
- **CSS3** - Styling with custom properties and animations

## Project Structure

```
terkia-portfolio-react/
├── src/
│   ├── components/
│   │   ├── ProgressBar.tsx/css    # Scroll progress indicator
│   │   ├── BackToTop.tsx/css      # Back to top button
│   │   ├── Hero.tsx/css           # Hero section with avatar
│   │   ├── Ticker.tsx/css         # Animated ticker tape
│   │   ├── Stats.tsx/css          # Live stats with count-up animation
│   │   ├── About.tsx/css          # About section
│   │   ├── ContentGrid.tsx/css    # Content portfolio grid
│   │   ├── Collabs.tsx/css        # Brand collaborations
│   │   ├── Connect.tsx/css        # Social links & footer
│   │   └── BottomSheet.tsx/css    # Modal for content details
│   ├── App.tsx                    # Main app component
│   ├── App.css                    # Global styles
│   ├── index.css                  # Font imports
│   └── main.tsx                   # App entry point
├── index.html
├── package.json
└── vite.config.ts
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The site will be available at `http://localhost:5173` (or next available port)

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Key Features Explained

### Parallax Effects
- Floating blobs in hero section
- Ghost text elements that move on scroll
- Smooth parallax scrolling on various elements

### Animations
- Gradient progress bar
- Spinning avatar border
- Count-up animations for stats
- Reveal animations on scroll
- Ticker tape animations

### Interactive Elements
- Content tiles with hover/active states
- Bottom sheet modal with touch drag-to-close
- Social media links
- CTA buttons for collaborations

### Accessibility
- Semantic HTML
- ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly

## Customization

### Colors
All colors are defined as CSS custom properties in `App.css`:
- `--pink`: Primary brand color
- `--mint`: Secondary accent
- `--purple`: Tertiary accent
- `--yellow`: Highlight color

### Content
Update content in respective component files:
- Stats numbers: `Stats.tsx`
- About text: `About.tsx`
- Social links: `Connect.tsx`
- Content tiles: `ContentGrid.tsx`

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Supports touch interactions
- Requires JavaScript enabled

## License

© 2026 Terkia Mostefai

---

Made with 💕 in Algeria 🇩🇿
