# monis.rent — Workspace Designer

An interactive workspace configurator for **monis.rent**, a company that rents premium office equipment to digital nomads in Bali, Indonesia.

🔗 **Live Demo:** https://monis-workspace-designer-htsja0fl7-wibodevid-1681s-projects.vercel.app

---

## What It Does

Users can visually build their dream workspace by:

- **Selecting a desk** and **chair** (radio — pick one each)
- **Adding monitors** (up to 3, with quantity controls)
- **Choosing a computer, keyboard, and mouse** (optional radio picks)
- **Toggling accessories** like webcam, microphone, coffee machine, plant
- Seeing a **real-time flat desk preview** that updates as items are added/removed
- Viewing an **itemized price summary** with weekly/monthly billing toggle (20% monthly discount)
- Clicking **"Rent Your Setup!"** to open a checkout modal linking to `my.monis.rent`

Each product card shows a **real photo**, a short description, and a **View** button that opens a full detail modal with specs and monthly price calculation.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS only — no UI libraries |
| Language | TypeScript |
| Fonts | Syne (headings) + DM Sans (body) via Google Fonts |
| Images | Unsplash (product photos, unoptimized for zero-config deploy) |
| Deploy | Vercel (zero config) |
| State | React `useState` + `useCallback` — no backend |

---

## File Structure

```
src/
  app/
    layout.tsx          ← Google Fonts setup, metadata
    page.tsx            ← Entry point
    globals.css         ← Tailwind base, animations, green glare effects
  components/
    WorkspaceDesigner   ← Root component, all state lives here
    ProductSelector     ← Left panel — tabbed product picker with ◀▶ scroll arrows
    WorkspacePreview    ← Center — flat front-facing desk illustration (CSS)
    SummaryPanel        ← Right panel — itemized list, billing toggle, CTA
    PhotoModal          ← Product detail modal (photo, specs, pricing)
    RentModal           ← Checkout modal linking to monis.rent
  data/
    products.ts         ← All 25 products with prices, descriptions, specs, images
  types/
    index.ts            ← TypeScript interfaces
```

---

## Design Decisions

- **White premium background** with subtle emerald green radial glare gradients — matches a clean, tropical-tech aesthetic
- **Flat front-facing desk view** instead of isometric — clearer and less confusing to read
- **3-panel layout** (selector | preview | summary) — collapses to tabbed view on mobile
- **Scroll arrows on category tabs** — avoids hidden overflow confusion on narrow screens
- **Inline product photos** with fallback emoji — immediately shows what users are renting
- **No backend, no auth, no external state** — fully static, deploys in seconds on Vercel

---

## What I'd Improve With More Time

- **Drag-to-arrange** items on the desk preview (react-dnd)
- **Preset bundle packs** (e.g. "The Nomad Starter", "Content Creator Pack")
- **Animated desk preview** with smoother item transitions and depth layering
- **Real product images from monis.rent** once API/CDN is available
- **Cart persistence** via localStorage so users don't lose their setup on refresh
- **WhatsApp CTA** alongside the monis.rent link for direct inquiry

---

## Running Locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Deploy

```bash
# Push to GitHub, then import on vercel.com — zero config needed
npm run build  # verify first
```
