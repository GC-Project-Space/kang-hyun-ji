# Deep Sea Diary (심해 일기) Design System

> A diary service reimagined as deep-sea exploration. Users pilot a submarine through depths from 0m to 10,000m+, dropping diary entries as eggs that hatch into depth-appropriate sea creatures. The collection grows; memories surface unexpectedly.

## Sources

This system was built from a Korean-language requirements specification (요구사항 명세서) provided by the user. **No existing codebase, Figma file, or visual assets were attached** — every visual decision in this system was derived from the brief and is open for the user's direction.

The product references "The Deep Sea" interactive site (neal.fun/deep-sea) as a UX touchstone for smooth depth-scroll and immersion.

## The product in one paragraph

Deep Sea Diary turns journaling into a quiet game. The main view is the ocean itself — you scroll (or pilot a submarine slider) downward through tinted water, watching the surface fade from cyan to ink-black. At any depth you can write a diary; saving spawns a glowing **egg** at that y-coordinate. After a wait (24h or next entry) the egg hatches into a creature whose species depends on depth — flounders and dolphins near the surface, anglerfish and blobfish in the trench. Tap a fish to re-read the entry that became it. The **Collection (도감)** rewards depth diversity. A **Random Recall** button drags an old entry up like treasure. Rare NPCs (a veteran diver, a legendary whale) appear at milestones with writing prompts.

## Index

- `README.md` — this file. Brand, content, visual foundations, iconography.
- `SKILL.md` — agent-skill manifest, makes this folder portable to Claude Code.
- `colors_and_type.css` — CSS variables for the full token system (colors by depth zone, type scale, semantic vars).
- `fonts/` — webfonts. `NotoSerifKR-VariableFont_wght.ttf` is brand-supplied.
- `assets/` — `logo.svg`, `icon-submarine.svg`, `icon-egg.svg`, `icon-treasure.svg`, `creatures/{fish-generic, anglerfish, jellyfish, silhouette-unknown}.svg`.
- `preview/` — 15 design-system preview cards (colors, type, spacing, components, brand) registered for the Design System tab.
- `ui_kits/app/` — Deep Sea Diary mobile app: Ocean view, Composer, Collection, Random Recall, Diary Detail, NPC Encounter.
- `screenshots/` — captured UI states for reference.

---

## Content fundamentals

**Language.** Korean-first (한국어). English translations always sit secondary, smaller, in muted tone — never the lead. Where English appears alone (e.g. system labels), it leans **lowercase, soft, observational**: "you've drifted to 1,240m" not "You Have Reached A Depth Of 1,240m".

**Voice.** Quiet, curious, slightly poetic. The app speaks like a calm research log or a children's nature book — never gamey, never hype. No exclamation marks except for genuine surprise (a rare hatch, an NPC encounter). No marketing copy ("Unlock! Achieve! Earn!"). Instead: "something stirred at 3,200m", "today's entry has settled into the sand".

**Pronoun.** Korean uses no subject pronoun where possible; English uses **second person, lowercase** ("you wrote this 47 days ago") or omits the subject ("drifting…"). Never "we" — there is no team voice. The app is a place, not a brand.

