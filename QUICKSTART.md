# Quick Start Guide

## 🎯 Project Setup (2 minutes)

### 1. Install Dependencies
```bash
npm install
```
This installs all required packages listed in `package.json`.

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see the portfolio.

### 3. Customize Your Content

Update these files with your information:

**`src/data/projects.js`** - Add your projects
```javascript
const projects = [
  {
    id: 1,
    title: 'Your Project',
    description: 'Project description',
    category: 'Web Design',
    thumbnail: '/images/project-a.svg',
    tags: ['React', 'Tailwind'],
    link: '#',
    github: '#'
  },
  // ... more projects
];
```

**`src/data/skills.js`** - Update your technical skills
```javascript
const skills = [
  { 
    name: 'React', 
    level: 'Expert',
    icon: '/icons/react.svg',
    description: 'Component-based development'
  },
  // ... more skills
];
```

**`src/data/services.js`** - Define your services
```javascript
const services = [
  {
    id: 1,
    title: 'Frontend Development',
    icon: '💻',
    description: 'Custom frontend solutions...'
  },
  // ... more services
];
```

**`src/data/testimonials.js`** - Add client testimonials
```javascript
const testimonials = [
  {
    id: 1,
    name: 'Client Name',
    role: 'Position',
    quote: 'Feedback text...',
    avatar: '/images/testimonial-1.svg'
  },
  // ... more testimonials
];
```

### 4. Update Navbar & Hero Text

Edit `src/components/Navbar.jsx`:
- Change the logo/branding text "Dev" to your name
- Customize social links in `src/components/SocialLinks.jsx`

Edit `src/components/Hero.jsx`:
- Update the headline and description
- Modify the professional tagline

Edit `src/components/About.jsx`:
- Write your professional biography
- Update the about section content

### 5. Replace Visual Assets

Replace placeholder SVGs in `public/`:
- **Hero Image** - `public/images/hero-graphic.svg`
- **Profile Image** - `public/images/profile-placeholder.svg`
- **Project Thumbnails** - `public/images/project-*.svg`
- **Testimonial Avatars** - `public/images/testimonial-*.svg`

### 6. Customize Colors & Theme

Edit `tailwind.config.js` to change:
```javascript
colors: {
  neon: {
    300: '#0df7b0',  // Light neon
    400: '#08f7a7',  // Primary neon
    500: '#00d99f'   // Dark neon
  }
}
```

### 7. Add Your Brand

Update in `pages/index.js`:
- Page title
- Meta description
- Keywords

## 🚀 Deployment

### Deploy to Vercel (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Connect your GitHub repository
4. Click "Deploy"

Vercel will automatically build and deploy your portfolio!

### Deploy to Other Platforms
- **Netlify** - Connect GitHub, set build command to `npm run build`
- **GitHub Pages** - Export with `npm run export`

## 📱 Testing

### Local Testing
```bash
npm run dev           # Development mode
npm run build         # Production build
npm start            # Test production build
```

### Browser Testing
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile Safari
- Chrome Mobile

## 🎨 Design System

### Colors
- **Primary** - `#020617` (Dark background)
- **Surface** - `#0f172a` (Card background)
- **Neon** - `#08f7a7` (Accent color)
- **Text** - `#ffffff` (Main) / `#64748b` (Muted)

### Typography
- **Headings** - Bold, larger sizes (6xl, 5xl, 4xl)
- **Body** - Regular weight, good line height
- **Small** - Uppercase, tracking for labels

### Spacing
- Base unit: 4px (Tailwind default)
- Sections: 20-28 units (80-112px)
- Cards: 6-8 units (24-32px padding)

### Animations
- Page loads: Fade + slide
- Scroll: Stagger children
- Hover: Scale + glow
- Duration: 0.3-0.8s

## ✅ Pre-Launch Checklist

- [ ] Update all content in `src/data/`
- [ ] Customize Navbar branding
- [ ] Update Hero section text
- [ ] Add your projects with real thumbnails
- [ ] Write About section
- [ ] List your actual skills
- [ ] Define your real services
- [ ] Add real testimonials
- [ ] Create contact form functionality
- [ ] Update social media links
- [ ] Replace all placeholder images
- [ ] Test on mobile devices
- [ ] Check SEO meta tags
- [ ] Test form submissions
- [ ] Verify all links work
- [ ] Deploy to production

## 🆘 Troubleshooting

### Port Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### Module Not Found
```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

### Build Issues
```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

## 📚 Resources

- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)
- [Vercel Docs](https://vercel.com/docs)

## 💡 Tips for Success

1. **Keep it Updated** - Update projects and testimonials regularly
2. **SEO Matters** - Use relevant keywords in project descriptions
3. **Mobile First** - Test everything on mobile
4. **Fast Loading** - Optimize images and lazy load components
5. **Professional Copy** - Write clear, concise descriptions
6. **Call to Action** - Make it easy for people to contact you

---

Happy building! 🚀
