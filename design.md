## name: SubLease
description: Managed subscription slot leasing, set in warm botanical sand and deep forest canopy.
colors:
forest-emerald: "#15803d"
forest-deep: "#116631"
forest-bright: "#22c55e"
canopy: "#091a10"
ink: "#0b140e"
slate: "#3e4a42"
sand: "#f4f6f4"
moss-tint: "#ebf3ed"
paper: "#fcfdfc"
rule: "rgb(11 20 14 / 0.12)"
rule-strong: "rgb(11 20 14 / 0.22)"
rule-on-canopy: "rgb(244 246 244 / 0.14)"
success: "#15803d"
success-soft: "#dcfce7"
typography:
display:
fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
fontSize: "clamp(2.55rem, 1.8rem + 2.85vw, 4.05rem)"
fontWeight: 400
lineHeight: 1.02
letterSpacing: "-0.045em"
display-compact:
fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
fontSize: "2rem"
fontWeight: 400
lineHeight: 1.02
letterSpacing: "-0.045em"
headline:
fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
fontSize: "clamp(2.1rem, 1.6rem + 1.9vw, 3.2rem)"
fontWeight: 400
lineHeight: 1.03
letterSpacing: "-0.045em"
title:
fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
fontSize: "clamp(1.3rem, 1.15rem + 0.5vw, 1.45rem)"
fontWeight: 400
lineHeight: 1.12
letterSpacing: "-0.035em"
lead:
fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
fontSize: "14.5px"
fontWeight: 400
lineHeight: 1.65
letterSpacing: "0em"
body:
fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
fontSize: "13px"
fontWeight: 400
lineHeight: 1.6
letterSpacing: "0em"
support:
fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
fontSize: "15.5px"
fontWeight: 400
lineHeight: 1.6
letterSpacing: "0em"
support-lg:
fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
fontSize: "17px"
fontWeight: 400
lineHeight: 1.6
letterSpacing: "0em"
label:
fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
fontSize: "10px"
fontWeight: 400
lineHeight: 1
letterSpacing: "0em"
caption:
fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
fontSize: "9px"
fontWeight: 400
lineHeight: 1
letterSpacing: "0em"
micro:
fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
fontSize: "8.5px"
fontWeight: 400
lineHeight: 1
letterSpacing: "0em"
numeric:
fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
fontSize: "38px"
fontWeight: 400
lineHeight: 1
letterSpacing: "-0.045em"
fontFeature: "tnum"
button:
fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
fontSize: "13.5px"
fontWeight: 500
lineHeight: 1
letterSpacing: "-0.01em"
code:
fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
fontSize: "10.5px"
fontWeight: 400
lineHeight: 1.7
letterSpacing: "0em"
rounded:
inset: "16px"
card: "20px"
checkout: "26px"
panel: "28px"
stage: "36px"
banner: "44px"
pill: "999px"
spacing:
hairline: "0.375rem"
control: "0.75rem"
block: "1rem"
card: "1.5rem"
card-lg: "2rem"
gutter: "2.7rem"
section: "clamp(5rem, 3.4rem + 4.2vw, 8.5rem)"
band: "clamp(5.5rem, 3.6rem + 5.4vw, 9rem)"
components:
button-primary:
backgroundColor: "{colors.forest-bright}"
textColor: "{colors.ink}"
typography: "{typography.button}"
rounded: "{rounded.pill}"
padding: "0 1.25rem"
height: "44px"
button-primary-hover:
backgroundColor: "{colors.forest-emerald}"
button-primary-large:
backgroundColor: "{colors.forest-bright}"
textColor: "{colors.ink}"
typography: "{typography.button}"
rounded: "{rounded.pill}"
padding: "0 1.5rem"
height: "48px"
button-secondary:
textColor: "{colors.ink}"
typography: "{typography.button}"
rounded: "{rounded.pill}"
padding: "0 1.25rem"
height: "44px"
button-dark:
backgroundColor: "{colors.ink}"
textColor: "{colors.sand}"
typography: "{typography.button}"
rounded: "{rounded.pill}"
padding: "0 1.25rem"
height: "44px"
feature-card:
backgroundColor: "{colors.moss-tint}"
textColor: "{colors.ink}"
rounded: "{rounded.card}"
padding: "1.5rem"
input-amount:
backgroundColor: "{colors.paper}"
textColor: "{colors.ink}"
typography: "{typography.numeric}"
rounded: "{rounded.inset}"
padding: "0.875rem 1rem"
height: "58px"
chip-active:
backgroundColor: "{colors.ink}"
textColor: "{colors.sand}"
typography: "{typography.label}"
rounded: "{rounded.pill}"
padding: "0.375rem 0.75rem"
height: "28px"
nav-link:
textColor: "{colors.slate}"
typography: "{typography.body}"
height: "20px"

