# Portfolio 2.0: audit and results

31 December 2026. Branch `portfolio-2.0`, not committed, pushed or deployed.

## Audit of the previous site

Sources: the repository at `9a8a655`, a production build of it, and https://www.vaibhav0509.com.

| Severity | Problem | Now |
|---|---|---|
| High | No navigation at all | Fixed header, active section, mobile menu, footer links |
| High | Canonical and social URL was `vaibhavmishra.dev`, which does not respond | `www.vaibhav0509.com` |
| High | Social card declared without an image; no robots.txt or sitemap | All three added |
| High | In-page links ignored reduced motion and never moved keyboard focus | Scroll controller, below |
| High | On touch screens, dragging anywhere on an editor block blocked page scrolling | Only the handle drags |
| High | Editor could not reorder blocks by keyboard; delete button had no name and only showed on hover | Named, always visible buttons and spoken updates |
| Medium | Hero text appeared over about 3 seconds | Headline is visible at once |
| Medium | Statistics rendered as 0 until scrolled to | Plain text |
| Medium | Low-contrast text (Lighthouse `color-contrast`) | 0 axe violations |
| Medium | "auto-saved" in the editor saved nothing | It now saves in the browser |
| Medium | "Try a walkthrough" did nothing if the assistant was blocked | It says so |
| Low | Framework default favicon; "33 KB" widget claim outdated (live file: 40,011 bytes) | Replaced; corrected |

One correction to the brief: the old links did not jump in Chromium. They used the browser's smooth scroll, at 890 ms to Work and about 1,460 ms to Contact. There was no control over timing, and no arrival.

## Design decisions

- **One signature.** "I build interfaces." sits in the selection box of the editor; Journey Agent's cursor points at the second line. Everything else is quiet.
- **Tokens** are the brief's, with one change: muted text is `#8E8E98`, because `#71717A` on `#09090B` is about 4.1:1 and fails WCAG AA for small text.
- **Order:** Hero, Work, Experience, Lab, Capabilities, About, Contact.
- **Case studies** open inside each card, so no extra pages.
- **Removed:** cursor glow, magnetic buttons, 3D tilt, marquee, parallax, counters, gradient progress bar.

## CTA navigation (`lib/scroll.ts`, `components/SiteBehavior.tsx`)

One click listener covers every in-page link. Duration follows distance: 350 to 500 ms within a screen, 500 to 700 for a few, 700 to 950 across the page. It stops on wheel, touch, press, any key, Back, or another script scrolling. The URL is pushed before moving, so Back returns to the starting point. Focus lands on the section heading. Modified clicks and missing targets are left to the browser. No library was added.

| Measured trip | Distance | Time | Longest frame |
|---|---|---|---|
| Desktop, See my work | 800 px | 498 ms | 17 ms |
| Desktop, Get in touch | 7,212 px | 917 ms | 17 ms |
| Mobile size, See my work | 844 px | 498 ms | 17 ms |
| Mobile size, Get in touch | 9,751 px | 967 ms | 17 ms |

Recordings: `scroll-desktop.mp4`, `scroll-mobile.mp4`.

**Journey Agent.** On a visitor's click the widget starts its own scroll, and the browser's anchor jump then cancelled it. While a walkthrough runs, the site leaves scrolling to the widget and only steps in if the page has not moved after 200 ms.

## Performance (lab, one Mac, local production build)

| | Before | After |
|---|---|---|
| First-load JavaScript | 155 kB | 98.3 kB, editor loaded separately |
| Lighthouse 12.8.2 mobile performance | 96, 96 | 97, 97 |
| Mobile LCP | 2.8 s, 2.8 s | 2.6 s, 2.6 s |
| Mobile FCP | 0.8 s | 0.9 s |
| TBT, CLS | 0 ms, 0 | 0 ms, 0 |
| Page weight | 327 KiB | 329 KiB, now with real product media |
| Lighthouse accessibility | 90 | 100 |

Mobile LCP is just over the 2.5 s target. INP needs real visitors and was not measured.

## Tests

- `npm run build && npm test`: 20 of 20 pass, in Chromium.
- axe at 1440 and 390 px with every panel open: 0 violations. It could not decide on 14 contrast checks and the silent video's captions.
- The real Journey Agent widget and its live API, with this build served under the site's address inside the test browser: all three walkthroughs reached their last step.
- No horizontal overflow at 1440, 1280, 768 and 390 px.

