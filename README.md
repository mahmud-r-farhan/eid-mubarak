# 🌙 Eid-ul-Fitr 2026 - Celebration Portal

A stunning, interactive web experience to celebrate **Eid-ul-Fitr 2026** — built with React, Tailwind CSS, and Framer Motion. Create personalized Eid greeting cards, request Eidi with beautifully crafted cards, explore Eid traditions, and immerse yourself in the spirit of Eid.

> *"May Allah accept your good deeds, forgive your transgressions, and ease the suffering of all peoples around the globe."*

---

## ✨ Features

### 🎨 Eid Card Studio
- **6 luxurious templates** — Imperial Gold, Sacred Emerald, Celestial Blue, Rose Ivory, Amethyst Dusk, Pearl Silver
- **Islamic geometric patterns** and ornamental corner art
- **Upload your photo** — circular portrait with gold/accent border
- **Arabic greetings** — عيد مبارك or تقبل الله منا ومنكم (or none)
- **Custom blessing message**
- **High-resolution export** — 1080×1080px PNG at 2x pixel ratio
- **Confetti celebration** on download 🎊

### 🧧 Eidi Request Generator
- **6 funny pre-written reasons** + custom reason input
- **Personal note** — optional message that appears on the card
- **4 elegant card themes** — Golden Night, Sacred Green, Celestial, Rose Ivory
- **Suggested amount** field (optional)
- **Downloadable PNG card** — 1120×640px, ready to send

### 📖 Eid Day Guide
- Step-by-step Islamic guide on how to celebrate Eid
- Covers Ghusl, Zakat-ul-Fitr, Eid Salah, greetings, Eidi, and gratitude
- Beautiful timeline layout with color-coded sections
- Important reminders and closing Dua

### 🕌 Traditions & Celebrations
- Rich content about Eid-ul-Fitr traditions
- Animated cards with `whileInView` scroll animations
- Celebration events section

### 🎆 Animated Background
- Twinkling stars and swinging lanterns
- Pre-computed positions (performance-optimized)
- Emerald & gold color palette

---


[![Screenshot-2026-03-11-175701.png](https://i.postimg.cc/BZNwg2ns/Screenshot-2026-03-11-175701.png)](https://postimg.cc/yWgP6gRr)

[![Chat-GPT-Image-Mar-11-2026-07-33-13-PM.png](https://i.postimg.cc/gjDJwNV6/Chat-GPT-Image-Mar-11-2026-07-33-13-PM.png)](https://postimg.cc/V0J1p9HY)

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | Component-based UI |
| **Vite** | Lightning-fast dev & build |
| **Tailwind CSS** | Utility-first styling |
| **Framer Motion** | Smooth animations & transitions |
| **html-to-image** | Card export to PNG |
| **canvas-confetti** | Celebration effects |
| **Lucide React** | Icon system |

---

## 📁 Project Structure

```
src/
├── App.jsx                    # Main app with section layout
├── main.jsx                   # Entry point
├── index.css                  # Global styles & animations
├── components/
│   ├── IslamicArt.jsx         # Shared SVG art (patterns, crescents, stars, dividers)
│   ├── cardStyles.js          # Shared styles & utilities for card components
│   ├── CardStudio.jsx         # Eid card creation studio
│   ├── EidiRequest.jsx        # Eidi request card generator
│   ├── EidGuide.jsx           # Step-by-step Eid day guide
│   ├── HeroSection2026.jsx    # Hero section with countdown
│   ├── AnimatedBackground.jsx # Stars & lanterns background
│   ├── Traditions.jsx         # Eid traditions section
│   ├── CelebrationEvents.jsx  # Events & celebrations
│   └── Footer.jsx             # Footer with Islamic patterns
└── data/
    └── data.js                # Traditions & celebrations data
```

---

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/mahmud-r-farhan/eid-mubarak.git
cd eid-mubarak

# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

---

## 📱 Responsive Design

Fully responsive across all devices:
- **Mobile** (≤420px) — Single column, scaled card preview, stacked layouts
- **Tablet** (421–900px) — Optimized scaling and spacing
- **Desktop** (900px+) — Two-column card studio with sticky preview

---

## 🎨 Design System

- **Color Palette**: Deep emerald (`#022c22`) + Gold (`#D4AF37`)
- **Typography**: Cinzel Decorative (titles), Crimson Text (body), Amiri (Arabic)
- **Glassmorphism**: Frosted glass panels with backdrop blur
- **Islamic Art**: Custom SVG geometric patterns, ornamental corners, crescent moons, eight-point stars

---

## 📜 Blessing

```
"May this blessed Eid fill your heart with joy,
your home with warmth, and your life with
endless blessings. Eid Mubarak!"
```

---

## Eid Mubarak! 🌙✨

> *"Taqabbal Allahu minna wa minkum"* — May Allah accept from us and from you.

Made with ❤️ by [Mahmud R.](https://github.com/mahmud-r-farhan)
