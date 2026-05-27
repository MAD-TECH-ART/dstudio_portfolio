# Design System Documentation

## 🎨 Design Philosophy

This portfolio follows a **Modern Premium Aesthetic** inspired by leading tech companies:
- Clean, minimal interface
- Sophisticated dark theme
- Neon green accents for pop and energy
- Glassmorphism for depth
- Smooth, purposeful animations
- Strong typography hierarchy
- Generous whitespace

## 🎭 Color Palette

### Primary Colors
| Name | Value | Usage |
|------|-------|-------|
| Background | `#020617` | Main page background |
| Surface | `#0f172a` | Cards, containers |
| Accent | `#4f46e5` | Secondary highlights |

### Neon Accent (Primary CTA)
| Shade | Value | Usage |
|-------|-------|-------|
| Light | `#0df7b0` | Text, light effects |
| Primary | `#08f7a7` | Buttons, borders, glows |
| Dark | `#00d99f` | Hover states, shadows |

### Text Colors
| Role | Value | Opacity |
|------|-------|---------|
| Primary Text | `#ffffff` | 100% |
| Secondary Text | `#e2e8f0` | 90% |
| Tertiary Text | `#94a3b8` | 70% |
| Muted Text | `#64748b` | 60% |
| Disabled Text | `#475569` | 40% |

### Semantic Colors
```
Success: `#10b981` (Emerald)
Warning: `#f59e0b` (Amber)
Error: `#ef4444` (Red)
Info: `#3b82f6` (Blue)
```

## 📐 Typography System

### Font Family
Primary: System fonts (-apple-system, BlinkMacSystemFont, 'Segoe UI', etc.)
Fallback: sans-serif

### Font Sizes
```
Headings:
- H1: 3.5rem (56px) - Hero
- H2: 3rem (48px) - Section headings
- H3: 1.875rem (30px) - Subsections
- H4: 1.5rem (24px) - Card titles
- H5: 1.25rem (20px) - Small headings
- H6: 1rem (16px) - Labels

