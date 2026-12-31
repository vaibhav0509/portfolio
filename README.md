<div align="center">

<!-- ── Animated header banner ─────────────────────────────────────── -->
<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=180&section=header&text=Vaibhav%20Mishra&fontSize=52&fontAlignY=38&fontColor=ffffff&desc=Frontend%20and%20AI%20Engineer&descSize=16&descAlignY=58&animation=fadeIn" width="100%" alt="banner"/>

<!-- ── Typing intro ───────────────────────────────────────────────── -->
<a href="https://www.vaibhav0509.com">
  <img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&size=18&pause=1000&color=4F6EF7&center=true&vCenter=true&random=false&width=620&lines=I+build+interfaces.;And+the+intelligence+behind+them." alt="typing"/>
</a>

<br/>

<!-- ── Quick links ────────────────────────────────────────────────── -->
[![Live Site](https://img.shields.io/badge/Live%20Site-vaibhav0509.com-4F6EF7?style=for-the-badge&logo=vercel&logoColor=white)](https://www.vaibhav0509.com)
[![Email](https://img.shields.io/badge/Email-vaibhav.mishra0509-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:vaibhav.mishra0509@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/vaibhav-mishra0509/)
[![GitHub](https://img.shields.io/badge/GitHub-vaibhav0509-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/vaibhav0509)

</div>

---

## ✨ What is this?

The source of **[www.vaibhav0509.com](https://www.vaibhav0509.com)**: my work on frontend architecture, AI agents and developer tools, with three products you can open or try.

- **[ChaosKraken](https://github.com/vaibhav0509/ChaosKraken)**: a terminal workspace for running, observing and coordinating coding agents.
- **[Journey Agent](https://github.com/vaibhav0509/Journey-AGENT)**: an assistant that shows visitors around a website. It runs on this site.
- **[AI Studio](https://github.com/vaibhav0509/RAG-Assistant)**: a full-stack AI workspace built to learn AI engineering from scratch.

---

## 🎛 How it behaves

- **In-page links travel** instead of jumping. `lib/scroll.ts` picks 350 to 950 ms by distance, stops the moment the visitor scrolls, touches or presses a key, keeps Back and Forward working, and moves focus to the section's heading. Links stay plain anchors, so they work without JavaScript and open in new tabs.
- **Reduced motion** turns off every animation and goes straight to the section.
- **The editor** in the lab works by drag, touch and keyboard, and keeps your draft in the browser. It loads separately, so its drag-and-drop library doesn't delay the page.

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
- Zero third-party dependencies, about 40 KB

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

## 🏗 Structure

```
app/
  layout.tsx           Metadata, fonts, structured data, Journey Agent script tag
  page.tsx             The order of the sections
  globals.css          Base styles, buttons and all CSS motion
components/
  SiteBehavior.tsx     In-page links and section reveals, for the whole page
  Header, Hero, Work, Experience, Lab, Capabilities, About, Contact, Footer
  ChaosKraken, KrakenViews, JourneyAgentCard, TryWalkthrough, AiStudio, CaseStudy
  EditorDemo.tsx       Drag-and-drop editor (the only section that uses Framer Motion)
lib/scroll.ts          Scroll controller
e2e/                   Browser tests
```

Colours are named in `tailwind.config.ts`.

> **Changing markup?** Journey Agent's walkthroughs find elements by `a[href="#work"]`, `a[href="#contact"]`, the project headings, "Try a walkthrough on this page", "Heading", "untitled.draft" and "reset →". Header and footer links are written `/#work` so that the hero buttons stay the only match.

---

## 🛠 Tech Stack

<div align="center">

| Layer | Tools |
|---|---|
| **Framework** | ![Next.js](https://img.shields.io/badge/Next.js%2014-000000?style=flat-square&logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React%2018-61DAFB?style=flat-square&logo=react&logoColor=black) |
| **Language** | ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) |
| **Styling** | ![Tailwind](https://img.shields.io/badge/Tailwind%20CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) |
| **Animation** | CSS, and in the editor ![Framer Motion](https://img.shields.io/badge/Framer%20Motion-0055FF?style=flat-square&logo=framer&logoColor=white) |
| **Icons** | ![Lucide](https://img.shields.io/badge/Lucide%20React-F56565?style=flat-square) |
| **Hosting** | ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white) |

</div>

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

# Browser tests, against the production build
npx playwright install chromium   # once
npm run build && npm test
```

> **Node 18+** required (Next.js 14).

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
