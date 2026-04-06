# Portfolio Color Palette

Professional dark theme color scheme for modern portfolio design.

## Color Palette

### Background Colors
- **Dark Navy** `#020c1b` - Darkest background (footer)
- **Navy** `#0a192f` - Primary background
- **Light Navy** `#112240` - Secondary background (cards, sections)
- **Lightest Navy** `#233554` - Accent background, borders

### Text Colors
- **White** `#e6f1ff` - Highest contrast text
- **Lightest Slate** `#ccd6f6` - Primary text
- **Light Slate** `#a8b2d1` - Secondary text
- **Slate** `#8892b0` - Tertiary text, subdued content

### Accent Colors
- **Green Bright** `#64ffda` - Primary accent (links, buttons, highlights)
- **Green Tint** `rgba(100, 255, 218, 0.1)` - Subtle accent backgrounds
- **Navy Shadow** `rgba(2, 12, 27, 0.7)` - Box shadows

## Design Features

### 🎨 Color Usage
- Dark navy backgrounds create depth
- Cyan green (#64ffda) as primary accent for CTAs and highlights
- Slate color gradient for text hierarchy

### ✨ Animations
- Fade-in animations on hero section
- Smooth hover effects on cards
- Respects `prefers-reduced-motion` for accessibility

### 🎯 Interactions
- Cards lift on hover with green glow
- Text selection shows green tint background
- Smooth scroll behavior between sections

## Customization

To adjust colors, edit the CSS variables in `src/index.css`:

```css
:root {
  --dark-navy: #020c1b;
  --navy: #0a192f;
  --green-bright: #64ffda;
  /* ... more colors */
}
```

## Design Philosophy

- Professional developer aesthetic
- High contrast for readability
- Subtle animations and transitions
- Modern dark theme design
