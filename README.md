<div align="center">

<!-- ── Animated header banner ─────────────────────────────────────── -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=180&section=header&text=Vaibhav%20Mishra&fontSize=52&fontAlignY=38&fontColor=ffffff&desc=Frontend%20Engineer%20%C2%B7%20Building%20with%20AI&descSize=16&descAlignY=58&animation=fadeIn" width="100%" alt="banner"/>

<!-- ── Typing intro ───────────────────────────────────────────────── -->
<a href="https://vaibhavmishra.dev">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&size=18&pause=1000&color=4F6EF7&center=true&vCenter=true&random=false&width=620&lines=I+make+interfaces+that+feel+right.;5+years+of+frontend+craft.;Recently+obsessed+with+AI+engineering.;Welcome+to+my+portfolio." alt="typing"/>
</a>

<br/>

<!-- ── Quick links ────────────────────────────────────────────────── -->
[![Live Site](https://img.shields.io/badge/Live%20Site-vaibhavmishra.dev-4F6EF7?style=for-the-badge&logo=vercel&logoColor=white)](https://vaibhavmishra.dev)
[![Email](https://img.shields.io/badge/Email-vaibhav.mishra0509-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:vaibhav.mishra0509@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/vaibhav-mishra0509/)
[![GitHub](https://img.shields.io/badge/GitHub-vaibhav0509-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vaibhav0509)

</div>

---

## ✨ What is this?

This is the source code for **[vaibhavmishra.dev](https://vaibhavmishra.dev)** — a personal portfolio site built to showcase 5 years of frontend craft *and* an ongoing journey into AI engineering.

Instead of telling you I care about details, every section of the site demonstrates it: a friendly mascot walks along the page as you scroll, hero text reveals letter-by-letter, skill cards tilt in 3D, magnetic buttons follow your cursor, and a real drag-and-drop editor lives inside the page for you to play with.

It also runs **[Journey Agent](#-journey-agent--live-on-this-site)**, an AI assistant I built from scratch. Ask it how to do something on the site and it shows you, on the page itself.

> **No framework templates. No drag-and-drop builders. Just thoughtful code.**

---

## 🎨 Interactive Features

<table>
<tr>
<td width="50%" valign="top">

### 🤖 Walking mascot
A friendly character with hair, arms, and legs that strolls along the **side gutters** of the page as you scroll. Click him for a random one-liner.

- Walking animation with swinging limbs
- Eyes track your cursor
- Random blinks every 3–5 s
- 13 rotating one-liners
- Faces the direction he's walking
- Smart speech bubble that flips sides

</td>
<td width="50%" valign="top">

### 🧱 Drag-and-drop editor
A live mini email-editor right on the page. Inspired by the enterprise editor I built before AI Studio.

- Click blocks to add them
- Drag the handle to reorder
- Spring-physics on every move
- Animated add / remove
- Auto-save + sync indicator
- Reset to defaults

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 💡 Spotlight cursor
A soft brand-blue glow follows the mouse on desktop — mix-blend mode keeps it subtle on every section.

</td>
<td width="50%" valign="top">

### 📊 Scroll progress
A gradient bar at the very top of the page tracks how far you've scrolled. Spring-smoothed, animates in real time.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🎴 3D tilt cards
Skill cards on the dark Skills section tilt in 3D based on cursor position. `preserve-3d` + spring transforms.

</td>
<td width="50%" valign="top">

### 🧲 Magnetic buttons
Every CTA pulls toward the cursor on hover with spring physics. Reset smoothly on mouse-leave.

</td>
</tr>
</table>

---

## 🧭 Journey Agent — live on this site

The chat button in the corner of the site is **[Journey Agent](https://github.com/vaibhav0509/Journey-AGENT)**: an assistant any website can add with one script tag. Instead of answering "how do I…?" with a wall of text, it offers a walkthrough, moves a cursor to the right button, highlights it and explains each step.

```html
<script src="https://journey-agentserver-production.up.railway.app/widget.js"
        data-api="https://journey-agentserver-production.up.railway.app"
        data-agent="vaibhav" async></script>
```

On this site it can walk you to the contact section, through my work, or into the editor demo. The **Journey Agent** card in the Work section also has a "Try a walkthrough on this page" button that hands off to it.

<table>
<tr>
<td width="50%" valign="top">

### 💬 Chat widget
- Answers questions with an LLM, streamed as it types
- Offers a walkthrough when one fits the question; it never starts one without a click
- **Show me** points and narrates; **Do it for me** clicks through, but never sends, deletes or pays
- Walkthroughs survive page changes and resume where they stopped
- 🎙️ **Voice**: speak your question and hear the reply, using the browser's own speech (no audio leaves the browser for our server, no cost)
- Zero third-party dependencies, about 33 KB (12 KB gzipped)

</td>
<td width="50%" valign="top">

### 🛠 Dashboard
- Email and Google sign-in, one workspace per account
- **Walkthroughs**: recorded in a live browser inside the dashboard, then tested before saving
- **Knowledge**: add text, PDF/TXT/Markdown files or web pages; answers cite their sources
- **Conversation**: opening messages, suggested questions, a get-started checklist and the Voice switch
- **Design**: 8 chat-button styles (icon, typing bubble, robot, text button, energy / fire / lightning / nebula orbs), 4 animations, colours, layout, greeting
- **Monitor**: live chats and walkthrough progress
- **Settings**: instructions, allowed domains, limits and a kill switch
- Test chat to try the agent before it goes live

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🧠 Knowledge base (RAG)
Documents are split into passages and embedded through the LLM provider's API, then stored in Postgres with **pgvector**. Each question runs a hybrid search (vector + full-text, merged with reciprocal rank fusion), and the top passages go to the model as data, with `[1]`-style citations shown as sources under the reply.

</td>
<td width="50%" valign="top">

### 🔒 Safety built in
- Every text rendered with `textContent`, never `innerHTML`
- Destructive steps are never performed, in any mode
- Never types into password or payment fields
- Origin checks, rate limits and body limits on every public endpoint
- The recording browser can't reach private or internal addresses

</td>
</tr>
</table>

| | |
|---|---|
| **Stack** | TypeScript, Node, React + Vite (dashboard), Playwright, Neon Postgres + pgvector, Better Auth |
| **Hosting** | Railway (API, widget, dashboard and recording browser in one Docker image) |
| **Size** | ~8,000 lines of source, 72 automated tests (46 unit + 26 end-to-end) |

---

## 🏗 Architecture

```mermaid
graph TD
    A[app/layout.tsx<br/>SEO + fonts + metadata] --> B[app/page.tsx]
    B --> C[Spotlight<br/>cursor glow]
    B --> D[ScrollProgress<br/>top bar]
    B --> E[Mascot<br/>walking character]
    B --> F[Hero<br/>name + tagline]
    B --> G[About]
    B --> H[Skills<br/>3D tilt cards]
    B --> I[Work<br/>AI Studio timeline]
    I --> N[JourneyAgentCard<br/>try a walkthrough]
    A --> O[Journey Agent widget<br/>script tag]
    N -.starts.-> O
    B --> J[EditorDemo<br/>drag and drop]
    B --> K[Craft<br/>principles]
    B --> L[Contact]
    B --> M[Footer]

    style E fill:#4f6ef7,color:#fff
    style J fill:#4f6ef7,color:#fff
    style O fill:#e89a00,color:#fff
    style C fill:#1f2937,color:#fff
    style D fill:#1f2937,color:#fff
```

---

## 🛠 Tech Stack

<div align="center">

| Layer | Tools |
|---|---|
| **Framework** | ![Next.js](https://img.shields.io/badge/Next.js%2014-000000?style=flat-square&logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React%2018-61DAFB?style=flat-square&logo=react&logoColor=black) |
| **Language** | ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) |
| **Styling** | ![Tailwind](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) |
| **Animation** | ![Framer Motion](https://img.shields.io/badge/Framer%20Motion-0055FF?style=flat-square&logo=framer&logoColor=white) |
| **Icons** | ![Lucide](https://img.shields.io/badge/Lucide%20React-F56565?style=flat-square) |
| **Hosting** | ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white) |

</div>

---

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # SEO meta, fonts, Journey Agent script tag
│   ├── page.tsx            # Composes all sections
│   └── globals.css         # Tailwind + global styles
│
├── components/
│   ├── Spotlight.tsx       # Cursor-following soft light
│   ├── ScrollProgress.tsx  # Top gradient progress bar
│   ├── Mascot.tsx          # Walking character with speech bubbles
│   │
│   ├── Hero.tsx            # Animated name + parallax + CTAs
│   ├── About.tsx           # Story + animated counters
│   ├── Skills.tsx          # 3D-tilt skill cards
│   ├── Work.tsx            # AI Studio journey timeline
│   ├── JourneyAgentCard.tsx # Journey Agent project card + "try a walkthrough"
│   ├── EditorDemo.tsx      # Drag-and-drop editor (Reorder.Group)
│   ├── Craft.tsx           # Engineering principles + marquee BG
│   ├── Contact.tsx         # Big social cards + magnetic CTA
│   ├── Footer.tsx          # Watermark name + status
│   │
│   ├── MagneticButton.tsx  # Cursor-magnetic wrapper
│   ├── TextReveal.tsx      # Word/char entrance animations
│   ├── Counter.tsx         # In-view animated number counters
│   └── Marquee.tsx         # Infinite scrolling background text
│
├── tailwind.config.ts      # Custom brand color palette
└── package.json
```

---

## 🚀 Run locally

```bash
# Clone
git clone https://github.com/vaibhav0509/portfolio.git
cd portfolio

# Install
npm install

# Dev server
npm run dev
# → http://localhost:3000
```

```bash
# Production build
npm run build
npm run start
```

> **Node 18+** required (Next.js 14).

---

## 📐 Design Principles

<details>
<summary><b>Click to expand — 6 things I obsess about</b></summary>

<br/>

1. **Motion has meaning** — Animation is feedback, not decoration. Every transition answers "where did this come from?" or "what happens next?"
2. **Empty states matter** — The first thing a new user sees is the empty state. If it's blank, you've already lost them.
3. **Accessibility isn't optional** — Keyboard nav, screen reader labels, focus rings, `prefers-reduced-motion`. All of it. Always.
4. **Performance is UX** — A janky 60fps button feels worse than a polished click. Profile before you ship.
5. **Types are documentation** — If a TypeScript signature needs a comment to explain it, the signature is wrong.
6. **Mobile is the default** — It's not "responsive design". It's "designing for the device most of your users actually use."

</details>

<details>
<summary><b>Click to expand — Performance budget</b></summary>

<br/>

| Metric | Target | Actual |
|---|---|---|
| First Contentful Paint | < 1.5 s | ~0.8 s |
| Largest Contentful Paint | < 2.5 s | ~1.4 s |
| Cumulative Layout Shift | < 0.1 | 0 |
| First Load JS | < 200 KB | ~155 KB |

Static generation. No runtime API calls. Fonts subsetted. Images optimized.

</details>

<details>
<summary><b>Click to expand — Accessibility checklist</b></summary>

<br/>

- ✅ Semantic HTML (`<section>`, `<nav>`, `<footer>`, headings in order)
- ✅ Keyboard-navigable — every interactive element has a focus ring
- ✅ ARIA labels on icon-only buttons (e.g. mascot)
- ✅ `prefers-reduced-motion` honored (animations disabled in CSS)
- ✅ Color contrast WCAG AA on all text
- ✅ Mascot hidden on mobile (no side gutters)

</details>

---

## 🌱 The Story

I'm not actively job-hunting. I'm not pitching anything. This site exists because I think the *best* way to demonstrate that you care about craft is to build something where every detail proves it.

> Five years of writing UIs. Six months of learning how AI engines actually work. This is what came out of both.

The site features two of those AI projects. [**AI Studio**](https://github.com/vaibhav0509/RAG-Assistant) appears as a six-month journey timeline, built from the perspective of a frontend dev who refused to treat AI as a black box. [**Journey Agent**](https://github.com/vaibhav0509/Journey-AGENT) isn't just described; it runs on the site, so you can try it.

---

## 📬 Get in touch

<div align="center">

[![Email me](https://img.shields.io/badge/Drop%20me%20a%20line-vaibhav.mishra0509@gmail.com-4F6EF7?style=for-the-badge&logo=gmail&logoColor=white)](mailto:vaibhav.mishra0509@gmail.com)

</div>

I read every message. Frontend, AI, weird side projects, anything — happy to talk.

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=80&section=footer&animation=fadeIn" width="100%" alt="footer"/>

<sub>Built with care · Vaibhav Mishra · 2026</sub>

</div>
