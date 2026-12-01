# Webvanta: white-minimalist design system, Marketian-style structure

Next.js 15 (App Router) · JavaScript · Tailwind CSS 3 · no TypeScript.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

```
src/
  app/                 layout (fonts, metadata, providers), page (composition), robots, sitemap, 404
  config/site.js       brand, contact, social, nav: edit contact details here
  data/                ALL copy and pricing (services, pricing, work, content)
  lib/                 cn(), formatPrice(), waLink()/mailLink()
  context/             PreferencesContext (INR/USD, persisted)
  components/
    ui/                primitives: Button, Card, Chip, Accordion, Section, SectionHeader, Marquee…
    layout/            Navbar, Footer, MobileCtaBar
    sections/          one file per page section (Hero, Services, Work, Packages, …)
tailwind.config.js     design tokens ported from webvanta2.html (ink/surface/line/indigo, radii, shadows, keyframes)
src/app/globals.css    shared component classes (.btn, .pill, .panel, .tag, .flip, .reveal, .visual-N)
```

Rules that keep it maintainable:
1. **Content lives in `src/data`**, never inline in components.
2. **Tokens live in `tailwind.config.js` and `globals.css`**: components use token names (`bg-surface`, `text-muted`, `border-line`, `text-brand`).
3. Sections are Server Components unless they need state. Client islands: `Navbar`, `Slider`, `FlipCard`, `Modal`, `Accordion`, `Reveal`, `CountUp`, `Quiz`, `Bundle`, `Work`, `Versus`, `Packages`, `Contact`.

### Marketian patterns and where they live
| Pattern | File |
|---|---|
| Dark announcement banner | `layout/AnnouncementBar.jsx` |
| Running tag / banner / logo marquees | `ui/Marquee.jsx` (`variant`, `reverse`, `speed`), used in `app/page.js` |
| Course-style slider with arrows | `ui/Slider.jsx` → `sections/Services.jsx`, `Testimonials.jsx` |
| Flip cards | `ui/FlipCard.jsx` → `sections/Team.jsx` |
| Build-your-own bundle | `sections/Bundle.jsx` |
| "Which one are you?" quiz | `sections/Quiz.jsx` |
| Flip-the-switch comparison | `sections/Versus.jsx` + `ui/Switch.jsx` |
| Level-by-level process | `sections/Workflow.jsx` |
| Terminal block | `sections/CodeLab.jsx` |
| WhatsApp community / chat | `sections/Desk.jsx` |
| Count-up stats, scroll progress, reveal | `ui/CountUp.jsx`, `layout/ScrollProgress.jsx`, `ui/Reveal.jsx` |
4. To add a service, project, FAQ or tier, add an object to the matching data file; the UI updates itself.
5. Add a new page section: create `components/sections/X.jsx`, import it in `app/page.js`.

## Before launch (TODO)

- [ ] **Replace placeholder prices** in `src/data/pricing.js` and `src/data/services.js` (`from`).
- [ ] Add the remaining 4 projects (site lists 7) in `src/data/work.js`, with screenshots in `public/images/work/`.
- [ ] Add `public/images/logo.jpeg` (OG image, 1200×630) and team photos; set `image` paths in `src/data/content.js`.
- [ ] Swap the Gmail address in `src/config/site.js` for a branded one.
- [ ] Add the real LinkedIn URL (the old site's LinkedIn button pointed to Instagram).
- [ ] Add Privacy / Terms / SLA pages (the old footer listed them but they are not built here).
- [ ] The contact form opens WhatsApp or email with a pre-filled brief. To store leads, add a route handler at `src/app/api/lead/route.js`.