**Casing.** Korean as written. English: sentence case for body, **all-lowercase for system/UI chrome** (depth readouts, timers, the sub's HUD). Title case is reserved for proper creature names ("Pacific Blackdragon", "초롱아귀").

**Tone examples.**
- Composer placeholder: `오늘은 어떤 깊이에 있나요?` / `what depth are you at today?`
- Egg state: `부화까지 13시간 · 이 알이 무엇이 될지는 아직 아무도 모른다` / `13h until hatching · no one knows yet what this egg becomes`
- Collection empty slot: `미발견 · 더 깊이 내려가 보세요` / `undiscovered · try going deeper`
- Random recall: `해류가 무언가를 떠밀어 올렸습니다` / `the current pushed something up`
- NPC greeting (veteran diver): `7일 연속이군. 이 깊이에서 본 것 중에…` / `seven days straight. of all i've seen at this depth…`

**No emoji** in product copy. The visual language uses real illustrated creatures and silhouettes; emoji would flatten the mystery. Unicode symbols (· ↓ ◌ ✦) are used sparingly as typographic dividers only.

**Numbers.** Always with units, always lowercase. `1,240m`, `13h`, `47 days ago`. Korean uses `미터`/`시간`/`일` interchangeably with the unit suffix; pick one per surface and stay consistent.

---

## Visual foundations

### The depth zones (the core organizing principle)

Everything is keyed to depth. The screen's mood, palette, type contrast, and creature roster all shift continuously, but five named zones anchor the system:

| Zone | Range | Palette anchor | Mood |
|---|---|---|---|
| **Sunlight (표층)** | 0 – 200m | sky/cyan, warm white sun shafts | bright, friendly, gentle |
| **Twilight (중층)** | 200 – 1,000m | teal → deep blue, fading shafts | cool, contemplative |
| **Midnight (점심해층)** | 1,000 – 4,000m | indigo → near-black, no sun | still, vast |
| **Abyss (심해층)** | 4,000 – 6,000m | black w/ violet tinge, particles | weightless, alien |
| **Trench (초심해층)** | 6,000m+ | full black, only bioluminescence | rare, sacred, electric |

The five zones are tokens (`--zone-sunlight-*`, `--zone-trench-*`); UI components inherit from a `--depth-bg` / `--depth-fg` pair that interpolates between them based on the current depth.

### Color

- **Three palettes layered:** depth-zone backgrounds (atmospheric), bioluminescent accents (UI signal: cyan, jellyfish-pink, anglerfish-amber, abyss-violet), and creature/UI neutrals (off-white through cool grays).
- **Bioluminescence is the only saturated color in the UI.** Buttons, active states, the egg's glow, the depth meter's tick — all draw from a small set of glow colors so the eye reads them as light, not decoration.
- **No pure white.** Foreground text is a warm cream `#F2EAD3` near the surface, fading to a cool ghost-white `#D6E4F0` in the deep — never `#FFFFFF`.
- **No black-on-color buttons.** Press states **glow**, not darken; the world is already dark.

### Type

- **Display + Korean body:** Pretendard (Korean-first geometric sans, full hangul + latin) handles Korean and body. **Playwrite NZ** is the brand display script for English headlines and brand moments — it has handwritten character that pairs with the diary metaphor. Korean still uses Pretendard since Playwrite is Latin-only.
- **Diary body:** a softer companion serif for diary text only — **Noto Serif KR** (variable, brand-supplied, in `fonts/`) — to make the entry itself feel handwritten, set apart from chrome.
- **Numerals:** Pretendard's tabular figures for the depth HUD so digits don't dance as you descend.
- **Scale:** generous line-height (1.5–1.7 for diary, 1.3 for chrome). Korean reads heavier than latin so weights skew lighter — body is 400, never 500+.

### Backgrounds

- **Always atmospheric, never flat.** Every screen has at least one of: a vertical depth gradient, drifting particles (marine snow), faint caustic light shafts (sunlight zone only), or a soft animated radial vignette.
- **No gradients used as decorative buttons or cards.** Gradients are reserved for the world (depth, vignettes). UI surfaces are flat translucent panes over the world.
- **Marine snow:** small (1–2px) blurred white dots drifting downward at 0.05–0.15 opacity. Always present below 200m. Performance budget: ~40 particles max.

### Layout & surfaces

- **Submarine HUD metaphor.** Persistent UI (depth meter, write button, menu) sits in a translucent **glass + thin cyan stroke** treatment evoking a sub's interior. Glass = `backdrop-filter: blur(20px)` + `background: rgba(8, 24, 40, 0.55)` + `1px solid rgba(120, 220, 255, 0.18)`.
- **Composer modal** is a fuller version of the same: translucent sub-interior with rounded rectangular "porthole" framing the text input.
- **Cards (in Collection, Random Recall):** dark glass on the world background, **no shadow**, **2px inner border** (top edge brighter, bottom edge dimmer — simulating internal lighting), corner radius 16px.
- **Buttons:** capsule (full pill), translucent fill, 1px stroke in the active bioluminescent accent, label in the same accent. On press: the stroke and fill brighten ~30% with a 200ms ease-out — *they glow*.

### Motion

- **Slow, weighted, weightless.** Default ease is `cubic-bezier(0.22, 0.61, 0.36, 1)` (ease-out-quad-ish), default duration `400ms`. Nothing snaps; everything drifts.
- **Depth scroll is rubber-banded** with momentum; releasing the scroll continues a beat then settles, like a sub coasting.
- **Eggs and fish bob.** A perpetual sine-wave y-translation (amplitude 4–8px, period 3–5s) on every world object so the scene feels alive even when still.
- **No bounces, no springs with overshoot.** Underwater objects don't bounce.
- **Hatching, recall, NPC arrival** get bespoke micro-animations (egg crack, treasure-chest rise, distant silhouette resolves). These are the only moments motion is "showy".

### States

- **Hover (desktop only):** label brightens by ~15%; cursor becomes a soft glowing dot.
- **Press:** capsule's glow stroke brightens to full saturation; brief 1.02× scale on the world object being pressed (egg, fish), 0.98× on chrome buttons. No color darkening.
- **Disabled:** 30% opacity, no glow, no stroke.
- **Focus (keyboard):** a 2px cyan outer glow (`box-shadow: 0 0 0 2px var(--biolum-cyan-30)`).

### Borders, radii, shadows

- **Radii:** `4` (small chips), `12` (input fields), `16` (cards, modals), `999` (capsule buttons). Nothing unrounded; the world is round.
- **Borders:** always 1px, always translucent (rgba). The single "real" border in the system is the cyan glass-edge at `rgba(120, 220, 255, 0.18)`.
- **Shadows:** **outer drop shadows are forbidden** in the UI — they'd imply a light source above, but underwater has no clear above. Instead, **glow shadows**: `box-shadow: 0 0 24px var(--biolum-cyan-20)`, used sparingly to mark live/active elements.

### Transparency & blur

- **Blur is the world rendered through glass.** Used on every persistent surface (HUD bar, composer, card backgrounds). Blur radius scales with importance: 12px chips, 20px panels, 40px full-screen modals.
- **Transparency** layers atmospheric depth onto chrome — UI panes are 50–65% opaque so the depth-tinted water shows through. This is what keeps the chrome from feeling pasted on.

### Imagery

- **Creatures are illustrated, not photographed.** Soft-edged digital-painting style; mostly silhouette with selective bioluminescent highlights. Cool-leaning palette; no warm-skinned creatures (no fish in coral-red).
- **Undiscovered creatures** in the Collection: pure black silhouette on the card background, no detail. Discovery resolves them in a 600ms fade-in with a brief glow burst.
- **No stock photos.** Anywhere.

---

## Iconography

(See full ICONOGRAPHY section below; in short: **Phosphor Icons (regular weight, 1.5px stroke)** as the working set, substituted from CDN — please confirm or replace with a custom set. Bespoke creature SVGs and the egg/submarine icons are part of the brand asset library, not the icon set. No emoji. Limited Unicode symbols (·, ↓, ◌, ✦) for typographic accents only.)

### Iconography

**Brand asset icons (custom, illustrated):**
- The submarine (the player avatar — appears in HUD and as the depth-slider thumb)
- The egg (every diary entry's first form)
- Each creature (lives in `assets/creatures/` — currently placeholders)
- The treasure chest (random recall reveal)

These are part of the brand and must be hand-illustrated, never substituted with generic icons.

**System icons (functional):**
- **Phosphor Icons** (regular weight, ~1.5px stroke), CDN-linked — chosen for soft rounded terminals that match the underwater aesthetic. Better than Lucide here (Lucide's strokes feel too clinical for this brand).
- ⚠ **Substitution flag:** no icon set was specified by the user; Phosphor was selected to match the soft, organic visual language. Please confirm or swap.
- Used for: write (pencil), book/collection, dice/random, menu, close, gear, share.
- Color: always inherits `currentColor`, which is a bioluminescent accent (cyan by default).

**No emoji.** The product is too quiet for emoji.

**Unicode dividers** (`·` `↓` `◌` `✦`) are allowed as typographic punctuation in copy — never as icons.

---

## Open questions for the user

1. **Fonts.** Diary serif is now **Noto Serif KR** (brand-supplied). Pretendard remains a CDN substitution for the display/body family — please confirm or replace.
2. **Logo.** I've drafted a wordmark + submarine glyph. Do you have a logo direction (or none yet)?
3. **Creature illustrations.** The system uses placeholder silhouettes. The real product will need ~30+ illustrated creatures across depth zones — is that work scoped elsewhere, or part of design?
4. **Icon set.** Phosphor was a brand-fit substitution. Confirm or swap.
5. **Depth scale.** Is 10,000m a hard floor, or representative? UI affordances differ if there's a defined trench bottom vs. infinite scroll.
6. **Sounds.** The brief mentions sonar pings and water sounds. Out of scope for this design system, but we should plan slot-in points.
