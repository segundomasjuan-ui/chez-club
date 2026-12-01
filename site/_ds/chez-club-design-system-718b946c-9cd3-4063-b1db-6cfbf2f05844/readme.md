# Chez Club — Design System

> **Elegancia nocturna.** Chez es un bar en Recoleta (Buenos Aires): íntimo, sofisticado y magnético. Luces rojas, brillo, bandas en vivo y DJs curados; una casa nocturna para ver y ser visto.

This folder is the design system for **Chez Club**: tokens, fonts, brand assets, React components, a reference web UI kit and guidelines — enough for a design agent (or a developer) to produce on-brand screens, pages and pieces.

---

## Sources

Everything here derives from what the client uploaded (kept in `uploads/`):

| Source | What it gave us |
|---|---|
| `uploads/Chez Club Design System.md` | DESIGN.md translating the **Manual de marca Chez Club — BoBo Studio, marzo 2025 (41 pp.)**: essence, tone, 6 brand colors, approved/forbidden combinations, typography roles, logo rules, ornaments, photo direction, UI criteria. The PDF manual itself was **not** provided. |
| `uploads/Logo {1,2,3} *.png` | Master logotype PNGs — 1 = "Chez" + CLUB, 2 = "Chez", 3 = monograma C — in Cereza, Crudo lino, Champagne (Rosa francés versions not used). |
| `uploads/Corazón*.png` | The flourish-heart ornament in 5 inks. |
| `uploads/Trama {1–5} - *.png` | Five Art Déco patterns × 5 inks (8000×4500 artboards). |
| `uploads/AltesseStd-DEMO-Regular38pt.otf`, `OPTIMA*.TTF`, `Optima *.ttf` | Brand fonts (see **Font status** — several problems). |
| `uploads/Textura {1–3} de tamaño grande.png` | Three reddish textures (manual pp. 35–36), 1280×720 — in `assets/textures/`. |

No codebase, Figma file or existing digital product was provided. **Every UI rule below that is not in the manual is a proposal**, marked as such.

---

## Index

| Path | Contents |
|---|---|
| `styles.css` | Entry point — `@import`s only. Link this one file. |
| `tokens/colors.css` | Primitives (manual), derived mixes, semantic tokens for **Noche** (`:root`, dark, default) and **Perlado** (`[data-theme="light"]`). |
| `tokens/typography.css` | Families, size scale, leading, tracking, roles. |
| `tokens/spacing.css` | Space scale, layout widths, radius (0), borders, control heights. |
| `tokens/effects.css` | Shadows, protection gradients, easing, durations, z-index. |
| `tokens/fonts.css` | `@font-face` (with the unicode-range workaround). |
| `tokens/base.css` | Element defaults (`body`, `a`, focus, selection) + type role classes `.cc-h1…`, `.cc-eyebrow`, `.cc-script`… |
| `tokens/brand-assets.css` | Asset classes: `.cc-logo-*`, `.cc-heart-*`, `.cc-trama-*`, `.cc-tile-*`, `.cc-texture-*` (paths resolve from the CSS, so they work anywhere). |
| `components/<group>/` | React components (`.jsx` + `.d.ts` + `.prompt.md`), group CSS, one `*.card.html`. |
| `guidelines/` | Foundation specimen cards (Colors, Type, Spacing, Brand, Iconography). |
| `ui_kits/web/` | Reference website + reservations click-through (see its README). |
| `assets/logos/` | Logo PNGs (web size). `assets/ornaments/` hearts. `assets/patterns/` tramas 2560px + `tiles/` seamless modules. `assets/textures/` textures (JPG). `assets/icons/` Lucide SVGs. `assets/print/` full-resolution masters. |
| `fonts/` | Font binaries. |
| `SKILL.md` | Agent-skill entry point. |

### Components

All exported on `window.ChezClubDesignSystem_718b94` (bundle `_ds_bundle.js`).

