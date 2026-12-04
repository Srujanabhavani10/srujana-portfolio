# Portfolio Project Information

## Overview
Immersive single-viewport portfolio built with Next.js 14, Tailwind CSS, Framer Motion, and GSAP.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion, GSAP
- **Fonts**: Cormorant Garamond (display), Outfit (body), IBM Plex Mono (mono)
- **Language**: TypeScript

## Development Commands
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Key Features
- Cinematic loading with vertical glass-panel image reveal
- Fixed one-screen scenes (no page scroll) with movie-like transitions
- Soft spotlight cursor + subtle background parallax
- Fullscreen project slides (arrow keys supported)
- Procedural ambient music toggle (soft piano + rain + wind — no autoplay)
- Dark theme with custom color palette (dusk, petal, rose-warm)
- Error boundary for graceful error handling

## Project Structure
```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── scenes/             # Scene components (Home, About, Projects, Contact)
│   ├── Experience.tsx      # Main experience wrapper
│   ├── Navigation.tsx      # Navigation header
│   ├── LoadingScreen.tsx   # Loading animation
│   ├── ParallaxBackground.tsx  # Background with parallax
│   ├── SpotlightCursor.tsx     # Mouse spotlight effect
│   ├── ResumeModal.tsx     # Resume PDF modal
│   ├── SiteFooter.tsx      # Footer
│   ├── SocialIcons.tsx     # GitHub/LinkedIn icons
│   └── ErrorBoundary.tsx   # Error boundary component
├── providers/
│   └── ExperienceProvider.tsx  # Global state management
├── lib/
│   ├── data.ts             # Content data (ABOUT, PROJECTS, CONTACT)
│   ├── types.ts            # TypeScript types
│   └── ambience.ts         # Ambient music controller
└── public/
    ├── tulips.jpg          # Background image
    ├── ambience.mp3        # Ambient music
    ├── Srujana_Bhavani_Resume.pdf  # Resume
    ├── favicon.svg         # Favicon
    └── robots.txt          # SEO robots.txt
```

## Deployment Checklist
Before deploying:
1. Update project `live` URLs in `lib/data.ts` (currently placeholder "#")
2. Update `robots.txt` with actual domain
3. Update JSON-LD schema in `app/layout.tsx` with actual URL
4. Test all external links (GitHub, LinkedIn, email)
5. Verify resume PDF is accessible
6. Test on mobile devices
7. Run `npm run build` to ensure production build succeeds

## Color Palette
- `dusk`: #120c0e (background)
- `petal`: #f7ebe6 (primary text)
- `rose-warm`: #e8a0a8 (accent)
- `sage`: #748c76 (unused, available)
- `mist`: #a89a96 (unused, available)

## Accessibility Features
- Reduced motion support (`prefers-reduced-motion`)
- Keyboard navigation support
- ARIA labels on interactive elements
- Screen reader friendly
- High contrast text

## Performance Optimizations
- Dynamic imports for scene components (code splitting)
- Image optimization enabled in Next.js config
- CSS-in-JS via Tailwind CSS
- Efficient animations using CSS variables for cursor tracking
- Lazy loading of heavy components

## Recent Improvements (2026-08-01)
1. **SEO Enhancement**: Added comprehensive metadata, Open Graph, Twitter cards, and JSON-LD structured data
2. **Performance**: Enabled Next.js image optimization, reduced loading screen duration
3. **Mobile UX**: Improved mobile navigation with full labels instead of 3-letter truncation
4. **Content**: Enhanced project descriptions with impact metrics and technical depth
5. **Accessibility**: Added error boundary, improved ARIA labels, added alt text to images
6. **Design Polish**: Added subtle hover effects (scale, shadows) to buttons and cards
7. **Professionalism**: Changed footer from "Still crafting" to copyright notice
8. **Skills**: Updated to include TypeScript and Framer Motion, reordered by relevance
9. **CTA Improvements**: Enhanced contact section messaging for stronger recruiter appeal
10. **Robots.txt**: Added for search engine indexing
11. **Elegant Loading**: Replaced curtain reveal with minimal progress line and cinematic background zoom
12. **Code Cleanup**: Removed GSAP dependency and ambient music feature for cleaner codebase
13. **Navbar Logo**: Hidden logo on hero section to avoid duplication, fades in on other scenes
14. **Footer Enhancement**: Added secondary message about continuous improvement

## Remaining Optional Improvements
1. Add actual deployed URLs for project live demos
2. Consider adding a blog section for technical writing
3. Add testimonial/recommendation section
4. Implement dark/light theme toggle
5. Add sitemap.xml generation
6. Consider adding analytics (privacy-focused)
7. Add more accessibility testing with screen readers
8. Consider adding a contact form with email sending
9. Add project thumbnail images instead of abstract mockups
10. Implement PWA features for offline support