# Design System: SubLease

## Overview

**Creative North Star: "Canopy Horizon"**

SubLease carries over the structural discipline of Apex—crisp 1px hairlines, regular-weight Geist typography, generously rounded controls, and alternating light and dark fields—while shifting the entire chromatic world to deep forest green. Botanical Sand (`#f4f6f4`) is the daylight half of the page: a clean, slightly mineral off-white field where headings, prices, and hairlines sit in deep pine ink (`#0b140e`). Canopy (`#091a10`) is the night half: a rich, dark forest-black field that anchors the hero screen and full-width dark bands. Between them sits a crisp forest-emerald and leaf-green accent, marking live availability, active slots, and primary actions without noise.

The hero adopts an editorial **Huly-inspired stacked composition**: a bold, left-aligned display headline, concise subcopy, and a single primary pill CTA in the upper hero block, anchored directly above a wide, cleanly framed product showcase (an image of the SubLease dashboard). There are **no** vertical laser beams, neon streaks, or glowing energy lines—visual restraint keeps the product frame crisp and readable.

The signature texture remains the **canvas ASCII gradient**, adapted to a **forest green ramp**: glyph density falls off smoothly from deep canopy (`#091a10`) through forest emerald (`#15803d`) to soft sage/mint (`#86efac`), dimmed behind a canopy scrim so the left-aligned headline reads first and the ASCII field acts as quiet atmospheric texture.

**Key Characteristics:**

* Two fields only: botanical sand paper (`#f4f6f4`) and forest canopy (`#091a10`), swapped by band, never blended into a muddy tint.

* Forest green accent system: Forest Bright (`#22c55e`) on dark canopy surfaces and Forest Emerald (`#15803d`) on light sand surfaces, giving high legibility across both fields.

* Huly-style hero architecture: left-aligned headline, subcopy, and CTA in the top half, transitioning cleanly into a wide, bordered dashboard image showcase below—zero laser effects.

* Regular-weight display type (`400`), tightly tracked, paired with a deliberately compressed reading scale underneath.

* Fully rounded controls (`999px`) sitting against soft concentric card radii (`20px` to `44px`) and 1px hairlines.

* Tabular numerals (`.num`) everywhere a price, seat count, countdown, or discount appears.

**Motion.** Two authored behaviours, no more. Lifted objects drift on independent 12s and 16s loops with a `cubic-bezier(0.455, 0.03, 0.515, 0.955)` ease, rotating ±1.2° and translating ±10–12px around a fixed reading pocket. Entrances rise 14px into place over 0.7s on `cubic-bezier(0.22, 1, 0.36, 1)` with 0.12s and 0.24s stagger. Everything else is a 200–300ms colour or height transition. `prefers-reduced-motion` removes drift and rise entirely.

## Colors

A botanical, low-saturation paper palette anchored by deep forest canopy and crisp leaf-green accents. Every neutral is tinted subtly toward green so nothing reads as cold slate-blue or warm amber.

### Primary

* **Forest Bright** (`#22c55e`): Primary button fill on dark canopy surfaces, the terminal period on the hero headline, active live-inventory status dots, focus rings, and the bright band of the ASCII gradient.

* **Forest Emerald** (`#15803d`): Deep forest accent used for hover fills on primary buttons, active pricing indicators on light sand, badges, and the mid-band of the ASCII gradient.

