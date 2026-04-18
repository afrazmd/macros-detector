# Home Screen — UI/UX Design Spec

# Home Screen — Design & UI Spec

## Concept

The home screen has two distinct states: **Idle** (before upload) and **Results** (after analysis).
The layout is a clean two-column split that transforms as the user interacts with it.

---

## Layout — Two Column Split

```
┌─────────────────────────┬─────────────────────────┐
│                         │                         │
│      LEFT PANEL         │      RIGHT PANEL        │
│   (text / results)      │   (upload zone)         │
│                         │                         │
└─────────────────────────┴─────────────────────────┘
```

On mobile: stack vertically. Upload zone on top, content below.

---

## State 1 — Idle (No Image Uploaded)

### Right Panel — Upload Zone

- A **large square box** (roughly 480×480px on desktop), centered in the right half
- Dashed border, slightly rounded corners
- Inside the box:
  - A subtle upload icon (e.g., a tray with an up arrow)
  - Primary text: `"Drop your meal here"`
  - Secondary text: `"or click to browse"`
- **Interactions**:
  - Drag a file over → border lights up, background shifts slightly, text changes to `"Release to analyze"`
  - Click anywhere in the box → opens the native file picker
  - Accept: `image/*` only
- The box should feel large and inviting — not a small inline input

### Left Panel — Hero Text

Display atmospheric copy that sets the tone of the app. Suggested content:

```
You ate it.
Now let's know it.

Snap a photo of any meal and we'll break down
exactly what went into your body — calories,
protein, carbs, fat, and the vitamins and minerals
your body actually cares about.

No guessing. No manual logging.
Just a photo.
```

- Large display heading for the first two lines
- Smaller body copy for the paragraph
- Optionally include 3 small icon+label pairs below the text:
  - 🥩 Macros breakdown
  - 💊 Vitamins & minerals
  - ⚡ Powered by GPT-4o Vision

---

## State 2 — Processing (Image Uploaded, Waiting for API)

### Right Panel — Spinner State

- The upload box disappears
- The uploaded meal image appears **in its place** (same square dimensions), slightly dimmed (e.g., 50% opacity)
- Centered on top of the dimmed image: an **animated processing circle**
  - A circular spinner (CSS `border` animation or SVG stroke-dashoffset)
  - Below the spinner: small text — `"Analyzing your meal..."`
- The image should be shown with `object-fit: cover` inside the square

### Left Panel — During Processing

- The hero text **fades out**
- Replace with a subtle loading placeholder or keep it visible but slightly dimmed — designer's choice
- Do not show any results yet

---

## State 3 — Results (API Responded)

### Right Panel — Image Stays

- The meal image **remains** in the right panel (full opacity now, no spinner)
- Below the image, optionally show the detected foods as small pills/tags:
  - e.g., `Grilled Chicken` · `Brown Rice` · `Broccoli`
- A small `"Try another meal →"` button or link to reset

### Left Panel — Nutritional Breakdown

Render results in two sections, stacked vertically:

---

#### Section A — Primary Macros

A set of **4 large stat cards** in a 2×2 grid:

```
┌──────────────┬──────────────┐
│  🔥 Calories  │  💪 Protein   │
│    520 kcal  │    38g       │
├──────────────┼──────────────┤
│  🌾 Carbs    │  🥑 Fat       │
│    45g       │    18g       │
└──────────────┴──────────────┘
```

- Each card has: icon + label + big number + unit
- Optionally add fiber as a 5th smaller card below

---

#### Section B — Micronutrients

A **list/table** of vitamins and minerals below the macro cards:

```
Vitamin A     ──────────░░░░   420 mcg   52% DV
Vitamin C     ████████░░░░░░   34 mg     38% DV
Iron          ████░░░░░░░░░░   3.2 mg    18% DV
Calcium       ██░░░░░░░░░░░░   95 mg     10% DV
Vitamin D     █░░░░░░░░░░░░░   1.2 mcg    6% DV
Potassium     ████████████░░   620 mg    13% DV
Sodium        ██████░░░░░░░░   480 mg    21% DV
```

- Show as horizontal progress bars with label, value, and % Daily Value
- Color-code bars: green for healthy levels, amber for moderate, red if very high (sodium)
- Include a small disclaimer at the bottom: `"Estimates based on visual analysis. Portion sizes may vary."`

---

## Animations & Transitions

| Moment | Animation |
|---|---|
| File dragged over upload box | Border pulses, background tint appears |
| Image dropped / selected | Upload box fades → image fades in with slight scale-up |
| Spinner appears | Fade in over the image |
| Results arrive | Left panel content fades in with staggered delay per card |
| Macro cards | Each card slides up + fades in with 80ms delay between them |
| Progress bars | Width animates from 0 to final value over 600ms on mount |

---

## Color Palette Suggestion

Minimal, warm, and muted — a parchment-and-ember feel. No loud colors. Everything should feel like warm paper and burnt clay.

| Token | Value | Usage |
|---|---|---|
| `--bg` | `#f5f0e8` | Page background (warm off-white / parchment) |
| `--surface` | `#ede8dc` | Cards, panels (slightly deeper than bg) |
| `--border` | `#d6ccb8` | Upload box border, dividers |
| `--accent` | `#c8692a` | Primary accent — burnt orange |
| `--accent-soft` | `#e8a96a` | Hover states, progress bar fills (muted amber) |
| `--text-primary` | `#1e1a14` | Headings (near-black with warm undertone) |
| `--text-muted` | `#8a7d6b` | Labels, secondary text (warm grey) |
| `--macro-bar` | `#c8692a` | All macro/micro progress bars (same accent) |
| `--tag-bg` | `#e2dace` | Food tag pill backgrounds |

**Rules:**
- No blues, greens, or purples anywhere
- Progress bars all use the same `--accent` / `--accent-soft` — no per-nutrient color coding
- Keep it to 2–3 colors max on screen at any time
- White is never used — always use `--bg` or `--surface` instead

---

## Typography Suggestion

- **Display / Headings**: Something with character — e.g., `Syne`, `DM Serif Display`, or `Clash Display`
- **Body / Data**: Clean and readable — e.g., `DM Sans`, `Geist`, or `IBM Plex Sans`
- Load via `next/font` or Google Fonts import in `layout.js`

---

## Responsive Behavior

| Breakpoint | Layout |
|---|---|
| `lg` (1024px+) | Two columns, side by side |
| `md` (768px) | Two columns, slightly compressed |
| `sm` (< 768px) | Single column: upload zone on top, results below |

---

## Accessibility Notes

- Upload zone must be keyboard-accessible (focusable, `Enter`/`Space` to open picker)
- All images must have `alt` text
- Progress bars should have `aria-valuenow` and `aria-valuemax`
- Color alone should not convey meaning (pair colors with labels)
