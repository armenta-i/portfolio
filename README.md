# Glitchcore Portfolio

A cutting-edge portfolio website inspired by glitchcore aesthetics, featuring experimental design patterns, RGB split effects, smooth animations with Framer Motion, and a cyberpunk-inspired interface.

## Key Features

- **Glitch Text Effects** - Randomized RGB split text animations
- **Custom RGB Cursor** - Chromatic aberration cursor following mouse movement
- **Canvas Noise Background** - Real-time animated grain texture
- **CRT Scanlines** - Retro monitor effect overlay
- **Smooth Scroll Animations** - Framer Motion powered transitions
- **Responsive Grid System** - Adaptive layouts for all screen sizes
- **Project Showcase** - Interactive project cards with hover effects
- **Skills Marquee** - Infinite scrolling technology stack
- **Loading Screen** - Glitched initialization sequence

## Tech Stack

- **React 18** - Component-based UI library
- **Framer Motion** - Production-ready animation library
- **Vite** - Lightning-fast build tool
- **Custom CSS** - Glitchcore aesthetic styling
- **Canvas API** - Real-time noise generation

## Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup

1. Clone or download the project files

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser to `http://localhost:3000`

## Project Structure

```
glitchcore-portfolio/
├── src/
│   ├── main.jsx          # Entry point
│   ├─── Portfolio.jsx    # Main portfolio component
|   └─── portfolio.css    # Portfolio component css
├── index.html            # HTML template
├── package.json          # Dependencies
└── vite.config.js        # Vite configuration
```

## Customization Guide

### Update Personal Information

Edit `src/Portfolio.jsx`:

**Hero Section** (line ~210):
```jsx
<h1 className="hero-title">
  <GlitchText>YOUR NAME</GlitchText>
  <br />
  <span className="title-outline">YOUR TITLE</span>
</h1>
```

**Projects** (line ~390):
```jsx
const projects = [
  {
    title: 'YOUR PROJECT',
    year: '2024',
    type: 'Project Type',
    description: 'Project description...',
    tags: ['React', 'Node.js', 'etc']
  },
  // Add more projects...
];
```

**Contact Links** (line ~660):
```jsx
<a href="mailto:your@email.com" className="contact-link">
  <span className="link-value">your@email.com</span>
</a>
```

### Color Scheme

Modify CSS variables (line ~880):
```css
:root {
  --color-bg: #0a0a0a;        /* Background */
  --color-fg: #ffffff;        /* Foreground */
  --color-primary: #00ff41;   /* Primary accent (green) */
  --color-secondary: #ff0080; /* Secondary accent (pink) */
  --color-tertiary: #00d4ff;  /* Tertiary accent (cyan) */
  --color-muted: #666666;     /* Muted text */
}
```

### Typography

Change fonts (line ~895):
```css
--font-display: 'Bebas Neue', 'Impact', sans-serif;
--font-body: 'Space Mono', 'Courier New', monospace;
```

Don't forget to update font imports in `index.html` if you change fonts.

## Key Components Explained

### GlitchText Component
Applies random RGB split effect to text elements. Automatically triggers every 3-5 seconds.

### NoiseBackground Component
Generates real-time canvas noise for that authentic CRT monitor feel.

### RGBCursor Component
Creates a chromatic aberration effect that follows the mouse cursor.

### Framer Motion Animations
- **Initial animations** - Elements fade in on page load
- **Scroll animations** - Content reveals as you scroll using `whileInView`
- **Hover states** - Interactive feedback on buttons and cards
- **Parallax effects** - Hero section elements move at different speeds

## Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder ready for deployment.

## Responsive Breakpoints

- **Desktop**: 1200px+
- **Tablet**: 768px - 1199px
- **Mobile**: <768px

## Advanced Customization

### Add More Glitch Effects

You can add more glitch variations by modifying the glitch animation:

```css
@keyframes glitch-custom {
  0% { transform: translate(0, 0); }
  20% { transform: translate(-5px, 2px); }
  40% { transform: translate(3px, -3px); }
  60% { transform: translate(-2px, 4px); }
  80% { transform: translate(4px, -2px); }
  100% { transform: translate(0, 0); }
}
```

### Modify Noise Intensity

In the `NoiseBackground` component (line ~43), adjust:
```jsx
const noise = Math.random() * 30; // Change 30 to increase/decrease intensity
```

### Adjust Scanline Speed

In the scanlines animation (line ~950):
```css
animation: scanlines 8s linear infinite; /* Change 8s to speed up/slow down */
```

## Troubleshooting

**Animations not working?**
- Ensure Framer Motion is installed: `npm install framer-motion`

**Fonts not loading?**
- Check your internet connection (fonts load from Google Fonts)
- Verify font links in `index.html`

**Cursor effect not visible?**
- The cursor may be hard to see on dark backgrounds
- Try adjusting the opacity in `.rgb-cursor` classes

**Performance issues?**
- Reduce noise animation frequency in `NoiseBackground` component
- Disable scanlines effect if needed
- Optimize project images

## 📄 License

MIT License - Feel free to use this portfolio as a template for your own projects!

## 🙏 Credits

Inspired by:
- [itssharl.ee](https://itssharl.ee/) - Clean design patterns
- [p5aholic.me](https://p5aholic.me/) - Technical excellence

Built with love using React and Framer Motion.

---

**Need help?** Open an issue or reach out!