* **Forest Deep** (`#116631`): Pressed-in accent state and deep gradient anchor on light cards and CTA stages.

### Tertiary

* **Mint Highlight** (`#86efac`) & **Success Wash** (`#dcfce7`): Used for high-contrast highlights inside the ASCII gradient ramp, active slot badges (`ACTIVE · 28 DAYS LEFT`), and savings pills (`Save 70%`).

### Neutral

* **Botanical Sand** (`#f4f6f4`): The page canvas and the light half of the system. Body background, secondary button fill, inset panels, and light text on canopy.

* **Moss Tint** (`#ebf3ed`): The tint that marks a card or panel as a raised surface on sand. Feature cards, the savings/duration panel, and hover fills.

* **Bright Paper** (`#fcfdfc`): Near-white product surfaces — plan cards, checkout modal, floating status chips, input wells. Softer than `#ffffff`; pure white is reserved only for high-contrast controls or QR/copy tiles.

* **Canopy** (`#091a10`): The dark forest field. Hero background, dark contrast bands, the credential vault preview, and the shadow tint for every cast shadow on the page.

* **Ink** (`#0b140e`): Primary text, headings, active chip fills, and dark buttons. Deeper than canopy so text on canopy separates cleanly.

* **Slate** (`#3e4a42`): Secondary text — descriptions, labels, metadata, footer links. Tinted toward green-grey.

* **Hairline** (`rgb(11 20 14 / 0.12)`): Default 1px rule on sand. Borders, table cells, dividers. Never thicker than 1px.

* **Strong Hairline** (`rgb(11 20 14 / 0.22)`): Border of secondary controls and the small rule beside a card index.

* **Canopy Hairline** (`rgb(244 246 244 / 0.14)`): Inverted 1px rule for dark canopy fields and the hero product frame border.

### Named Rules

**The Forest Green Discipline Rule.** Every saturated accent sits along the forest-to-emerald-to-mint axis. Do not introduce warm orange, cool blue, or violet anywhere in marketing chrome.

**The Paper, Not White Rule.** Page surfaces are botanical sand (`#f4f6f4`) and card surfaces are bright paper (`#fcfdfc`) or moss tint (`#ebf3ed`). Pure white appears only inside small high-contrast product elements.

**The Tinted Grey Rule.** Never use an untinted neutral grey (`#808080`). Every neutral is pulled slightly toward green so surfaces harmonize with Canopy and Sand.

## Typography

**Display Font:** Geist (with `ui-sans-serif`, `system-ui`, `sans-serif`)
**Body Font:** Geist — carries display, body, and UI
**Label/Mono Font:** Geist Mono (with `ui-monospace`, `SFMono-Regular`, `Menlo`, `monospace`)

**Character:** One clean grotesk does all the work at regular weight (`400`). Confidence comes from scale, tight negative tracking, and generous surrounding space, not bold weights. Geist Mono is used intentionally for the hero ASCII gradient field, seat codes, PIN vault reveals, and status tags.

### Hierarchy

* **Display** (400, `clamp(2.55rem, 1.8rem + 2.85vw, 4.05rem)`, 1.02, −0.045em): Hero headline only. **Left-aligned** inside the hero container (Huly layout), balanced wrapping across 2 lines, ending with a Forest Bright terminal period.

* **Headline** (400, `clamp(2.1rem, 1.6rem + 1.9vw, 3.2rem)`, 1.03, −0.045em): Section titles.

* **Title** (400, `clamp(1.3rem, 1.15rem + 0.5vw, 1.45rem)`, 1.12, −0.035em): Plan card and feature-card headings, held to a 20ch measure.

* **Lead** (400, 14.5px, 1.65–1.7): Section standfirsts and paragraphs opposite a heading. Maximum 430–460px.

* **Body** (400, 13px, 1.6): Card descriptions and FAQ answers, held to 44–62ch.

* **Support** (400, 15.5px below `sm`, 17px from `sm` up, 1.6): The hero's left-aligned supporting paragraph beneath the headline, capped at 540px and set at `sand/80` on canopy.

