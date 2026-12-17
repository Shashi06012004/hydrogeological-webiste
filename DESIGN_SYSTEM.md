# Groundwater Intelligence Platform — Design System

This design system combines the clean, data-led hydrogeological credibility of JalDrishti with the conversion-focused service clarity of Borewell Point Checking, built on a strict 4px spatial grid and accessible WCAG AA contrast ratios.

---

## 1. Layout Structure
- **Container Width:** `max-width: 1280px` (`.container-shell`) with `16px` mobile, `24px` tablet, and `32px` desktop horizontal padding.
- **Spacing Scale (4px Grid):** `4px`, `8px`, `12px`, `16px`, `20px`, `24px`, `32px`, `48px`, `64px`, `80px`.
- **Sticky Navigation:** `64px` (`h-16`) single-row desktop bar with `36px` (`h-9`) nav links, brand mark, language switcher (`EN / తెలుగు`), phone quick-link, and primary `Book a Survey` CTA.
- **Admin Shell:** `240px` (`w-60`) fixed sidebar + `64px` top bar + `1400px` max-width fluid workspace.

---

## 2. Color Palette
| Token | Hex | Usage |
| --- | --- | --- |
| Primary (`brand.primary`) | `#0A6EBD` | Primary action buttons, active links, primary metric emphasis, section eyebrows |
| Primary Hover (`brand.primaryDark`) | `#085696` | Hover state for primary actions |
| Secondary (`brand.secondary`) | `#00A86B` | Eco/aquifer icons, verified indicators, positive highlights |
| Secondary Accessible Fill | `#007D4F` | White-text WhatsApp & verified action buttons (≥4.5:1 contrast) |
| Accent (`brand.accent`) | `#FFB703` | High-intent hero CTA button (`#1F2937` text), candidate borewell station markers |
| Background (`brand.bg`) | `#F8FAFC` | Primary page canvas |
| Card Surface | `#FFFFFF` | Elevated cards and form panels with `1px` `rgba(15, 23, 42, 0.08)` hairline |
| Text Primary (`brand.ink`) | `#1F2937` | Headings, body copy, button labels on `#FFB703` |
| Dark Hero / Footer Anchor | `#061830` / `#0A2342` | Hero gradient backdrop & dark footer surface |

---

## 3. Typography Scale
- **Display Font:** `Plus Jakarta Sans` (`weight: 500–600`, `-0.02em` to `-0.03em` tracking)
- **Body Font:** `Inter` + `Noto Sans Telugu` (`weight: 400–500`)
- **Monospace Font:** `JetBrains Mono` (`tabular-nums` for station IDs, step badges, phone numbers, and analytics counters)

| Element | Size | Line Height | Weight |
| --- | --- | --- | --- |
| Hero H1 | `36px` mobile / `52px` desktop | `1.08` | `600` |
| Section H2 | `28px` mobile / `36px` desktop | `1.15` | `600` |
| Card H3 | `18px` | `1.3` | `600` |
| Body Copy | `14px`–`16px` | `1.6` | `400` |
| Meta / Eyebrow | `12px` | `1.3` | `500–600` |

---

## 4. Component Styles
- **Buttons:** `44px` (`h-11`) standard height, `8px` (`rounded-lg`) radius, `active:scale-[0.98]` tactile press feedback.
  - `.btn-primary`: `#0A6EBD` fill, white text.
  - `.btn-accent`: `#FFB703` fill, `#1F2937` text (hero primary CTA).
  - `.btn-secondary`: white fill with `rgba(15, 23, 42, 0.1)` border.
  - `.btn-whatsapp`: `#007D4F` fill, white text.
- **Cards (`.surface-card`):** `12px` (`rounded-xl`) radius, `#FFFFFF` background, `1px` border, subtle neutral elevation (`0 1px 3px rgba(10, 35, 66, 0.05)`).
- **Glass Panel (`.glass-panel`):** `16px` (`rounded-2xl`) radius, `rgba(255, 255, 255, 0.07)` fill with `backdrop-blur-md` and `1px` `rgba(255, 255, 255, 0.15)` border for dark hero telemetry panels.
- **Form Inputs (`.input-field`):** `40px` (`h-10`) height, `8px` radius, `#0A6EBD` focus ring.
- **Floating WhatsApp Button:** Fixed bottom-right (`bottom-5 right-5`), `48px` height pill, high-contrast `#007D4F`.

---

## 5. Homepage Section Architecture (11 Sections)
1. **Hero Section:** Asymmetric split with value proposition, `Book Survey` (`#FFB703`) + `Call Expert` CTAs, and interactive `SurveyProfilePreview` (`ADMT AX500`, `PQWT S500`, `DDR1`).
2. **Trust Indicators:** 4-column animated counter strip driven by Admin Settings (`Years of experience`, `Successful surveys`, `Client count`, `Service locations`).
3. **About Company:** Editorial summary paired with 4 surveying instrument cards.
4. **Services Section:** 6-card grid (`Groundwater Survey`, `Borewell Point Detection` / `Selection`, `Hydro Geological Survey`, `Vastu Water Point Analysis`, `Electrical Resistivity Survey`, `Water Level Detection`).
5. **Why Choose Us:** Scientific benefits list + 8-sector client directory.
6. **Step-by-Step Process:** 4-step numbered workflow cards.
7. **Service Areas:** Dynamic region cards populated from `BusinessSettings`.
8. **Testimonials:** Interactive `TestimonialSlider` powered by verified MongoDB records.
9. **FAQ Section:** Live accessible accordion (`aria-expanded`).
10. **Contact & Lead Generation:** Direct location/map summary + validated `EnquiryForm` + Gallery preview strip.
11. **Footer:** Navigation, coverage, contact links, and scientific integrity disclaimer.

---

## 6. Animation Guidelines
- **Easing:** `cubic-bezier(0.22, 1, 0.36, 1)` (`ease-unslop`).
- **Durations:** `150ms` for hover/press/accordion transitions, `400ms` for hero entrance, `800ms` ease-out for `AnimatedCounter` scroll triggers.
- **Restraint:** Animate only `opacity`, `transform`, `background-color`, and `border-color`. Avoid infinite pulsing or layout-thrashing animations.

---

## 7. Mobile Responsiveness Strategy
- **Mobile-First Breakpoints:** Single-column stacking below `640px` (`sm`), 2-column grids at `sm`/`md` (`768px`), full 12-column and 3–4 column grids at `lg` (`1024px`).
- **Touch Targets:** Minimum `40px`–`48px` interactive heights across buttons, hamburger navigation drawer, FAQ triggers, and slider dots.
- **Media:** Lazy-loaded responsive aspect-ratio containers (`aspect-[16/10]`, `aspect-[4/3]`) preventing Cumulative Layout Shift (CLS).
