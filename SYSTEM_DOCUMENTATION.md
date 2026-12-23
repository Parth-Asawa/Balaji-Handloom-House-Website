# Balaji Handloom House — Public Website Documentation

> **For Future AI Agents (Antigravity / Developers):**  
> Read this file first whenever opening this repository on a new laptop or Google account.  
> **Rule:** Whenever a new feature is finalized and shipped, update this file and commit it to GitHub.

---

## 1. Overview & Live Domain

- **Live URL:** `https://balajihandloomhouse.in` (`www.balajihandloomhouse.in`)
- **GitHub Repo:** `Parth-Asawa/Balaji-Handloom-House-Website`
- **Hosting:** Vercel (Vite SPA with `vercel.json` fallback rewrite to `/index.html`)
- **Companion POS Repo:** `Parth-Asawa/Balaji-Handloom-House-Billing-App` (hosted separately at `https://pos.balajihandloomhouse.in`)

### Business Details (`src/data/catalog.ts`)
- **Name:** Balaji Handloom House — Home Furnishings & Heritage Handlooms
- **Address:** `# 4-2-453/2, Beside Badi Chawdi Police Station Lane, Ramkote, Sultan Bazar, Hyderabad, Telangana 500095`
- **Timings:** `Mon–Sat: 11:00 AM – 9:00 PM | Sun: 11:00 AM – 3:00 PM`
- **Phone:** `9989189290`
- **WhatsApp Enquiries:** `+91 76749 39354` (`917674939354`)
- **Instagram:** `@balajihandloomhouse123`
- **Business Model:** Showcase & interactive enquiry website (no online checkout — visitors shortlist items and send a WhatsApp enquiry or visit the Ramkote showroom).

---

## 2. Tech Stack & Folder Structure

- **Framework:** React 19 + TypeScript + Vite 8 + Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** `react-router-dom` v7 (`BrowserRouter`)
- **Animations & Icons:** `framer-motion`, `lucide-react`
- **Typography:** Cormorant Garamond (serif headings) + Plus Jakarta Sans (body), loaded in `index.html`

### Routes (`src/App.tsx`)
| Path | Page Component | Purpose |
| :--- | :--- | :--- |
| `/` | `src/pages/Home.tsx` | Editorial flagship hub: split hero with live fabric mood switcher, textile marquee, 6 category portals, Room Studio preview, Lookbook pins, bestsellers, and showroom banner. |
| `/collections` & `/collections/:category` | `src/pages/Collections.tsx` | Full filterable catalogue (Category, Size, Search `?q=...`) with Quick View modal and Enquiry Bag actions. |
| `/room-visualizer` | `src/pages/RoomVisualizer.tsx` | Interactive Room Studio: 4 room scenes, Morning Daylight vs. Warm Evening Lamp toggle, 5 color moods, size selector, and WhatsApp combo CTA. |
| `/lookbook` | `src/pages/Lookbook.tsx` | 4 interactive magazine spreads with clickable room hotspots, fabric specs, and 1-tap full-look WhatsApp enquiry. |
| `/about` | `src/pages/About.tsx` | Store heritage, live Open Now (`11 AM – 9 PM`) indicator, Wedding Trousseau & Wholesale/Bulk info, and embedded Google Map. |
| `/privacy` | `src/pages/Privacy.tsx` | Meta / WhatsApp Business compliance Privacy Policy page (`https://balajihandloomhouse.in/privacy`). |
| `/community` | `vercel.json` + `src/App.tsx` | Redirects to the WhatsApp Community (`https://chat.whatsapp.com/C7SBQkQTN342DzkWGWNNV2`) so Meta WhatsApp template buttons can use `https://balajihandloomhouse.in/community`. |

### Shared Components & State
- `src/context/EnquiryContext.tsx` — `localStorage`-backed Enquiry Bag (`balaji_website_shortlist`) across all pages.
- `src/components/Navbar.tsx` — Top announcement bar, navigation links, search bar, Enquiry Bag button, WhatsApp CTA, and category quick strip.
- `src/components/EnquiryDrawer.tsx` — Slide-over shortlist drawer that formats a combined WhatsApp message.
- `src/components/Footer.tsx` — Multi-column footer with store info and `/privacy` link.
- `src/data/catalog.ts` — `STORE_INFO`, `CATEGORY_TABS`, `CATALOG_PRODUCTS`, `ROOM_HOTSPOTS`, and `buildWhatsAppUrl`.
- `public/images/` — Local `.jpg` assets (`hero-bedroom.jpg`, `cat-bedsheets.jpg`, `cat-comforters.jpg`, `cat-blankets.jpg`, `cat-dining.jpg`) + `logo.png` / `logo.ico`.

---

## 3. Local Development Commands

```bash
npm install
npm run dev       # Local dev server
npm run build     # TypeScript check (tsc -b) + production Vite build
```