* **Label** (400, 10px, 1): Field labels, table keys, metadata rows.

* **Caption** (400, 9px, 1): Indices, metric labels, card eyebrows, and disclosure rows.

* **Micro** (400, 8.5px, 1): Status tags and compact badges.

* **Numeric** (400, 38px, 1, −0.045em, `tnum`): Plan monthly pricing, savings percentages, and checkout totals.

* **Button** (500, 13.5px, 1, −0.01em): The only role where weight rises above 400.

* **Code** (400, 10.5px, 1.7): PIN vault readouts, invite URLs, and the hero canvas ASCII characters.

**Notes:**

* `h1`–`h4` are pinned to `font-weight: 400` in the base layer, with `font-synthesis-weight: none`.

* Headings use sentence-style title case with a terminal period ("Shared subscriptions, without the full-price bill.").

* Tracking tightens as size grows: `0` at body, `−0.02em` at 15–16px, `−0.035em` at title, `−0.045em` at display.

### Named Rules

**The Regular Weight Rule.** Display and headings never exceed weight 400. Size and tracking carry the hierarchy.

**The Tabular Rule.** Every price (`₦900`), discount (`Save 70%`), seat count (`4 seats open`), countdown, and index uses `.num` (`font-variant-numeric: tabular-nums`, `font-feature-settings: "tnum"`).

**The No-18px Rule.** Reading copy sits at 13–14.5px, support at 15.5–17px, and the jump to 21px is the heading threshold.

## Layout

The page is a centred `1098px` frame on a botanical sand field, with a `1192px` wide frame for the hero showcase and closing CTA banner.

* **Shell:** `.shell` — `max-width: 1098px`, `padding-inline: 1.5rem`, rising to `43.2px` at `1024px` and above.

* **Wide frame:** `1192px` for the hero product showcase frame and closing CTA banner.

* **Huly-Style Hero Layout (No Laser Flow):**

  * **Upper Hero Block:** Inside `.shell`, a left-aligned editorial header block (`max-width: 640px`) containing the live inventory status pill, the two-line Display headline, the Support paragraph, and a single primary CTA button (plus optional quiet secondary link). Left-aligned rather than centred, giving strong directional hierarchy.

  * **Lower Hero Showcase Frame:** Directly below the upper block (`mt-12` to `mt-16`), a full-width `1192px` framed product window (`rounded-panel` / `28px`, 1px `rule-on-canopy` border, displaying a clean dashboard image) anchored to the bottom of the hero band.

  * **Strict No-Laser Rule:** Do **not** render vertical laser beams, light pillars, glowing floor reflections, or radial neon flares behind or around the showcase frame. Atmospheric depth comes solely from the forest-green canvas ASCII gradient behind a subtle scrim.

* **Section rhythm:** `py-section` = `clamp(5rem, 3.4rem + 4.2vw, 8.5rem)` between standard sections; `py-band` = `clamp(5.5rem, 3.6rem + 5.4vw, 9rem)` for dark canopy bands.

* **Split sections:** Reliability/Guarantee and FAQ use a two-column grid (`1fr / 1.05fr` and `0.8fr / 1.2fr`) with the left column `position: sticky` at `top: 7rem` from `lg` upward.

* **Plan Catalog Grid:** Clean 3-column responsive grid on desktop (`1` col mobile, `2` col tablet, `3` col desktop) with `1rem` gaps, displaying Spotify, YouTube Premium, Apple One, Canva Pro, and Netflix with a shared duration toggle (`1 Mo`, `3 Mo (-5%)`, `6 Mo (-10%)`).

* **Footer:** Four groups, `2` columns below `sm` and `4` at `sm` and up, separated by `sm:border-l` hairlines.

* **Header:** `72px` sticky bar, full-bleed, with `.shell` inside it.

### Named Rules

**The Left-Aligned Hero Rule.** Unlike Apex's centred hero, SubLease aligns its hero headline, support copy, and CTA to the left edge of `.shell`, sitting above the wide product showcase frame in the style of Huly.io—without laser effects.

