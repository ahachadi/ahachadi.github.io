# Design QA — Living Blueprint

Reviewed 2026-07-17 by comparing the selected direction frame (`docs/concepts/living-blueprint.png`) and the final browser captures (`docs/qa/round-3/home-1440x1000.jpg` and `docs/qa/round-3/home-390x844.jpg`) together at matching top-of-page states.

## Reference-to-build assessment

- The production hero preserves the concept's defining hierarchy: Abdelaziz Hachadi is the immediate subject, the two-line name is the viewport architecture, and the procedural object occupies a deliberate layer through the letterforms.
- Matte ink, warm ivory, spectral cyan, and restrained amber carry through without becoming a generic neon or SaaS palette.
- The production object is intentionally less dense and less luminous than the still concept. It must remain readable behind semantic HTML, morph through six states, cap mobile GPU load, and reverse smoothly during scroll. Fine construction frames, a shader membrane, instanced fragments, and filaments retain the architectural-machine idea in motion.
- The value proposition, Selected Work action, contact action, GitHub, and LinkedIn remain immediately usable. Decorative technical readouts do not replace meaningful copy.
- Mobile is recomposed rather than proportionally shrunk: the name uses a tighter two-line lockup, the scene becomes a compact vertical assembly, actions become a full-width editorial sequence, and the first project is visible inside the initial 844px capture.
- Flagship projects, capabilities, ventures, media, About, and contact each use a different composition while keeping the same blueprint grammar.

## Visible issues found and resolved

- The first mobile menu pass sat behind the page because a backdrop-filter ancestor changed the fixed-position containing block. The menu now has a full-viewport-height absolute stage, visible editorial links, focus isolation, Escape handling, and delayed section scrolling after the body unlocks.
- The mobile media reveal originally left channel titles clipped during a long shared scrub. The reveal now resolves before the panels enter the reading area.
- Contact placeholders were too dim against graphite. Label and placeholder contrast were raised while preserving hierarchy.
- The no-WebGL fallback originally approximated the sculpture with CSS shapes. It now uses a real optimized browser capture of the authored Three.js scene.
- Long-distance hash navigation stopped short in the animated document. Header navigation now calculates the destination explicitly and respects reduced motion.
- The 390px and 360px hero names, project chapters, media panels, and form were checked for horizontal overflow and readable line breaks.

## Final judgment

The implementation is visibly derived from the selected direction without copying synthetic concept details or presenting fabricated product UI. The hierarchy, palette, spatial overlap, scene metaphor, and work transition survive production constraints; accessibility and mobile behavior are stronger than the source frame.

final result: passed
