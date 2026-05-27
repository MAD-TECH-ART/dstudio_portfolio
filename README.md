# Premium Frontend Developer Portfolio

A modern, highly polished personal portfolio website built with cutting-edge frontend technologies. Designed to showcase your skills, projects, and services with a premium, professional aesthetic.

## ✨ Features

### Design & UX
- **Premium Dark Theme** - Sophisticated dark UI with neon green accents
- **Modern Animations** - Smooth Framer Motion transitions and interactions
- **Glassmorphism Effects** - Subtle glass-like overlays and transparency
- **Responsive Design** - Perfect on desktop, tablet, and mobile devices
- **Interactive Elements** - Hover effects, scroll animations, and dynamic content
- **Professional Typography** - Clean hierarchy and optimized readability

### Sections Included
1. **Navbar** - Sticky navigation with active section highlighting and smooth scrolling
2. **Hero** - Impressive introduction with animated visuals and CTAs
3. **Stats** - Animated counters showing impressive metrics
4. **About** - Personal introduction with profile imagery
5. **Skills** - Interactive tech stack showcase with descriptions
6. **Services** - Modern service offerings with icons
7. **Projects** - Premium project showcase with thumbnails and details
8. **Testimonials** - Client feedback with avatars
9. **Contact** - Professional contact form with social integration
10. **Footer** - Minimal footer with navigation links

### Technical Excellence
- ✅ SEO optimized with meta tags and semantic HTML
- ✅ Accessibility compliant with WCAG guidelines
- ✅ Performance optimized for fast loading
- ✅ Cross-browser compatible
- ✅ Clean, reusable component architecture
- ✅ Scalable project structure

## 🛠️ Tech Stack

- **Framework** - Next.js 14
- **UI Library** - React 18
- **Styling** - Tailwind CSS with custom extensions
- **Animations** - Framer Motion
- **Language** - JavaScript/JSX
- **Package Manager** - npm
- **Deployment** - Vercel

## 📁 Project Structure

```
src/
├── components/         # Reusable React components
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── Stats.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Services.jsx
│   ├── Projects.jsx
│   ├── Testimonials.jsx
│   ├── Contact.jsx
│   ├── Footer.jsx
│   └── (Card & Utility components)
├── data/              # Content and configuration
│   ├── projects.js
│   ├── skills.js
│   ├── services.js
│   └── testimonials.js
├── styles/            # Global styles
│   └── globals.css
└── animations/        # Framer Motion patterns
    └── motion.js

pages/                 # Next.js page routes
public/                # Static assets
├── images/           # SVG illustrations
└── icons/            # Tech stack icons
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm installed
- Basic knowledge of React and Tailwind CSS

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Production Build

```bash
npm run build
npm start
```

## 🎨 Customization

### Colors & Theme
Edit `tailwind.config.js` to customize:
- Primary colors
- Neon accent colors
- Shadow effects
- Animation settings

### Content
Update files in `src/data/`:
- **projects.js** - Add your projects
- **skills.js** - Update your skills
- **services.js** - Define your services
- **testimonials.js** - Add client testimonials

### Components
Modify components in `src/components/` to customize:
- Layout and styling
- Animation timing
- Responsive breakpoints
- Interactive behavior

## 🎬 Animation System

Premium animations are defined in `src/animations/motion.js`:
- `fadeInUp` - Fade and slide up
- `slideInLeft/Right` - Directional slides
- `staggerContainer` - Staggered children animations
- `scaleIn` - Scale-based entrance
- Custom hover and transition effects

## 📱 Responsive Breakpoints

- **Mobile** - 320px and up
- **Tablet** - 640px and up (sm)
- **Desktop** - 1024px and up (lg)
- **Large Desktop** - 1280px and up

## 🔍 SEO Features

- Meta tags and Open Graph data
- Semantic HTML structure
- Schema.org structured data ready
- Fast page loads
- Mobile-friendly design
- Clean URLs and navigation

## 🌐 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect repository to Vercel
3. Deploy with one click

### Other Platforms

- **Netlify** - Connect and deploy
- **GitHub Pages** - Export and deploy
- **Docker** - Create containerized deployment

## 📦 Dependencies

### Production
- `next@14.2.5` - React framework
- `react@18.3.1` - UI library
- `framer-motion@11.0.0` - Animation library

### Development
- `tailwindcss@3.4.4` - CSS framework
- `postcss@8.4.35` - CSS processor
- `autoprefixer@10.4.19` - Browser prefixes

## 💡 Best Practices Implemented

✅ Component reusability and composition
✅ DRY (Don't Repeat Yourself) principles
✅ Semantic HTML and ARIA labels
✅ Performance optimization techniques
✅ Clean code structure and organization
✅ Responsive mobile-first design
✅ Accessible color contrast ratios
✅ Smooth, non-intrusive animations

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork, customize, and use this portfolio for your own projects.

## 📞 Support

For issues or questions, please create an issue in the repository.

---

**Built with ❤️ using modern frontend technologies**

## 🔐 Environment & Contact Setup

The contact form supports two delivery options:

1. **EmailJS (preferred for frontend deployment)**
2. **SMTP fallback via the Next.js API route**

Create a `.env.local` file with your preferred configuration.

### EmailJS configuration
- `NEXT_PUBLIC_EMAILJS_SERVICE_ID` - EmailJS service id
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` - EmailJS template id
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` - EmailJS public key

If EmailJS values are present, the form will send via EmailJS automatically.

### SMTP fallback configuration
- `SMTP_HOST` - SMTP server host (e.g. smtp.gmail.com)
- `SMTP_PORT` - SMTP port (e.g. 465 for SSL or 587 for TLS)
- `SMTP_USER` - SMTP username (the sending account)
- `SMTP_PASS` - SMTP password or app-specific password
- `TO_EMAIL` - Recipient email address (defaults to dstudio.devs.web@gmail.com)

If EmailJS is not configured, the site falls back to the Next.js `/api/contact` endpoint.

After creating `.env.local`, restart the dev server: `npm run dev`.
