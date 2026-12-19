<div align="center">

<a href="https://portfolio.hulax.uk/" title="Open the portfolio">
  <img src="public/studio/studio-contact-sheet.svg" width="100%" alt="HuLaX Studio — original animated editorial contact sheet with four design studies: type, motion, content and AI responses" />
</a>

### HULAX STUDIO / FIELD JOURNAL 005

**An interface can show the outcome. A studio journal can show the thinking.**

The source behind [**Rahul Khanke's portfolio**](https://portfolio.hulax.uk/): interactive work, visual experiments, documented engineering decisions and four distinct project worlds.

**[Open the portfolio](https://portfolio.hulax.uk/)** · **[Read a case study](https://portfolio.hulax.uk/case/fleetflow)** · **[Browse the source](src/components)**

<sub>The artwork is a bespoke conceptual design contact sheet—not an actual browser screenshot or a performance measurement.</sub>

</div>

---

## The idea behind the interface

The portfolio is the public exhibit. This repository is the studio: the layers and decisions that make the exhibit work.

It connects **data science, AI engineering and creative frontend work** without reducing every project to the same template. That matters because a fraud investigation, a delivery optimizer, a market-analysis system and a music-library tool solve fundamentally different problems.

> **Make the work understandable. Make the experience memorable. Show the implementation honestly.**

This portfolio belongs to **Rahul Khanke**, an MSc Data Science graduate of the **University of Glasgow (2025)**, with a software engineering background. It is both a personal portfolio and a place to experiment with interactive storytelling.

## Plate 01 / How the site is put together

Four studies of the site, each linked to the **actual implementation files**:

| Study | What it covers | Source |
| :--- | :--- | :--- |
| **01 / The stage** | Season themes, Three.js depth and a crystal that steps into the margin once you start reading | [ThreeBackground.jsx](src/components/ThreeBackground.jsx) · [RevealOnScroll.jsx](src/components/RevealOnScroll.jsx) |
| **02 / The stories** | Curated projects, fallback data and optional Sanity content | [content-service.js](src/lib/cms/content-service.js) · [fallbackContent.js](src/data/fallbackContent.js) |
| **03 / The voice** | Model-assisted portfolio Q&A and provider fallbacks | [chat API route](src/app/api/chat/route.js) · [AIChatWidget.jsx](src/components/AIChatWidget.jsx) |
| **04 / The feedback loop** | Vercel Analytics and Speed Insights instrumentation | [root layout](src/app/layout.js) |

### Reading comes first

The 3D crystal is the centrepiece of the hero, but text never has to compete with it:

- Once you scroll past the hero, the crystal glides into the right-hand margin (on phones it peeks in from the edge), and detail pages open with it already there.
- Cards are frosted glass, so the crystal shows through as a soft glow rather than hard edges behind the letters.
- Sections rise in once and then stay put; nothing fades or blurs out while you read or scroll back.
- If WebGL is unavailable, the page keeps its animated 2D background instead of failing to load.
- With reduced motion turned on, smooth scrolling and entrance animations are switched off.

## Plate 02 / The layers beneath the experience

<div align="center">

<img src="public/studio/exploded-system.svg" width="100%" alt="Original editorial diagram showing the portfolio's presentation, content, AI assistant and public metadata layers" />

<sub>Architecture illustration based on the current source. Optional integrations are shown as optional; this is not a live system-health dashboard.</sub>

</div>

**What is present in source:**

- **Presentation:** Next.js 16 / React 19, Framer Motion, Three.js, a season-aware theme system and interactive visual components.
- **Content:** curated project/case-study records with an **optional Sanity CMS** path and checked-in fallbacks.
- **AI:** an API route that attempts a configured **Groq** model with a **Gemini fallback** if available. The model answers from curated context; a vector-database retrieval pipeline is **not established by this route**.
- **Instrumentation:** the layout includes Vercel Analytics and Speed Insights components; this is not a claim about a measured Lighthouse score.

For the actual integration logic, start with [layout.js](src/app/layout.js), [content-service.js](src/lib/cms/content-service.js) and [api/chat/route.js](src/app/api/chat/route.js).

## The project exhibit / Four different worlds

<table>
<tr>
<td width="50%" valign="top">

**01 / [Sentinance](https://github.com/HuLaxx/Sentinance) — The Signal Atlas**

An AI market observatory: streaming data, model experiments and interpreted research signals.

[Portfolio case](https://portfolio.hulax.uk/case/sentinance) · [Technical story](https://github.com/HuLaxx/Sentinance#readme)

</td>
<td width="50%" valign="top">

**02 / [GraphGuard](https://github.com/HuLaxx/GraphGuard) — The Evidence Graph**

An investigative casefile: relationship graphs, ML risk scoring, model explanations and analyst review.

[Portfolio case](https://portfolio.hulax.uk/case/graphguard) · [Technical story](https://github.com/HuLaxx/GraphGuard#readme)

</td>
</tr>
<tr>
<td width="50%" valign="top">

**03 / [FleetFlow](https://github.com/HuLaxx/FleetFlow) — The Dispatch Atlas**

A dispatcher’s route worksheet: order manifests, vehicle constraints, route proposals and operational events.

[Portfolio case](https://portfolio.hulax.uk/case/fleetflow) · [Technical story](https://github.com/HuLaxx/FleetFlow#readme)

</td>
<td width="50%" valign="top">

**04 / [Shiftify](https://github.com/HuLaxx/Shiftify) — The Music Passport**

A music-library product study: portable tracklists, reviewed records and clear credential boundaries.

[Portfolio case](https://portfolio.hulax.uk/case/shiftify) · [Technical story](https://github.com/HuLaxx/Shiftify#readme)

</td>
</tr>
</table>

A map of how these projects share engineering disciplines lives on [my GitHub profile](https://github.com/HuLaxx).

## Open the studio locally

Install a version of Node.js supported by Next.js 16, then:

~~~bash
git clone https://github.com/HuLaxx/my-portfolio.git
cd my-portfolio
npm ci
npm run dev
~~~

Open [**http://localhost:3000**](http://localhost:3000).

Useful routes: [Home](http://localhost:3000) · project case studies at \`/case/<slug>\` · roles at \`/role/<slug>\` · employers at \`/company/<slug>\` · degrees at \`/education/<slug>\`.

### Optional integrations

| Feature | What it needs | What happens without it |
| :--- | :--- | :--- |
| **Sanity CMS** | Sanity project, dataset and relevant environment variables | Checked-in fallback content is used |
| **AI chat** | \`GROQ_API_KEY\`; optional \`GOOGLE_GENERATIVE_AI_API_KEY\` for failed-Groq fallback | API chat reports a configuration error |
| **Vercel Analytics** | A correctly configured deployment for observable data | Package presence alone does not establish tracked analytics |

**Data/privacy boundary:** chat questions may be sent to the configured external AI provider. Do not send secrets or private documents to the demo chat.

### Quality commands

~~~bash
npm run lint
npm run build
~~~

These commands are provided for reproduction. **Current lint/build status has not been verified as part of the graphic and README redesign.**

## Ongoing studio notes

- [x] Build original contact-sheet and source-backed architecture artwork.
- [x] Retire the separate Making Of and constellation pages to keep the site focused.
- [x] Move the 3D crystal out of the reading line and make cards readable over it.
- [x] Remove outdated biography, stack and profile-link references from this README.
- [x] Clearly distinguish configured services from guaranteed live behaviour.
- [ ] Test the current production build, browser accessibility and mobile layout.
- [ ] Benchmark animation and 3D performance on constrained devices.
- [ ] Verify live domain and case-study routing after deployment.
- [ ] Review image/audio licensing and third-party asset permissions for public hosting.
- [ ] Audit supporting résumé/project performance claims against reproducible evidence before treating metrics as verified.

[**Open the repo-specific makeover checklist**](docs/CREATIVE_CHECKLIST.md).

---

<div align="center">

### DESIGN IS THE DOOR. ENGINEERING IS WHAT OPENS IT.

**Rahul Khanke / HuLaX** · [Portfolio](https://portfolio.hulax.uk/) · [GitHub](https://github.com/HuLaxx) · [LinkedIn](https://www.linkedin.com/in/rahulkhanke/) · [Email](mailto:rahulkhanke786@gmail.com)

<sub>Four projects, four visual dialects, one studio learning in public.</sub>

</div>
