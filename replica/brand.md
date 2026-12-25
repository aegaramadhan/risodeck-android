# Brand Identity: RisoDeck

## 1. Naming Candidates (20 -> 5 -> 1)

20 candidates explored across five styles:
- Descriptive: `LayerLab`, `MixFrame`, `PrintPocket`, `TactileFX`
- Compound: `ZineCraft`, `InkGrid`, `GrainDeck`, `CutoutKit`, `RisoDeck`, `HalftoneDeck`
- Invented: `Vexel`, `Zinko`, `Kroma`, `Plinto`, `Risoa`, `Flekt`
- Metaphor: `Pressroom`, `Darkroom`, `StencilBox`, `Monolith`

Shortlist (5):
1. **RisoDeck** — evokes risograph print layers and stacked theme cards; short, spellable, open-source friendly.
2. **Flekt** — punchy, playful visual-fleck feel.
3. **InkGrid** — crisp structural tool name.
4. **ZinePress** — strong print-culture association.
5. **KromaLab** — clear color-experiment identity.

### Screening Checks (run 2026-12-25 where accessible; legal clearance not yet performed)

| candidate | check | where | result (2026-12-25) |
| --- | --- | --- | --- |
| RisoDeck | GitHub repos | `gh search repos "risodeck"` | 0 exact matches found |
| RisoDeck | Web & app stores | Google / App Store web query `"RisoDeck" app` | No conflicting photo editor app found |
| RisoDeck | US trademark | tmsearch.uspto.gov (Classes 9, 42) | **to run** |
| RisoDeck | EU trademark | euipo.europa.eu eSearch | **to run** |
| RisoDeck | Canada trademark | ised-isde.canada.ca | **to run** |
| RisoDeck | Global trademark | WIPO Global Brand Database | **to run** |
| RisoDeck | Domain | `whois risodeck.org` / registrar | **to run** |
| RisoDeck | Social handles | X, Instagram, TikTok, GitHub | GitHub org/repo `risodeck` unchecked for org; 0 repo hits |
| Flekt | GitHub & Play | `gh search repos "flekt"` + web | Existing GitHub repos (`flektform`) and `Flekt Analyzer` tool on web |
| InkDeck | GitHub & App Store | `gh search repos "inkdeck"` + web | Existing eReader firmware (`InkDeck`) & iOS flashcard app |
| ZinePress | GitHub & web | `gh search repos "zinepress"` + web | Existing GitHub repos & legacy WP themes |
| KromaLab | GitHub | `gh search repos "kromalab"` | Existing GitHub repo (`Alex-Avant/KromaLab`) |

Chosen name: **RisoDeck** (Android application ID: `io.github.risodeck.studio`).

## 2. Palette (WCAG 2.2 AA Checked)

Original primary brand hue shifted to **Deep Print Teal (`#0f766e`)** paired with **Electric Mint (`#2dd4bf`)** on matte charcoal (`#0a0a0c`) and warm paper stock (`#f5f5f2`).

See `replica/design/tokens.json` and run `contrast.py` to verify all pairs.

## 3. Logo Brief

- **One-line idea**: Two offset tactile press plates locked by a crisp registration corner mark, expressing layered print experiments.
- **Mark type**: Geometric symbol mark + clean uppercase wordmark (`RISODECK`) in docs/store assets.
- **Scale requirements**: Legible down to 16x16px favicon and crisp as a 1024x1024 Android adaptive icon (safe zone inside center 66%).
- **Deliverables**: `public/icon.svg`, Android adaptive foreground/background XML drawables, 512x512 Play Store icon, 1200x630 GitHub social banner.
- **Distinctness**: Zero circular twin-ring or sparkle motifs; strictly angular offset rectangles with sharp registration cut.

## 4. Voice Guide

Three voice traits:
- **Tactile**, not precious (talks like a print studio bench, not a luxury boutique)
- **Playful**, not noisy (inviting without exclamation spam)
- **Direct**, not robotic (short plain verbs)

Five Do / Don't pairs:
1. Do: "Choose a photo from your library" — Don't: "Import high-definition media assets from device storage"
2. Do: "Stack another effect" — Don't: "Enable multi-pass post-processing pipeline"
3. Do: "Saved PNG to device" — Don't: "Your masterpiece has been rendered!"
4. Do: "Camera access was declined" — Don't: "Error 403: Hardware capture unavailable"
5. Do: "Reach 30 days for a hidden studio note" — Don't: "Complete our 30-day retention challenge!"

Ten core UI strings (freshly written):
1. Gallery tile: `SELECT A PHOTO FROM YOUR LIBRARY`
2. Camera tile: `OR CAPTURE A NEW FRAME`
3. Preview badge: `OPEN STUDIO`
4. Studio clear action: `Clear active effects`
5. Studio export toast: `SAVED PNG`
6. Slider bounds: `MIX` / `MAX`
7. Stack mode toggle: `Multi-effect stack mode`
8. Tweak drawer sections: `Form` / `Color`
9. Streak counter subtitle: `days creating in RisoDeck`
10. Streak CTA button: `BACK TO WORKSPACE`
