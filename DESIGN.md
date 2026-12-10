---
version: alpha
name: Gilt Almanac
description: "A zine-like, typewritten iOS style: warm off-white paper, near-black ink, monospaced caps for every label and button, a soft geometric sans for sentences, white boxes drawn with a black dashed rule, small squared-off block buttons, and a handful of collage stickers — a gilded crescent, a lilac glitter star, a paper rainbow, an engraved sky wheel cropped by the screen corner. Magenta appears only as an underlined link."
colors:
  primary: "#1C1C1C"
  accent: "#D9A02B"
  light:
    canvas: "#F7F7F4"
    surface: "#FFFFFF"
    ink: "#1C1C1C"
    text: "#2A2A2A"
    secondary: "#6B6B69"
    placeholder: "#8F8F8C"
    mute: "#8E8E8E"
    link: "#C4169C"
    ok: "#1E9E6A"
    no: "#E0454B"
    gold: "#D9A02B"
    gold-light: "#FAD977"
    gold-deep: "#9A6210"
    lilac: "#B9A4F0"
    lilac-deep: "#8B72D9"
    engraving: "#E8E8E6"
  dark:
    canvas: "#161615"
    surface: "#1F1F1E"
    ink: "#F4F4F1"
    text: "#E3E3DF"
    secondary: "#A3A39F"
    placeholder: "#7C7C79"
    mute: "#6A6A68"
    link: "#F06BD0"
    ok: "#4CC592"
    no: "#F0767A"
    gold: "#E5B347"
    gold-light: "#FBE08E"
    gold-deep: "#B27A1E"
    lilac: "#C6B5F5"
    lilac-deep: "#9C86E2"
    engraving: "#2A2A29"
typography:
  wordmark: { fontFamily: SF Pro Condensed, fontSize: 46px, fontWeight: 900, lineHeight: 1.0, letterSpacing: 0.5px }
  headline: { fontFamily: Avenir Next, fontSize: 27px, fontWeight: 500, lineHeight: 1.18, letterSpacing: 0px }
  card-title: { fontFamily: Avenir Next, fontSize: 21px, fontWeight: 600, lineHeight: 1.2 }
  row-title: { fontFamily: Avenir Next, fontSize: 16.5px, fontWeight: 600, lineHeight: 1.25 }
  body: { fontFamily: Avenir Next, fontSize: 16px, fontWeight: 400, lineHeight: 1.45 }
  figure: { fontFamily: SF Mono, fontSize: 28px, fontWeight: 700, lineHeight: 1.0 }
  button: { fontFamily: SF Mono, fontSize: 15px, fontWeight: 600, lineHeight: 1.0, letterSpacing: 1.2px }
  eyebrow: { fontFamily: SF Mono, fontSize: 12px, fontWeight: 600, lineHeight: 1.2, letterSpacing: 1.4px }
  note: { fontFamily: SF Mono, fontSize: 11.5px, fontWeight: 400, lineHeight: 1.35 }
  tab: { fontFamily: SF Mono, fontSize: 10px, fontWeight: 700, lineHeight: 1.0, letterSpacing: 1px }
rounded:
  button: 4px
  chip: 4px
  checkbox: 5px
  box: 10px
  bar: 3px
spacing:
  margin: 22px
  box-padding: 16px
  box-gap: 12px
  section-gap: 20px
  button-height: 44px
  field-height: 62px
  dash-on: 7px
  dash-off: 5px
  rule-weight: 1.2px
---

# Design System: Gilt Almanac (iOS)

All dimensions are iOS points (front matter writes `px`; 1px = 1pt). Reference device: iPhone 17 Pro, 402pt wide.

## 1. Visual Theme & Atmosphere

Gilt Almanac looks like a photocopied zine that someone decorated by hand. The page is a warm off-white paper (`#F7F7F4`) with nothing printed on it but near-black ink (`#1C1C1C`). Structure comes from one device only: **a white box outlined with a black dashed rule** (1.2pt, 7 on / 5 off, 10pt corners), like a cut-here line.

Two voices share the page. **Monospaced type** (SF Mono, usually caps with wide tracking) is the typewriter: eyebrows, buttons, times, figures, placeholders, checklists, tabs. **A soft geometric sans** (Avenir Next) is the human: headlines and every full sentence.

Against that strict black-and-white sit the **collage stickers**, the only place colour, texture and drop shadow are allowed: a gilded crescent moon with a sleeping eye, a lilac glitter star overlapping it, a paper rainbow resting on pastel clouds, a gold star wand, and a large **engraved sky wheel** — hatched, ringed, speckled with ink blots — pushed off the top-right corner so only a quarter shows.

**Key Characteristics:**
- Paper canvas `#F7F7F4`, ink `#1C1C1C`; UI itself is strictly two-tone
- Dashed-rule boxes: white fill, 1.2pt black dash `[7, 5]`, 10pt continuous radius, no shadow
- Mono caps for labels and actions; Avenir Next for sentences; never mixed inside one line
- Small squared block buttons (4pt radius, 44pt tall): outlined white above solid ink
- Hand-cut wordmark: weight 900, condensed, per-letter rotation −3°…+3°
- Engraved halftone wheel cropped by the top-right corner, running under the status bar

## 2. Color Palette & Roles