Body:
- Large: 1.125rem (18px) - Introductions
- Base: 1rem (16px) - Main text
- Small: 0.875rem (14px) - Helper text
- Tiny: 0.75rem (12px) - Meta information
```

### Font Weights
- Thin: 100
- Light: 300
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700
- Extrabold: 800

### Line Heights
- Headings: 1.1 (tight)
- Body: 1.6 (comfortable)
- Dense: 1.4 (compact)

### Letter Spacing
- Normal: 0
- Tracking Wide: 0.05em
- Tracking Wider: 0.1em
- Tracking Widest: 0.3em (for labels)

## 📏 Spacing System

Base unit: 4px (Tailwind default)

### Spacing Scale
```
2px   (0.5 unit)
4px   (1 unit)
8px   (2 units)
12px  (3 units)
16px  (4 units)
20px  (5 units)
24px  (6 units)
28px  (7 units)
32px  (8 units)
40px  (10 units)
48px  (12 units)
64px  (16 units)
96px  (24 units)
```

### Component Spacing
- **Sections** - 80-112px (py-20 to py-28)
- **Cards** - 24-32px padding (p-6 to p-8)
- **Elements** - 8-16px gap (gap-2 to gap-4)
- **Text** - 4-8px line-height adjustments

## 🔘 Component Specifications

### Buttons
**Primary Button**
- Background: Neon #08f7a7
- Text: Black
- Padding: 12-16px vertical, 24-32px horizontal
- Border Radius: 8-12px
- Hover: Brighter neon + glow shadow
- Active: Scale down 95%

**Secondary Button**
- Border: 1px neon #08f7a7 / 30% opacity
- Background: neon / 5% opacity
- Text: White
- Hover: Border/BG increase opacity, add glow
- Active: Scale down

**Ghost Button**
- No border/background
- Text color: slate-300
- Hover: Add subtle background, text lightens

### Cards
- Border: 1px white / 10% opacity
- Background: white / 2-5% with backdrop blur
- Padding: 24-32px
- Border Radius: 16-24px
- Box Shadow: Soft (0 20px 60px rgba(15, 23, 42, 0.12))
- Hover: 
  - Border glow (neon / 30%)
  - Background increases opacity
  - Shadow becomes glow

### Input Fields
- Border: 1px white / 10%
- Background: white / 5%
- Padding: 12px horizontal, 10px vertical
- Border Radius: 12px
- Focus: Border neon / 50%, glow shadow, bg white / 10%
- Placeholder: slate-500

### Badges
**Default Badge**
- Background: neon / 10%
- Border: 1px neon / 20%
- Text: neon-300
- Padding: 4px 12px
- Border Radius: full (9999px)

**Muted Badge**
- Background: white / 5%
- Border: 1px white / 10%
- Text: slate-300
- Same padding/radius

## 🎬 Animation System

### Timing Functions
- Ease Out: 0.65s (page transitions)
- Ease Out Quad: 0.6-0.7s (element reveals)
- Ease In Out: 0.5s (smooth movements)
- Linear: Scroll-based animations

### Animation Types

**Entrance Animations**
```javascript
fadeInUp    // opacity + y: -24px → 0
slideInLeft // opacity + x: -48px → 0
slideInRight // opacity + x: 48px → 0
scaleIn    // opacity + scale: 0.92 → 1
```

**Container Animations**
```javascript
staggerContainer    // delay: 0.08s, stagger: 0.12s
staggerContainerSlow // delay: 0.2s, stagger: 0.16s
```

**Hover Animations**
```javascript
hoverScale // scale: 1.04
hoverGlow  // boxShadow: glow effect
```

**Special Animations**
- Float (6s infinite) - Gentle vertical movement
- GlowPulse (3s infinite) - Pulsing neon glow
- NumberAnimation - 2.5s count-up for stats

### Stagger Pattern
Default: 0.12s stagger, 0.08s initial delay
Slow: 0.16s stagger, 0.2s initial delay

## 📱 Responsive Design

### Breakpoints
```
Mobile:  < 640px  (default)
Tablet:  640px+   (sm)
Desktop: 1024px+  (lg)
Wide:    1280px+  (xl)
```

### Layout Strategy
- **Mobile First** - Base styles for mobile, enhance up
- **Single Column** - Stack vertically on small screens
- **2 Column** - Grid on tablet (sm:grid-cols-2)
- **3+ Column** - Full grid on desktop (lg:grid-cols-3)
- **Container** - max-w-7xl (80rem) with padding

### Typography Scaling
- Headings increase size on larger screens
- Text remains readable at all sizes
- Spacing scales with screen size
- Tap targets ≥ 44x44px on mobile

## 🎯 Accessibility (WCAG 2.1 AA)

### Color Contrast
- Text on background: 4.5:1 minimum
- Interactive elements: 3:1 minimum
- Large text: 3:1 sufficient

### Interactive Elements
- Focus visible: Outline or glow effect
- Keyboard navigable: Tab order logical
- Touch targets: Minimum 44x44px on mobile
- Labels: Associated with form inputs

### Semantic HTML
- Use proper heading hierarchy
- Form inputs have labels
- Links have descriptive text
- Images have alt attributes
- Buttons use button elements

### ARIA Labels
- Screens reader text where needed
- aria-labels for icon buttons
- aria-current for active nav items
- Role="navigation" for nav sections

## ⚡ Performance Guidelines

### Image Optimization
- SVG for icons and illustrations
- Next.js Image component for photos
- Lazy loading for below-fold images
- Responsive images for different screens

### Animation Performance
- Use GPU-accelerated properties (transform, opacity)
- Avoid animating layout properties
- Reduce animation on reduced-motion preferences
- Keep animations subtle and purposeful

### Loading Optimization
- Code splitting at route level
- Dynamic imports for heavy components
- Minified CSS and JavaScript
- Gzip compression enabled

## 🔄 Component Patterns

### Card Hover Pattern
```
Base: border white/10, bg white/2
Hover: border neon-400/30, bg white/5, shadow-glow
Transition: smooth-transition (0.5s)
```

### Text Hierarchy Pattern
```
Section Tag: font-semibold, uppercase, tracking-widest, neon-300
Heading: font-bold, text-white, text-4xl+
Description: text-slate-300, leading-8
```

### Section Pattern
```
Wrapper: max-w-7xl, px-6 sm:px-12, py-20 lg:py-28
Heading Group: mb-16, space-y-4
Content Grid: responsive grid with gap-6
```

## 🎨 Dark Mode

This portfolio uses dark mode exclusively:
- Reduced eye strain at night
- Modern, premium appearance
- Better battery life on OLED
- Consistent with tech industry

Background gradients provide subtle depth without harsh whites.

## 📐 Icon System

### Icon Sizes
- Nav/Header: 24px (w-6 h-6)
- Buttons: 20px (w-5 h-5)
- Cards: 48-64px (w-12 h-12)
- Hero: Large illustrations

### Icon Style
- Line weight: Consistent 2px
- Border radius: 4-8px
- Color: Match text color or neon
- Hover: Slight glow or scale effect

## 🔗 Link Styles

**Navigation Links**
- Color: slate-300 base
- Hover: text-white, subtle background
- Active: neon-300 with background ring

**Action Links**
- Color: neon-300
- Hover: text-white
- Underline: Optional, on hover

**Footer Links**
- Color: slate-400
- Hover: text-white
- Size: Smaller, tight spacing

---

This design system ensures consistency, professionalism, and excellent user experience across the portfolio.
