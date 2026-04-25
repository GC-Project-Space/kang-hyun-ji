---
name: deep-sea-diary-design
description: Use this skill to generate well-branded interfaces and assets for Deep Sea Diary (심해 일기), either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping the deep-sea-exploration diary app.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

Key starting points:
- `colors_and_type.css` — the entire token system. Always import this.
- `assets/` — logo, submarine, egg, treasure, creature placeholders.
- `ui_kits/app/` — reference recreations of every core screen (ocean view, composer, collection, random recall, NPC encounter).
- `preview/` — small specimen cards demonstrating each system primitive (colors, type, spacing, components).

Brand essentials:
- Korean-first (한국어), English secondary in lowercase.
- Five depth zones drive the entire palette: sunlight → twilight → midnight → abyss → trench.
- Bioluminescent accents (cyan / jelly / amber / violet / mint) are the only saturated colors — use them as glow signal, never decoration.
- No pure white or black. No drop shadows — only glow shadows. No emoji. No gradient buttons.
- Diary text uses Noto Serif KR; everything else uses Pretendard.
- Motion is slow, weighted, weightless. Default ease `cubic-bezier(0.22, 0.61, 0.36, 1)`, default duration 400ms.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions about depth zone / surface / tone, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