### Ink & paper
- **Canvas** `#F7F7F4` — every screen background, tab bar background.
- **Surface** `#FFFFFF` — inside dashed boxes, outlined buttons, unchecked boxes.
- **Ink** `#1C1C1C` — headlines, dashed rules, solid buttons, bars, selected tab, icons.
- **Text** `#2A2A2A` — sans body copy and mono notes.
- **Secondary** `#6B6B69` — eyebrow kind labels, units, unselected weekday letters.

### Signal marks
- **Link magenta** `#C4169C` — underlined text links only (mono caps or sans). Never a fill.
- **OK green** `#1E9E6A` / **No red** `#E0454B` — 12pt check and cross glyphs in front of mono checklist lines. Never on buttons or backgrounds.

### Sticker pigments (illustration only)
- **Gold** `#FAD977 → #D9A02B → #9A6210` diagonal gradient with white/dark speckles; also the single "today" bar and the lit limb of moon-phase discs.
- **Lilac** `#D6C7FA → #B9A4F0 → #8B72D9` with white, pink and sky-blue speckles.

Contrast: Ink on Canvas 16.1:1; Text on Surface 14.4:1; Secondary on Surface 5.4:1; magenta link on Canvas 5.6:1.

## 3. Typography & Hierarchy

| Role | Font | Size | Weight | Tracking | Use |
|---|---|---|---|---|---|
| Wordmark | SF Pro Condensed | 46 / 27pt | 900 | +0.5 | Cover lockup / centred top bar |
| Headline | Avenir Next | 27–29pt | 500 | 0 | Two-line screen statement |
| Card title | Avenir Next | 21pt | 600 | 0 | Reading title inside a box |
| Row title | Avenir Next | 16.5pt | 600 | 0 | Timeline entries |
| Body | Avenir Next | 15.5–16pt | 400 | 0 | Paragraphs, line spacing +4–5 |
| Figure | SF Mono | 28pt | 700 | 0 | Stat numerals |
| Button | SF Mono | 15pt | 600 | +1.2 | Caps block-button labels |
| Eyebrow | SF Mono | 12pt | 600 | +1.4 | Caps kicker above headlines and in boxes |
| Note | SF Mono | 11.5pt | 400 | 0 | Times, metadata, entry notes |
| Tab | SF Mono | 10pt | 400/700 | +1 | Tab labels, caps |

Principles: mono for anything you could type on a label-maker, sans for anything you would say aloud. Headlines are medium weight, never bold — the wordmark is the only heavy thing on the page. Caps are reserved for mono.

## 4. Component & Surface Craft

- **Dashed box**: white, 10pt radius, 1.2pt ink dash `[7, 5]`, 16–18pt padding. Used for reading cards, timeline rows, stat tiles, fact strips, prompt fields. Boxes never nest and never carry shadow.
- **Block button**: 44pt tall, 4pt radius, 1.2pt ink border. Outline = white fill + ink label; Solid = ink fill + white label; Disabled = `#8E8E8E` fill and border, white label.
- **Timeline row**: dashed box; left 46pt column with mono time over a line SF Symbol; kind eyebrow, sans title, mono note; trailing checkbox or chevron.
- **Tab bar**: paper background topped by a full-width dashed rule; four items, line symbol over mono caps; selected is ink + bold, others mute.
- **Stickers**: drawn in `Canvas`; gradient fill, clipped speckles (1–4pt dots, 35–90% opacity), 0.8pt darker edge, shadow `black 14–18% / r3–5 / y2–4`. Rotate −12°…+10°. They may overlap text margins and each other.

## 5. Layout, Spacing & Rhythm

- Cover: engraved wheel (330pt) cropped top-right, moon group at 30% height, lockup at 41.5%, rainbow at 66.5% right, buttons pinned to the bottom.
- Screen margin 22pt; box gap 12pt; headline-to-first-box 18–20pt; eyebrow-to-headline 8pt.
- Content screens: top bar, eyebrow + two-line sans headline with one sticker to its right, then a single column of dashed boxes.

## 6. Data, Media & Interactive States

- **Moon-phase strip**: seven 26pt discs in one dashed box; ink disc with a gold lit limb and 1.2pt ink outline; today's column is a solid ink block (4pt radius) with white mono text.
- **Bar chart**: 22pt-wide ink bars, 3pt radius, value in mono 10.5 above and two-letter day below; today's bar is gold with an ink outline. No axes or gridlines.
- **Segment meters**: ten 14pt-tall cells per row; filled cells solid ink, empty cells white with a fine dashed outline; count in mono bold at the end.
- **Checklist**: green ✓ or red ✕ (12pt semibold) + mono 13 line; states switch colour and glyph together, text stays ink.

## 7. Do's & Don'ts

**Do**
- Draw every container with the same dashed rule; keep its weight, dash and radius constant.
- Set labels, numbers and actions in mono caps; set sentences in the sans.
- Let stickers break the grid — overlap a margin, tilt a few degrees, crop off the screen edge.
- Keep buttons small, squared and paired: outline above (or left of) solid ink.
- Use magenta only underlined, and only for links.

**Don't**
- Don't add shadows, fills or tints to UI surfaces; shadow belongs to stickers alone.
- Don't use pill buttons, large-radius cards, or system grouped lists.
- Don't colour headlines, bars or icons — ink only, with gold reserved for "today".
- Don't put stickers inside boxes or use more than one group on a content screen.
