# Visual audit — rejected direction

Audit date: 2026-07-17

Evidence captured from the current production export before redesign:

- `docs/audit/current-1440x1000.jpg`
- `docs/audit/current-1024x900.jpg`
- `docs/audit/current-390x844.jpg`

The engineering foundation is coherent, but the visual experience reads as a polished editorial portfolio template with a faint network overlay. The following issues are specific to the captured implementation and its current composition.

## Findings

1. **The personal brand is visually subordinate.** Abdelaziz Hachadi appears as small navigation text and a second small uppercase label. The generic slogan owns the viewport, so visitors meet a design phrase before clearly meeting the person.
2. **The name is repeated instead of expressed.** The header and hero repeat the same name at nearly identical weight; neither is monumental, memorable, or spatially connected to the interactive centerpiece.
3. **The hero uses a familiar template skeleton.** Eyebrow, oversized left-aligned statement, narrow right-hand paragraph, black rectangle CTA, and horizontal rules form a conventional editorial landing-page composition.
4. **The serif/italic contrast is fashionable but generic.** The black display serif plus cobalt italic is immediately legible, yet it does not specifically communicate AI, systems engineering, Three.js, product building, or entrepreneurship.
5. **Headline line breaks feel viewport-driven.** “Ideas” becomes an isolated line at desktop sizes; on mobile the statement expands into five large lines. The rhythm does not feel optically authored for each breakpoint.
6. **Hierarchy relies too heavily on two extremes.** The headline is enormous while roles, navigation, edition, labels, and project context are tiny uppercase text. There is no strong middle scale to connect identity, proposition, proof, and action.
7. **Desktop density is unbalanced.** The left is text-heavy while the central and lower-right areas are sparse. At 1024px the supporting copy and actions feel stranded in an empty field.
8. **Negative space reads as under-resolved.** The first 1000px contains no meaningful project evidence, while the faint scene is not visually substantial enough to justify the delay.
9. **The palette has no narrative job.** Warm ivory, black, and cobalt are tasteful but do not encode raw idea, personal system, FZAI, LiqaaGo, consumer state, or resolution.
10. **The Three.js centerpiece reads like an orbit diagram.** Thin radial lines, circles, and small nodes resemble a network/atom tutorial motif instead of a sculptural intelligent system, architectural model, or machine being assembled.
11. **The scene behaves like a watermark.** At 1440px it is too faint to create volume or hierarchy. At 1024px the small central ring resembles a decorative UI glyph rather than a memorable digital object.
12. **Mobile destroys the scene’s meaning.** At 390px only a cropped ring and isolated node survive on the right. The result feels accidental rather than like an intentionally simplified mobile state.
13. **The scene occasionally interferes without creating depth.** At 1024px a node and line approach the secondary CTA, reducing clarity while still failing to establish deliberate foreground/background layering.
14. **The primary interaction language is standard.** A black rectangular button and a simple underlined text link are competent but interchangeable with many agency and developer portfolio templates.
15. **The mobile header feels like generic app chrome.** The outlined square hamburger and rule are disconnected from the editorial typography and consume prime space without adding identity.
16. **Mobile is mostly a collapsed desktop layout.** Its sequence is header, small identity, small role, eyebrow, stacked headline, paragraph, full-width CTA. There is no mobile-specific spatial crop, proof preview, or narrative device.
17. **The first mobile viewport contains claims but no evidence.** It shows no project name, product image, work preview, GitHub, or LinkedIn within 844px of height.
18. **Below-fold rhythm repeats the same component logic.** Product evolution, supporting work, capabilities, and ventures reuse the same indexed editorial heading and bordered ledger structures.
19. **Flagship projects remain rectangular modules.** LiqaaGo and Rooms use repeated media-left/copy-right color blocks. They are larger than cards, but they still behave like standard case-study cards.
20. **FZAI’s visual evidence is synthetic.** The CSS-built dashboard modules resemble demonstration UI rather than strong owned screenshots or an art-directed systems visualization. The disclaimer is responsible, but the visual is not persuasive.
21. **Capabilities and ventures collapse into similar ledgers.** Both rely on horizontal rows with small indexes, titles, descriptions, tags, and links, so different content inherits the same cadence.
22. **Media returns to an equal card grid.** Three matching channel posters reproduce the ordinary three-column portfolio-card pattern the redesign is meant to avoid.
23. **Section differentiation is mainly flat color swapping.** Graphite, violet, apricot, pale blue, tan, and vermilion create a stack of rectangular bands instead of one evolving spatial narrative.
24. **Contact resolves conventionally.** A large statement beside a bordered form container repeats an agency-portfolio ending instead of resolving the blueprint into a memorable AH signature.
25. **Motion is reveal-led rather than chapter-led.** Broad use of `data-reveal`, simple transforms, and generic hover translation suggests repeated entrances rather than distinct FZAI, LiqaaGo, B2C, and contact choreography.
26. **Small metadata is too delicate.** Several labels are set around 0.65–0.8rem, uppercase, and muted. At 390px this creates readability and accessibility risk.

## Redesign mandate

The next pass must reverse the current hierarchy: Abdelaziz Hachadi first, a sculptural intelligent blueprint second, and verified work immediately after. Typography must become a spatial identity system; the six Three.js states must be one coherent evolving object; project chapters must stop behaving like cards; and mobile must receive its own composition rather than a vertical collapse.
