# Comic panel prompt kit — Google AI Studio

Paste-ready blocks for generating stop comics. Iterate in the **AI Studio chat
UI** until the look is locked; only then script it. Scripting first burns free
quota on prompts you have not yet proven.

---

## 0. Order of operations — this is the quality lever

Most AI comics fail because every panel is generated independently and the
character changes face. Do it in this order instead:

1. **Generate a character sheet first.** One image: the character in 3 poses,
   plain background. Nothing else. Regenerate until it is right.
2. **Generate one hero panel** — the most important moment. Attach the character
   sheet as a reference. Iterate until you would ship it.
3. **Generate every remaining panel** with *both* the character sheet **and**
   the hero panel attached as references, plus the real site photo.

Steps 1 and 2 are where the time goes. Step 3 is then mostly mechanical.

The models accept **up to 14 reference images** and support multi-turn editing
(`previous_interaction_id`), so prefer *continuing the same interaction* —
"same character, same style, now show…" — over starting fresh each panel.

## Settings

| | |
| --- | --- |
| Model | `gemini-3.1-flash-image` (free tier; Pro image models are paid-only since April 2026) |
| Aspect ratio | `4:3` for every panel — consistency matters more than composition |
| Resolution | 1024px is plenty; panels display at phone width |

---

## Block A — STYLE BIBLE (paste verbatim into every prompt)

> **Art style:** Vietnamese graphic-novel illustration inspired by Đông Hồ
> folk woodblock printing. Bold confident black ink outlines of even weight,
> flat colour fills with minimal gradients, subtle visible paper grain.
> Slightly stylised, warm and human — not photorealistic, not glossy 3D,
> not Western superhero comics, not Japanese manga.
>
> **Palette — use only these:** deep vermilion red #a6382e, ochre gold #b8862b,
> jade green #2f6f5e, warm ivory paper #fdfaf4, warm near-black ink #241f1b.
>
> **Composition:** single panel, no gutters, no borders, no panel frame.
>
> **CRITICAL — absolutely no text of any kind in the image.** No speech
> bubbles, no captions, no signage, no lettering, no watermarks, no calligraphy.
> The image must be entirely wordless.

## Block B — ANTI-DRIFT (paste verbatim; this is not optional)

Image models render "Asian palace" as *Chinese* by default. A Vietnamese
viewer spots it instantly and it destroys the credibility of a Huế heritage
guide. Always include:

> **Setting is Vietnam, specifically Huế, Nguyễn dynasty (1802–1945).**
> Vietnamese Nguyễn-dynasty architecture: yellow and ochre glazed ceramic roof
> tiles, gently upturned roof ridges decorated with dragon and phoenix motifs,
> deep red lacquered timber columns, ivory-plastered walls.
> Costume is Vietnamese: **áo dài** court robes and **khăn đóng** (Vietnamese
> wrapped turban), not Chinese hanfu, not Chinese官帽, not Japanese kimono.
> **Do NOT render Chinese, Japanese or Korean architecture, costume,
> ornament or written characters.**

## Block C — CHARACTER SHEETS

Generate each once as its own image, then attach it as a reference forever.

**Emperor Bảo Đại (1945, aged 32):**
> Vietnamese man, 32 years old, slim build, clean-shaven, short neatly parted
> black hair, calm and somewhat resigned expression. Wearing a formal
> Nguyễn-dynasty imperial áo dài in imperial yellow with dragon embroidery, and
> a black khăn đóng turban. Character reference sheet: three views — front,
> three-quarter, profile — plain ivory background, no text.

**Emperor Minh Mạng (1833, aged ~42):**
> Vietnamese man, early 40s, dignified, thin moustache and short beard,
> wearing an imperial yellow áo dài with dragon roundels and a formal
> Nguyễn-dynasty imperial headdress. Character reference sheet: three views —
> front, three-quarter, profile — plain ivory background, no text.

## Block D — Ngọ Môn, four panels

Attach the real photo `assets/images/stops/ngo-mon.jpg` to **every** panel as an
architecture reference. Each prompt = Block A + Block B + the panel line below.

**Panel 1 — 1833, the gate is built**
> Wide establishing shot. The Ngọ Môn gate under construction in 1833,
> stonemasons setting massive stone blocks of the base while carpenters raise
> the timber frame of the pavilion above. Scaffolding of bamboo. Emperor Minh
> Mạng observes from the side with two mandarin officials. Bright morning light.

**Panel 2 — the five passages**
> Frontal symmetrical view of the completed gate showing its five passages.
> Through the central passage walks the emperor alone in imperial yellow.
> Through the two flanking passages walk civil mandarins in blue robes and
> military mandarins in red. Through the two outer passages march soldiers with
> an elephant. Show the strict hierarchy through the composition.

**Panel 3 — 4pm, 30 August 1945 (hero panel — do this one first)**
> Late afternoon, warm low golden light. On the upper Lầu Ngũ Phụng belvedere,
> Emperor Bảo Đại stands and formally hands over a golden imperial seal and a
> sword to two representatives in plain 1940s civilian clothing. Below and
> beyond, a large crowd of ordinary Vietnamese people fills the courtyard,
> watching in silence. The mood is solemn, historic and quiet — the end of an
> era, not a celebration.

**Panel 4 — damage and restoration**
> Split composition. Left half: the gate scarred and damaged, roof tiles broken,
> muted desaturated colours, evoking the fighting of 1947 and 1968. Right half:
> the same gate fully restored in vivid colour, artisans on bamboo scaffolding
> replacing glazed roof tiles, bright and hopeful. A clear visual before/after.

---

## Reference images to attach

| Reference | Why |
| --- | --- |
| `assets/images/stops/<stop>.jpg` | Real architecture — the strongest anti-drift tool you have |
| Character sheet | Same face across panels |
| Approved hero panel | Locks style, palette and line weight |

## Review checklist — reject a panel if

- [ ] Any text, lettering or signage appears
- [ ] The architecture reads Chinese or Japanese rather than Vietnamese
- [ ] Costume is hanfu/kimono rather than áo dài + khăn đóng
- [ ] The character's face differs from the character sheet
- [ ] Colours stray outside the five-colour palette
- [ ] It depicts an event **not stated in that stop's `story` text**
- [ ] It looks photoreal enough to be mistaken for a historical photograph

That last one matters most. A stylised drawing reads as *illustration*; a
photoreal render of Bảo Đại reads as *evidence*, and inventing evidence is the
one thing this app must never do.

## Licence note

Panels derived from a CC BY-SA site photo are derivative works and inherit
CC BY-SA. Record them in `assets/images/stops/ATTRIBUTION.md`.