Not tested: Safari, Firefox, a physical phone, a screen reader, the assistant's chat answers, a deployed build.

## Scores

These are my judgement, not measurements.

| Category | Weight | Before | After | Evidence |
|---|---|---|---|---|
| Visual design | 20% | 6 | 8.5 | One system instead of alternating themes and gradients |
| User experience | 20% | 5 | 8.5 | Navigation, focus, history, usable editor |
| Project presentation | 15% | 6 | 8.5 | Real recordings and screenshots, case studies |
| Professional positioning | 15% | 5 | 7 | Brevo section, but no titles, dates or awards yet |
| Interaction and motion | 10% | 6 | 9 | Measured trips, cancellable, reduced motion |
| Performance | 10% | 8 | 9 | Table above |
| Accessibility | 10% | 5 | 9 | 90 to 100, keyboard editor; no screen reader test |
| **Total** | | **5.8** | **8.4** | |

## Claims to confirm

- Carried over from the old site, unchecked: 5+ years, 50+ components, 12 teams, two years on the editor, thousands of marketers.
- From the brief, unchecked: shared components, cross-product integrations, AI onboarding, mentoring.
- Project claims come from each project's own README and docs.

## Left to do

1. Job titles, dates, the two Call of Duty awards and a résumé file: none could be verified, so none are shown.
2. Journey Agent's "see my work" tour still says "First, Journey Agent" and skips ChaosKraken. Its instructions do not mention ChaosKraken or Brevo either. Both live in the Journey-AGENT repository.
3. `npm audit` reports issues in the existing dependencies; the fix is a Next.js major upgrade, best done separately.
4. `components/Mascot.tsx` was already switched off and is untouched.

## Changed files

```
 M .gitignore
 M README.md
D  app/favicon.ico
D  app/fonts/GeistMonoVF.woff
D  app/fonts/GeistVF.woff
 M app/globals.css
 M app/layout.tsx
 M app/page.tsx
 M components/About.tsx
 M components/Contact.tsx
D  components/Counter.tsx
D  components/Craft.tsx
 M components/EditorDemo.tsx
 M components/Footer.tsx
 M components/Hero.tsx
 M components/JourneyAgentCard.tsx
D  components/MagneticButton.tsx
D  components/Marquee.tsx
D  components/ScrollProgress.tsx
D  components/Skills.tsx
D  components/Spotlight.tsx
D  components/TextReveal.tsx
 M components/Work.tsx
 M package-lock.json
 M package.json
 M tailwind.config.ts
?? app/apple-icon.png
?? app/fonts/GeistMonoVF.woff2
?? app/fonts/GeistVF.woff2
?? app/icon.png
?? app/opengraph-image.alt.txt
?? app/opengraph-image.png
?? app/robots.ts
?? app/sitemap.ts
?? components/AiStudio.tsx
?? components/Capabilities.tsx
?? components/CaseStudy.tsx
?? components/ChaosKraken.tsx
?? components/Experience.tsx
?? components/Header.tsx
?? components/KrakenViews.tsx
?? components/Lab.tsx
?? components/Section.tsx
?? components/SiteBehavior.tsx
?? components/TryWalkthrough.tsx
?? docs/portfolio-2.0/REPORT.md
?? docs/portfolio-2.0/after-1280.jpg
?? docs/portfolio-2.0/after-1440.jpg
?? docs/portfolio-2.0/after-390.jpg
?? docs/portfolio-2.0/after-768.jpg
?? docs/portfolio-2.0/before-1280.jpg
?? docs/portfolio-2.0/before-1440.jpg
?? docs/portfolio-2.0/before-390.jpg
?? docs/portfolio-2.0/before-768.jpg
?? docs/portfolio-2.0/scroll-desktop.mp4
?? docs/portfolio-2.0/scroll-mobile.mp4
?? e2e/site.spec.ts
?? lib/scroll.ts
?? playwright.config.ts
?? public/ai-studio-workflow.png
?? public/chaoskraken/desks-poster.jpg
?? public/chaoskraken/desks.mp4
?? public/chaoskraken/hive.png
?? public/chaoskraken/logo.svg
?? public/chaoskraken/mission-control.png
?? public/chaoskraken/office.png
```
