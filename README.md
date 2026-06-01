# 🌸 Apna Buddy — Website

A heartfelt community website built with **React + Vite**.

## ✨ Features
- Animated mandala flower loader
- Floating hearts background
- Scroll-reveal animations
- Animated stat counters
- Hero, About, Community & Contact sections
- Warm light/dark gradient design
- Fully responsive (mobile-friendly)

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for production
```bash
npm run build
```

### 4. Preview production build
```bash
npm run preview
```

## 📁 Project Structure

```
apna-buddy/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx          # Entry point
    ├── App.jsx           # Root component
    ├── index.css         # Global styles & CSS variables
    ├── hooks/
    │   └── useReveal.js  # Scroll reveal hook
    └── components/
        ├── Loader.jsx    # Animated loader screen
        ├── Loader.css
        ├── Navbar.jsx    # Fixed navigation bar
        ├── Navbar.css
        ├── Hero.jsx      # Hero section with stats
        ├── Hero.css
        ├── About.jsx     # About / Our Story section
        ├── About.css
        ├── Community.jsx # Community pillars & testimonials
        ├── Community.css
        ├── Contact.jsx   # Contact form & channels
        ├── Contact.css
        ├── Footer.jsx    # Footer with links & socials
        └── Footer.css
```

## 🎨 Color Palette

| Color        | Hex       | Usage                        |
|--------------|-----------|------------------------------|
| Terracotta   | `#C96A42` | Primary brand, buttons       |
| Rose         | `#E8896A` | Gradients, hover states      |
| Blush        | `#F2C4A8` | Soft highlights              |
| Gold         | `#D4A853` | Accents, community section   |
| Cream        | `#FDF8F2` | Page background              |
| Midnight     | `#2C1F17` | Dark sections, footer        |
| Sage         | `#7BAE8A` | Value chips, accents         |
| Sky          | `#8BB8D4` | Loader petals                |

## 🌐 Deploy for Free

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
1. Run `npm run build`
2. Drag the `dist/` folder to [netlify.com/drop](https://netlify.com/drop)

---

Made with 💛 for a kinder world — **Apna Buddy**