- **core/** — `Icon`, `Button`, `IconButton`, `Tag`, `Badge`
- **brand/** — `Logo`, `Ornament`, `Pattern`, `Texture`, `Frame`, `Divider`
- **forms/** — `TextField`, `Select`, `Checkbox`, `Radio`, `Switch`, `Stepper`
- **navigation/** — `NavBar`, `Tabs`
- **feedback/** — `Dialog`, `Toast`, `Tooltip`
- **content/** — `Card`, `EventCard`, `EventRow`, `EventDate`, `PhotoPlaceholder`

Since no source defined a component inventory, this is a standard set sized to what the manual anticipates for digital (botones, cards, navegación, etiquetas, formularios, eventos, reservas).

**Intentional additions** (beyond a generic set, each for a reason):
- `Logo` — renders the master PNG so nobody retypes the wordmark.
- `Ornament`, `Pattern`, `Texture`, `Frame`, `Divider` — package the manual's ornaments/tramas/texturas/filetes with their usage limits.
- `EventCard`, `EventRow`, `EventDate` — encode the manual's event reading order (nombre → fecha/hora → tipo → entradas → dirección).
- `Stepper` — guest count in reservations.
- `PhotoPlaceholder` — no photography was supplied; keeps layouts honest until it is.
- `Icon` — wrapper for the copied Lucide glyphs.

### UI kits

- `ui_kits/web/` — **Sitio web y reservas (propuesta de referencia)**: Inicio, Agenda, Evento, Reservas + confirmación. No previous product existed; this composition applies section 8 of DESIGN.md and is not a recreation.

---

## Content fundamentals

**Language.** Spanish, rioplatense. Address the guest with **voseo** (confirmed by the brand) — *Reservá, Sumate, Te esperamos* — warm but never chummy. Never *usted* (too corporate), never *tú* (not local).

**Tone.** Elegante, nocturna, magnética, exclusiva pero cálida. Suggest the night instead of describing it. Confidence comes from restraint: short sentences, few adjectives, no superlatives. Exclusivity is shown by the art direction and the details, not claimed ("la mejor fiesta", "experiencia única" are out).

**Voice patterns**
- *Invitations, not orders:* "Te esperamos el sábado." / "Una mesa te espera."
- *Facts stated plainly:* "Trío en vivo desde las 23:30 h." / "Ingreso hasta las 01:00 h."
- *Scarcity, quietly:* "Quedan pocas mesas." — not "¡¡ÚLTIMOS LUGARES!!".
- *House, not venue:* "la casa", "la barra", "el salón", "la pista".
- *Keyword vocabulary* (manual): provocativo, cartas, elegante, brillo, exclusivo — evoke, don't list.

**Mechanics**
- Buttons & CTAs: infinitive, 1–3 words — *Reservar, Ver agenda, Comprar entradas, Anotarme* (voseo imperative is fine in sentences: *Reservá tu mesa*).
- Case: **sentence case** in source text. Eyebrows, buttons, nav, tags and badges are set in tracked UPPERCASE **by CSS** (`text-transform`), never typed in caps.
- Dates: *Sábado 14 de noviembre* (long) · *Sáb 14 nov* (short) · stamps *SÁB / 14 / NOV*. Weekday first; no years unless needed.
- Time: 24 h with "h" — *23:30 h*, *00:00 h*. Late-night events belong to the night they start (a 01:00 h set on Saturday night is listed as Saturday's).
- Money: *$ 25.000* (space after $, dot thousands). "Desde $ 25.000" for ranges.
- Separators: middle dot ` · ` between data (*Sáb 14 nov · 23:30 h*); em dash — for asides. No arrow characters (Optima lacks →; use the arrow icon).
- Errors & help: short, direct, helpful — *Revisá el formato del email.* *Probá con 00:00 h o sumate a la lista.*
- **No emoji.** No exclamation marks in headlines; at most one in a sentence, rarely.
- Altesse (script) copy: 1–4 words — *Bienvenidos, Noche de jazz, Lista de invitados*.

**Avoid:** boliche slang, ALL-CAPS shouting, promo language (*2x1, imperdible, ¡vení!*), Roaring-Twenties pastiche (*fiesta de los años locos, gánsters, charleston*), English filler unless it is a proper name (DJ, live set are fine).

---

## Visual foundations

**Concept.** Roaring Twenties / Art Déco read through a Recoleta night: prosperity, delicate ornament, geometry, theatre — *never* a literal 1920s theme, casino or cabaret.

**Color.** Five colors in full use: Blanco perlado `#F1DED0`, Crudo lino `#E8CFB8`, Dorado champagne `#D29A6B`, Bordo terciopelo `#530001`, Rojo cereza `#7C001E` — plus **Rosa francés `#E05584`, restricted to details and small text** (brand decision, nov 2026).
- Two bases only: **Bordo terciopelo** (dark, default — the brand is nocturnal) and **Blanco perlado** (light, for editorial/forms/print-like pieces). Crudo lino is the secondary neutral surface on light.
- Champagne and cereza are **accents, states and details** — never the background of a piece. Never cereza on terciopelo (1.4:1) or vice-versa. On Noche the single accent is champagne; on Perlado it is cereza.
- **Rosa francés is a whisper, not an accent.** Allowed: status dots (the "Esta noche" glow), short hairlines under an eyebrow, separators, and small text — scarcity lines, notes, labels — via `--text-detail` / `.cc-detail` and `--accent-detail`. One or two touches per view. Never titles, display or Altesse, logos, tramas, the heart, frames, backgrounds, buttons or large areas; the main accent stays champagne (Noche) / cereza (Perlado). Pure rose on terciopelo is 4.2:1 (text ≥ 24px only), so small text uses `--color-rose-light` `#E36A8F` (4.9:1). On Perlado rose is decorative only (2.8:1) and `--text-detail` falls back to cereza.
- Text on Noche: perlado (11.8:1), crudo lino (10.3:1), champagne (6.3:1), perlado atenuado (6.1:1), rosa claro (4.9:1, small detail text only). Text on Perlado: terciopelo (11.8:1), cereza (8.6:1). Champagne on perlado is decorative only.
- Derived tones (`--color-velvet-deep`, `--color-pearl-mute`, …) are mixes of primitives — no foreign hues. **There is no green/yellow/blue**: success, warning and error are conveyed by icon + words. Error = perlado border + alert icon + message (Noche) / cereza (Perlado).

**Type.** Altesse Std Regular (script) for short display moments only; Optima for everything else. Headings Optima Medium in sentence case; body Optima Regular 16/1.65; leads in Optima Italic; eyebrows/labels Optima Medium uppercase with wide tracking (0.18–0.28em) — the Déco signage note. The manual allows Altesse + Optima Italic together. Hierarchy stays short: display, H1–H4, lead, body, small, caption, eyebrow, label.

**Space & layout.** 4px base; generous margins (`--page-margin` 24→96px) and lots of negative space. Content max 1200px, reading 760px. Compositions are editorial: centered and symmetrical for ceremonial moments (hero, invitation, confirmation), controlled asymmetry for content. Operational info (fecha, horario, lugar, entradas, reservas) is always one glance away. Header is fixed/sticky; transparent over a hero, solid terciopelo with a champagne hairline once scrolled.

**Backgrounds.** Flat terciopelo or perlado, optionally with **one** trama layer at low opacity (.12–.2) as ambience, usually masked to keep the center clear — or one of the three **textures** (`Texture`): 1 velvet with fibers, 2 terracotta grain (calmest, takes text), 3 red-duotone room photo (always with a velvet scrim behind text). Never a texture and a trama on the same surface. Patterns never sit behind small text. Full-bleed photography for heroes and events (when available) with a velvet protection gradient (`--protection-bottom`) for any overlaid text. No aggressive gradients; the only gradients are protection scrims and a faint warm glow inside photo placeholders.

**Ornament.** Fine double rules (filetes dobles, 1px + 5px gap + 1px) form frames; the heart flourish crowns a frame or splits a divider; tramas fill. One ornament gesture per view — symmetry, delicacy, orderly repetition. Corner ornaments from the manual are pending.

**Borders & corners.** Square corners everywhere (`--radius-none`); circles only for radio buttons and status dots. 1px hairlines: `--border-subtle` (decorative dividers), `--border-default` (controls, 3.7:1), `--border-strong` (hover, frames, selected). 2px is never decorative.

**Cards.** Outline (1px champagne hairline, transparent) by default; `sunken` = deeper velvet panel with no border; `framed` = double rule for invitation-like content. No rounded corners, no drop shadows on cards, no colored left borders. Hover = border to champagne + slow photo zoom (1.035).

**Elevation & transparency.** Depth comes from color (terciopelo → terciopelo hondo), not shadows. Shadows exist only for overlays (dialog, toast) and are deep, warm and soft. Blur is used once: the dialog scrim (terciopelo noche 78% + 6px blur). Transparency appears in hover washes (perlado/champagne at 4–14%) and pattern layers.

**Motion.** Soft, brief, sparse fades — never competing with photography or the script. `--ease-velvet` (out) for most, `--ease-curtain` (in-out) for loops. 160ms hover, 240ms state, 480ms panels/dialogs (fade + 12px rise), 900ms hero reveals. No bounce, no spring, no parallax gimmicks. The only loop: the gentle rosa francés glow of the "Esta noche" dot. `prefers-reduced-motion` disables all.

**States.** Hover: primary fill perlado → crudo lino (Noche) / terciopelo → cereza (Perlado); outlines gain a 14% champagne wash; links swap champagne → perlado; rows get a 4–8% wash; arrows nudge 5px. Press: one step deeper (champagne / terciopelo hondo). Focus: 1px perlado (Noche) / cereza (Perlado) outline, 3px offset — always visible. Disabled: 38% opacity. Selected chip: solid primary colors; selected option card: double rule.

**Imagery.** Nocturnal, intense, cinematic: deep reds and blacks, gloss and reflections, strong contrast, warm or red light sources, real people and moments (bands, DJs, bar, glasses, materials, expressive portraits). Avoid daylight, flat flash, over-saturation without intent, generic stock, generic-club aesthetics. No photography was supplied — use `PhotoPlaceholder` with a description of the intended shot.

---

## Iconography

- **The manual defines no icon set** — only the criterion *lineal, simple y discreta; no mezclar estilos*.
- **Substitution (flagged):** [Lucide](https://lucide.dev) v0.460 (ISC). 45 icons were **copied** into `assets/icons/*.svg` and embedded in the `Icon` component; rendered at **1.25px stroke** (thinner than Lucide's default 2) to match Optima's delicacy. Sizes 16–24px. Never filled, never duotone, never mixed with other sets.
- Icons are functional only: practical info (`clock`, `map-pin`, `calendar`, `users`, `ticket`), controls (`x`, `menu`, `chevron-*`, `arrow-right`, `plus/minus`), contact (`phone`, `mail`, `instagram`, `message-circle`).
- **Brand symbols are not icons.** The flourish heart (`Ornament`) and the C monogram (`Logo variant="c"`) are decoration/identity — never buttons, likes or bullets.
- **No emoji. No unicode pictographs** (★ ♥ → etc.); the only typographic marks used as separators are ` · ` and —.
- If the client provides icons from the manual (pp. 37–38 "símbolos"), replace Lucide per glyph and keep the stroke at ~1.25.

---

## Font status ⚠️

| File | Status |
|---|---|
| `AltesseStd-DEMO-Regular38pt.otf` | Works (full Spanish coverage) but is a **Typofonderie try-out** — evaluation/internal use only. Buy the web license before production. |
| `Optima-Medium.ttf` (Adobe) | Complete and correct. |
| `Optima-Regular.ttf`, `Optima-Bold.ttf` (AG Baltia 1991) | **Broken for Spanish**: Latin-1 accents map to Cyrillic (Á→Б, Ú→Ъ, ñ→с; ¿ ¡ blank). Regular is used only for ASCII via `unicode-range`; accented letters fall back to Medium (barely visible at text sizes). Bold is not declared; `700` is synthesized. |
| `Optima_Italic.ttf` | Rejected by browsers as malformed; replaced by `Optima-Italic-repaired.otf` (re-exported, glyphs intact, lacks `·`). |

**Ask:** licensed Optima (e.g. *Optima nova* or *Optima LT Pro*) Regular, Italic, Medium, Bold, Bold Italic in WOFF2, plus the Altesse Std web license.

---

## Caveats & open questions (from DESIGN.md §13)

- Primary digital logo variant and official minimum sizes (proposal here: Chez Club ≥ 32px tall; below, the C monogram).
- Frames, corners and symbols from manual pp. 29–34 and 37–38 were not supplied as files. Textures arrived at 1280×720 — fine for screens, too small for print.
- No photography supplied.
- Which first product: institutional web, agenda, tickets/reservations, internal tool? The UI kit assumes web + agenda + reservations.