**The One Frame Rule.** Text, tables, and standard grids stop at `1098px`. Only the hero product showcase frame and closing CTA banner extend to `1192px`.

**The Band Rule.** Section-level rhythm comes from swapping the field — canopy (`#091a10`) to botanical sand (`#f4f6f4`) — rather than stacking heavy drop shadows or busy dividers.

## Elevation & Depth

The system is **objects cast, surfaces don't**. Lifted objects — the hero product showcase frame, floating status chips, the checkout modal, and the CTA inner stage — cast a soft, canopy-tinted shadow. Flat surfaces — plan cards, feature cards, metric cells, and footer columns — rely on tonal contrast (`paper` and `moss-tint` against `sand`) and 1px hairlines.

### Shadow Vocabulary

* **Floating chip** (`0 24px 50px -30px rgba(9, 26, 16, 0.50)`): Drifting status annotations (e.g., `Invite sent · 14s ago`). Paired with `backdrop-blur-sm`.

* **Hero Showcase & Checkout Card** (`0 44px 90px -46px rgba(9, 26, 16, 0.58)`): The hero dashboard image frame and the active checkout card.

* **Stage** (`0 50px 120px -50px rgba(9, 26, 16, 0.65)`): The CTA's inner paper stage inside the closing banner.

* **Ambient orb** (`blur-3xl` on `bg-forest-emerald/[0.08]`): A subtle 240px circle tucked behind a feature card corner, clipped by `overflow-hidden`.

* **Header veil** (`backdrop-blur-[12px]` over `bg-sand/[0.96]` on light scroll, or `bg-canopy/[0.92]` over the hero): Clean frosted glass header without turning into a floating pill.

### Named Rules

**The Canopy Shadow Rule.** Every cast shadow is tinted `rgba(9, 26, 16, …)`, never pure neutral black or warm brown.

**The Grain Rule.** The subtle fractal-noise grain overlay is reserved for the closing CTA banner only (`opacity: 0.35`, `mix-blend-mode: soft-light`).

## Shapes

Controls and tags are **fully round** (`999px` on buttons, duration toggles, status badges, and FAQ +/− triggers). Containers are **soft rectangles** with concentric radii: `16px` insets, `20px` plan/feature cards, `26px` checkout modal, `28px` hero showcase window, `36px` stage, `44px` banner. Hairlines are always `1px`.

### Named Rules

**The Full-Round Control Rule.** Every interactive button, pill toggle, and filter chip uses `999px`.

**The Concentric Rule.** Nested radii step down cleanly with padding (`28px` showcase frame → `16px` inner card → `12px` slot row).

## Components

### Buttons

* **Shape:** Fully round (`999px`), `inline-flex`, `0.5rem` icon gap, `font-medium` at `13.5px` with `−0.01em` tracking.

* **Sizes:** `sm` 40px / 16px padding; `md` 44px / 20px padding; `lg` 48px / 24px padding.

* **Primary:** Forest Bright (`#22c55e`) fill with deep ink (`#0b140e`) text on dark canopy surfaces; Forest Emerald (`#15803d`) fill with crisp paper (`#fcfdfc`) text when used on light sand surfaces (or Forest Bright with ink text consistently across both for high-contrast punch).

* **Secondary:** Transparent fill with a 1px strong hairline; on canopy it uses `rule-on-canopy` and `sand` text, hovering to `sand/10`.

* **Hover / Focus / Active:** 200ms `ease-out` transition; `active:scale-[0.98]`; trailing arrow translates `2px` right on hover. Focus ring is a 2px `#22c55e` outline at 3px offset.

### Forest Gradient ASCII Stage (Signature)

* **Used for:** The atmospheric backdrop of the dark Canopy hero band behind the left-aligned headline and showcase frame.

* **Build:** Full-bleed canvas ASCII gradient, `18px` cells, glyph density `0.8`, opacity `0.85`, subtle glow `0.2`, driven by a **four-stop forest green ramp**:

  1. `#091a10` (Deep Canopy base)

  2. `#115e32` (Mid Pine)

  3. `#16a34a` (Rich Emerald)

  4. `#86efac` (Soft Mint/Leaf highlight)

