# Villa Carae · Propuesta D

## Direction contract

- **Mode:** Experience with a direct route to a demo stay request. The visitor should move through the villa as a sequence of visual thresholds.
- **Palette:** Sal `#f1eee4` for daylight reading; deep Atlantic `#102f3a` for the portal field; sea stone `#386878` for interior chapters; ink `#172e33` for copy; aged brass `#d3b367` only for action emphasis.
- **Type:** Bodoni Moda for the architecture of headlines; Sora for practical copy and controls. Both are self-hosted with SIL Open Font License 1.1.
- **Layout:** the home title crosses one offset pool photograph. A dark field below contains four uneven visual portals, with the stay request rendered as a solid brass doorway. Chapter pages change their axes and image proportions instead of repeating one hero template.

```text
Desktop home                     Phone home
┌────── title ─────┬──────────┐  ┌──── title/photo ────┐
│                  │ pool     │  ├──── manifesto ──────┤
└──────────────────┴──────────┘  ├─ portal / photo ────┤
  manifesto         detail        ├──── portal / room ──┤
       portal / house   portal     ├─ coast ────────────┤
  portal / stay    portal / coast └─ stay ──────────────┘
```

- **Principles:** the photograph is a doorway; chapter links belong to the image composition; return and booking remain explicit; every movement must preserve a readable static state. Use verified site facts only and do not claim unconfirmed services.
- **Review against the brief:** an all-cream editorial layout and a full-screen film hero would be easy defaults here. D instead uses the brief's Atlantic blues as whole surfaces and a staggered, navigable constellation. The portal system supplies the main identity; serif/sans contrast and motion stay subordinate.

## Archive comparison

All 14 complete archived Carae prototypes were opened in Chromium and reviewed at 1440 × 900 and 390 × 844. Captures are temporary in `output/playwright/before/archive-*-1440.png` and `archive-*-390.png`.

1. **Casa Cuenca — selected source of original Carae potential.** Its changing text/photo axes and full-bleed landscape give the strongest identity without depending on a conventional centered hero. D keeps the underlying photo-led narration, then replaces its single-sequence approach with destination portals.
2. **Nolan Omura — close finalist.** The wide landscape, small inset image and calm continuation create strong spatial movement. Its floating sequence is more dependent on scroll and minute labels; D uses explicit destination links and a stable reading order.
3. **7132 — close finalist.** Architectural photography and large type make the building immediately present. The fullscreen image/heading language is already repeated across several archive proposals, so it leaves less room for a distinct D navigation system.

Other archive directions were checked as well. Finca Serena has clear image/text alternation; the archived Hôtel Particulier first view did not render its central media in this local capture; several entries share similar split-hero patterns. This is a local observation, not a claim about their current external sites.

## External reference

Casa Angelina was opened at `https://www.casangelina.com/` on 2026-12-27 and observed at 1440 × 900. The public home page loaded; its hero uses a wide landscape field, with later content organized as image-led sections at changing scales. The site also displayed cookie and assistant overlays. D takes only the general lesson that pace and scale can vary through a visit. It does not reuse Casa Angelina's text, photography, identity or page layout. Captures are temporary under `output/playwright/before/reference-casa-angelina-*.png`.

For nearby context, the official [Junta de Andalucía listing for Baelo Claudia](https://www.juntadeandalucia.es/organismos/culturapatrimoniohistoricoydeporte/areas/cultura/museos-arte/directorio-museos/detalle/2580.html) was checked on 2026-12-27. It identifies the archaeological ensemble at Ensenada de Bolonia, Tarifa. D links to the source rather than copying its photos or using unverified hours.

## Photography, type and content

The photographs are local files in `assets/`. Their exact file choices and descriptions are recorded in `docs/assets-inventory.md`; that inventory does not establish publication rights. This prototype omits photos with visible people or number plates. Keep it as an internal design artifact until the asset owner confirms permissions. No external image, video or music was downloaded. A concise nearby culture note links to the Junta de Andalucía's official Baelo Claudia visitor page; it avoids stale opening hours and asks visitors to check current information before planning.

Bodoni Moda and Sora are self-hosted WOFF2 subsets from Google Fonts, under SIL Open Font License 1.1: [Bodoni Moda](https://fonts.google.com/specimen/Bodoni+Moda) · [Sora](https://fonts.google.com/specimen/Sora) · [OFL](https://openfontlicense.org/).

## Interaction and demo booking

- Photo portals lead to the concept, villa, surroundings and stay request; all chapter pages return to the portal field.
- View transitions connect same-origin chapter links when supported. Reduced-motion mode removes animated movement and smooth scrolling.
- The reservation flow validates arrival/departure dates, adjusts the departure minimum, selects guests, shows a review and confirms a local demo. It sends nothing and checks no real availability.

## Two visual review rounds

**Round 1 — before → correction.** Initial 1440/390 captures showed an empty coast portal before a scroll and a mobile booking title touching the photograph; the coast headline also sat too close to its image on desktop. D made primary portal images eager, moved the desktop coast image lower, and gave the booking title its own clear mobile band. The concept hero photo changed from a frame with a person to the lateral architecture view. SVG arrows replaced text glyphs, and generic kicker labels were removed.

**Round 2 — refinement.** Reinspection of all five routes led to a larger minimum for captions and controls, stronger blue headline accents on salt backgrounds, lighter footer copy, and focus rings that use the foreground color of each surface. A final mobile pass also shortened the booking entrance and brought the form closer to its introduction. A researched Baelo Claudia note adds nearby cultural context with a direct official source. The complete route set was recaptured at 1440 × 900 and 390 × 844; final screenshots are in `output/playwright/after/d-*-1440.png` and `d-*-390.png` (ignored, temporary evidence).

### Visual review score (86/100)

- **Identity and originality — 18/20:** the staggered portals and changing chapter axes distinguish D from the archive and the standard horizontal/overlay/rail navigation patterns.
- **Composition and art direction — 17/20:** each route has a different image-to-copy balance; the home and coast use intentional negative space, while booking was tightened after the last mobile inspection.
- **Typography and hierarchy — 14/15:** local Bodoni Moda and Sora establish distinct display and reading voices; measured text sizes and blue accents remain legible on the salt surface.
- **Photography and graphic resources — 10/15:** local Carae photographs are selected and recropped for the story, and visible people/plates were avoided. Publication rights remain unconfirmed in the shared inventory, so this is not cleared for public release.
- **Motion and transitions — 13/15:** chapter transitions and image movement are restrained, with reduced-motion behavior observed. The demo remains deliberately local.
- **Responsive behavior — 9/10:** all five routes were inspected at both viewports, with no horizontal overflow or failed images; date, review and confirmation states also worked on mobile.
- **Cross-page consistency — 5/5:** palette, type and portal navigation hold together while each chapter changes its composition.

The after pass found no unresolved major visual defect. Review evidence: `output/playwright/after/report.json` and the 10 route screenshots named above. Automated Playwright observation reported zero console/page errors and zero failed requests.