* **Scrim:** A `bg-[#091a10]/55` directional scrim sits over the ASCII field (heavier on the left behind the headline and subcopy) so the left-aligned display text reads at maximum contrast while the forest ASCII characters shimmer subtly across the right and upper field.

* **Interaction:** Gentle pointer movement perturbs the character density wave. Keep it subtle—texture, never a distracting laser.

### Hero Showcase Window (Huly-Inspired)

* **Structure:** Positioned directly beneath the left-aligned hero headline and CTA inside the `1192px` wide frame.

* **Appearance:** `28px` rounded container (`rounded-[28px]`), `1px` `rule-on-canopy` border, subtle inner highlight, and deep canopy shadow.

* **Content:** Renders a crisp image of the **SubLease dashboard** (`object-cover` / clean framed screenshot or dashboard visual) inside the `1192px` hero frame so visitors see the dashboard at a glance without extra interactive clutter in the hero.

### Plan Card

* **Corner:** `20px` (`rounded-card`).

* **Surface:** `bg-paper` (`#fcfdfc`) on sand with a `1px` hairline; hover shifts border to `rule-strong` and subtly tints background toward `moss-tint/50`.

* **Anatomy:**

  * Top row: Service icon + Fulfillment badge (`Family Invite`, `Team Seat`, `PIN Vault`) on left; live stock indicator (`● 4 seats open` in Forest Emerald) on right.

  * Title & Pricing: Service name (`21px`), tabular monthly price (`₦900 / mo`), and crossed-out or muted solo comparison (`Solo: ₦2,500`).

  * Body: Two-line description (`13px` slate) explaining what the user keeps (playlists, personal email, private PIN).

  * Bottom CTA: Full-width or pill `Lease Seat →` button anchored with `mt-auto pt-6`.

### FAQ Row

* **Structure:** Hairline top border per row; `9px` tabular index, `15–16px` question at `−0.02em`, and a `28px` circular `+/−` control that inverts to ink fill when open.

* **Motion:** Smooth `grid-template-rows` expansion over `300ms` `ease-out`, disabled under `prefers-reduced-motion`.

### Navigation

* **Desktop:** `72px` sticky bar with `backdrop-blur-[12px]` and bottom hairline. Wordmark left (geometric SubLease leaf/split mark in Forest Bright + `17px` "SubLease" at `−0.045em`), four `13px` links centre-right (`Plans`, `How it works`, `Guarantee`, `FAQ`), and a `40px` pill CTA (`My Slots` / `Explore Plans`) at the far right.

* **Mobile:** `44px` round menu button toggling a clean full-width drawer separated by 1px hairlines.

## Do's and Don'ts

### Do

* **Do** use the **Huly-style stacked hero layout**: left-aligned display headline, subcopy, and primary CTA above a wide framed dashboard image.

* **Do** keep the **canvas ASCII gradient** in the hero, rendered with the **forest green ramp** (`#091a10` → `#115e32` → `#16a34a` → `#86efac`) behind a legible canopy scrim.

* **Do** keep headings at regular weight (`400`) with tight negative tracking (`−0.035em` to `−0.045em`).

* **Do** apply `.num` (`tabular-nums`) to every Naira price, percentage discount, seat count, and countdown.

* **Do** make every button, toggle, and badge fully rounded (`999px`) and every card softly rounded (`20px`–`28px`).

### Don't

* **Don't** add any laser beams, vertical light pillars, neon glows, or Huly-style light streaks to the hero. Keep only the layout structure, never the laser effect.

* **Don't** leave any leftover Apex orange (`#ff5a1f`), warm ember (`#1f1209`), or apricot (`#fff1eb`) hex codes in the CSS or components.

* **Don't** centre-align the hero headline—keep it left-aligned to match the Huly hero composition.

* **Don't** raise headings above `font-weight: 400`.

* **Don't** add heavy drop shadows to grid cards; reserve cast shadows for lifted surfaces (the hero showcase frame, floating chips, checkout modal, and CTA stage).