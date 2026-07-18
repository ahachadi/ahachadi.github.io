# Director’s Cut audit — Living Blueprint V1

Audit date: 2026-07-17

The current Living Blueprint is a strong first version. It already establishes Abdelaziz Hachadi as the primary identity, presents verified work responsibly, and combines an authored editorial system with a technically sound progressive Three.js layer. The Director’s Cut should expand this same concept into a deeper creative-technology experience; it should not replace the identity, content model, or resilient engineering foundation.

## Accepted baseline evidence

The current-run review uses only the accepted frames below:

### Desktop

- [`01-hero-desktop-clean.jpg`](./qa/directors-cut/audit/01-hero-desktop-clean.jpg)
- [`02-full-desktop-review.jpg`](./qa/directors-cut/audit/02-full-desktop-review.jpg)
- [`03-fzai-chapter-settled.jpg`](./qa/directors-cut/audit/03-fzai-chapter-settled.jpg)
- [`04-liqaago-chapter-clean.jpg`](./qa/directors-cut/audit/04-liqaago-chapter-clean.jpg)
- [`05-rooms-chapter-clean.jpg`](./qa/directors-cut/audit/05-rooms-chapter-clean.jpg)
- [`12-liqaa-public-work.jpg`](./qa/directors-cut/audit/12-liqaa-public-work.jpg)
- [`13-capabilities.jpg`](./qa/directors-cut/audit/13-capabilities.jpg)
- [`14-ventures.jpg`](./qa/directors-cut/audit/14-ventures.jpg)
- [`15-media.jpg`](./qa/directors-cut/audit/15-media.jpg)
- [`16-about.jpg`](./qa/directors-cut/audit/16-about.jpg)
- [`17-contact.jpg`](./qa/directors-cut/audit/17-contact.jpg)
- [`18-footer.jpg`](./qa/directors-cut/audit/18-footer.jpg)

### Mobile

- [`08-mobile-home.jpg`](./qa/directors-cut/audit/08-mobile-home.jpg)
- [`09-mobile-fzai-natural.jpg`](./qa/directors-cut/audit/09-mobile-fzai-natural.jpg)
- [`10-mobile-liqaago.jpg`](./qa/directors-cut/audit/10-mobile-liqaago.jpg)
- [`11-mobile-rooms.jpg`](./qa/directors-cut/audit/11-mobile-rooms.jpg)
- [`19-mobile-project-sequence.jpg`](./qa/directors-cut/audit/19-mobile-project-sequence.jpg)

The in-app browser supplied tiled captures during this baseline pass. Those tiles were cropped and assembled into the accepted frames above so the audit records one coherent viewport or review strip per artifact.

## What is already working

### Personal identity and hierarchy

The hero communicates the person, discipline, value proposition, primary work action, contact path, and professional profiles immediately. The monumental Bodoni Moda name is memorable, and the sculpture remains secondary to the essential HTML. This fast comprehension must be preserved.

### Editorial system

The graphite, ivory, cyan, cobalt, and amber palette is controlled. Bodoni Moda, DM Sans, and the restrained technical-label voice create a recognizable personal identity. The About spread, media composition, and large editorial statements already feel authored rather than templated.

### Content integrity

FZAI, LiqaaGo, Rooms, and Liqaa are presented through the typed portfolio model. FZAI includes documented scope and limitations; LiqaaGo and Rooms expose only their verified development status and public boundary; Liqaa uses real owned imagery. The Director’s Cut must not add invented mechanics, screens, metrics, users, outcomes, or release claims.

### Technical resilience

The current scene already has deterministic targets, instancing, a shared progress signal, progressive loading, reduced-motion and no-WebGL handling, an optimized scene poster, WebGL context-loss fallback, capped DPR, adaptive DPR monitoring, mobile geometry reduction, hidden-tab pausing, and offscreen pausing.

The motion layer is similarly sound: native scrolling remains intact, timelines are scoped with `gsap.context`, responsive behavior uses `gsap.matchMedia`, triggers are bounded and reversible, and lifecycle cleanup is centralized.

### Responsive and accessible foundation

Mobile uses normal document flow rather than reproducing desktop pinning. Semantic headings, landmarks, persistent project facts, visible actions, focus management, reduced motion, and keyboard-operable navigation remain available without the canvas.

## Director’s Cut limitations

### 1. The 3D scene is still a background, not a world

The current world is primarily a technical envelope, filament lines, repeated structural bars, and one central membrane. It lacks the distinct depth planes required for a cinematic spatial system: no distant signal field, world-space perspective grid, foreground occluders, controlled fog or depth fade, and no persistent architectural path carrying one section into the next.

The DOM framing creates useful blueprint atmosphere, but it remains visually flat. The sculpture does not yet appear embedded inside a larger place.

### 2. The sculpture needs a stronger silhouette

The repeated narrow bars form a coherent procedural system, but their collective silhouette reads more like suspended construction fragments than a recognizable intelligent structure. This is clearest in the hero and mobile evidence, where the object can become a dark cluster behind the name.

The primary form needs a more legible inner energy core, stronger outer architecture, curved or radial structural ribs, clearer massing, and carefully controlled fracture edges. It should remain compelling when frozen, viewed at tablet width, or reduced to the fallback poster.

### 3. State changes reuse too much of the same structural vocabulary

FZAI grows vertically, LiqaaGo becomes more ordered, Rooms becomes warmer, and contact resolves toward an AH form, but the states still share the same dominant bar-cluster character.

The transformations need clearer structural meaning:

- FZAI should feel monumental, architectural, and broad.
- LiqaaGo should form an operational network with directional flow and defined clusters.
- Rooms should open toward the visitor with a softer, human-scale rhythm.
- Contact should resolve into a crisp, calm personal signature.

These must remain transformations of one sculpture, not separate scenes.

### 4. Material definition is limited

Most repeated fragments share one metal-like standard material whose color and emissive response interpolate by state. The custom membrane shader adds wave displacement and Fresnel transparency, but it does not yet create a distinctive surface language.

The Director’s Cut needs state-aware contour reveal, signal travel, controlled dissolve and reassembly, depth-sensitive transparency, structural edge response, and a denser internal-energy treatment. These effects should strengthen form in still images rather than depending on glow or continuous motion.

### 5. Lighting does not fully describe the geometry

The current ambient, point, rim, and directional lights provide usable color shifts, but the scene remains dark and materially compressed in several accepted frames. The lighting changes color more clearly than it changes spatial meaning.

Each major state needs an authored light composition: key direction, rim direction, fill level, accent color, depth contrast, and atmosphere should support that state’s silhouette. Weak geometry must not be hidden with bloom.

### 6. Camera movement is too narrow

The current camera mostly adjusts distance and a small vertical offset while retaining a fixed look-at relationship. It does not yet orbit purposefully, reveal hidden structure, travel laterally through LiqaaGo, widen for FZAI, or settle into a clearly different About and contact composition.

A data-driven camera rail should define position, target, field of view, sculpture transform, depth layers, and lighting for:

1. hero;
2. selected-work threshold;
3. FZAI;
4. LiqaaGo;
5. Rooms;
6. capabilities;
7. About;
8. contact.

### 7. Scene and DOM motion are coordinated but not directed by one state model

The current global progress signal is a valuable foundation. However, scene state is still selected through nearest-section measurement while DOM sections own separate clip, translation, and scrub timelines.

Camera, sculpture, lighting, depth layers, project media, typography, and interaction response need one normalized chapter model. Rapid forward and reverse scrolling should safely update targets without leaving a project title, media plane, or light state behind.

### 8. Project chapters still depend on flat evidence surfaces

The FZAI chapter combines a brand mark and verified implementation ledger; LiqaaGo uses a structured B2B boundary panel; Rooms uses a warm confidential-state panel. The content treatment is honest, but all three remain bordered HTML surfaces over the shared scene.

The Director’s Cut should create project-specific spatial moments without replacing those accessible HTML facts:

- FZAI can use a verified architectural system fragment or interactive technical structure.
- LiqaaGo can use an abstract connected-operation network without implying private mechanics.
- Rooms can use a concealed, responsive product seed without revealing confidential details.

Real screenshots, where available, should gain dimensional presentation through accessible HTML plus synchronized spatial planes rather than unreadable perspective distortion.

### 9. Case-study routes remain visually generic

The route architecture and verified content should be preserved, but the shared case-study template still uses a conventional split hero, facts strip, linear content sections, and flat gallery.

FZAI’s evidence map is static HTML; LiqaaGo and Rooms use the same generic disclosure construction; Liqaa’s real images remain flat. The routes need project-specific spatial emphasis, interactive diagrams only where architecture is verified, dimensional media treatment, and short route transitions that preserve static export and reduced-motion behavior.

### 10. Section boundaries are still visible as page boundaries

The full-page review shows deliberate variation, but the transition between dark and ivory fields, sticky project chapters, media, About, contact, and footer still reads as a sequence of stacked sections. The fixed scene is strongest on dark chapters and visually drops out when an opaque field takes over.

Blueprint lines, depth layers, project indexes, media, and lighting should bridge adjacent sections. Color changes should feel like environmental shifts rather than hard resets.

### 11. Typography is strong but its motion vocabulary is repetitive

The name and large editorial statements should remain. The limitation is repetition: many sections use a small mono axis, a large Bodoni statement, and horizontal rules. Several technical labels are also set at very small sizes.

The Director’s Cut should preserve semantic HTML while tying typography to spatial motion: indexes can become project titles, masks can follow camera direction, selected words can pass behind the sculpture, and text depth can change briefly during transitions. Reading text must stop moving once its section settles.

### 12. Microinteractions are currently restrained to familiar patterns

The existing magnetic primary CTA, directional underlines, image zoom, and subtle sculpture pointer response are appropriate but not yet distinctive.

Precise-pointer devices can add a small contextual cursor layer, project-media depth response, refined press states, and a calm inspection interaction. Touch devices need purpose-built object response rather than a desktop cursor effect. Native text selection, controls, and input cursors must remain untouched.

### 13. The loading handoff is functional but not authored

Essential HTML and navigation appear immediately, and the poster protects failure and reduced-motion paths. The current live scene enters after a short readiness delay, but the poster-to-canvas handoff is not yet a designed assembly transition.

The fallback’s construction lines should transition cleanly into the live world when it is actually ready. A fake percentage loader is unnecessary unless future external assets provide real progress.

### 14. Mobile preserves content better than spatial ambition

The mobile sequence keeps the name, project order, actions, and factual boundaries intact. It also avoids desktop pinning and reduces GPU cost. However, the sculpture becomes faint and less legible, project surfaces form a long vertical sequence, and the major states are differentiated more by color and typography than by spatial behavior.

Mobile needs a deliberate camera crop, lower-density but stronger geometry, shorter state transitions, a simpler shader path, and restrained touch response. It should remain interactive on capable devices while intentionally selecting a poster or low tier on weak devices.

### 15. Adaptive quality is only partially implemented

The current performance monitor adjusts DPR, and mobile reduces geometry, which is a good base. It does not yet provide explicit low, medium, and high scene configurations.

Quality must govern geometry count, filament density, material path, atmosphere, foreground elements, transition complexity, and optional post-processing—not DPR alone. Initial selection should use responsible device signals and a short performance sample, with automatic downgrade after sustained poor performance.

### 16. Emotional impact comes primarily from typography

The accepted hero is memorable because Abdelaziz’s name owns the viewport. The sculpture supports that composition but is not yet the element a visitor would recall. FZAI, LiqaaGo, and Rooms are visually distinct in DOM layout and color, yet their 3D states are less differentiated than their editorial treatments.

The Director’s Cut succeeds when the type and sculpture become equally authored parts of one composition.

## Preservation contract for implementation

The following should survive the Director’s Cut:

- Abdelaziz-first hero hierarchy, positioning statement, primary actions, and professional links;
- Bodoni Moda and DM Sans typography, semantic HTML, and current color discipline;
- typed project records, statuses, limitations, links, metadata, and route generation;
- current factual treatment of FZAI, LiqaaGo, Rooms, and Liqaa;
- Next.js App Router, strict TypeScript, static export, GitHub Pages compatibility, SEO, and contact behavior;
- navigation focus management, keyboard access, contrast, forced-colors support, and visible content without WebGL;
- reduced-motion behavior and the scene-poster fallback pattern;
- native scrolling and mobile normal flow;
- `gsap.context`, `gsap.matchMedia`, reversible timelines, refresh handling, and cleanup;
- hidden/offscreen pausing, context-loss handling, GPU-resource ownership, DPR caps, and adaptive monitoring;
- the current real Liqaa imagery and owned FZAI mark.

## Documentation implications

The completed Director’s Cut should add or update:

- `README.md` — expanded scene architecture, camera rail, shader system, quality tiers, tuning-panel enablement, asset workflow, debugging, and performance notes;
- `DESIGN_DECISIONS.md` — world layers, sculpture grammar, state transformations, materials, camera choreography, project interactions, mobile adaptation, and contact resolution;
- `THIRD_PARTY_ASSETS.md` — every new external model, texture, HDRI, sound, or tool input with direct licensing and optimization details; or an explicit statement when a result remains entirely procedural;
- `docs/DIRECTORS_CUT_IMPLEMENTATION.md` — Version 1 comparison, implementation architecture, fallback behavior, and remaining opportunities;
- `docs/DIRECTORS_CUT_QA.md` — three still-and-motion review rounds, quality-tier behavior, performance tradeoffs, and final decisions;
- `docs/VALIDATION.md` — rapid and reverse scrolling, route churn, resize/orientation, hidden-tab return, reduced motion, no WebGL, failed assets, quality tiers, long-session stability, and final asset budgets.

`docs/ART_DIRECTION.md` should remain the concept-selection record. The Director’s Cut expands The Living Blueprint; it does not reopen or replace the selected direction.

## Implementation follow-through

The advanced implementation is documented in `DIRECTORS_CUT_IMPLEMENTATION.md`, and the completed iterative visual record is in `DIRECTORS_CUT_QA.md`. The implemented pass addresses the audit's spatial-world, silhouette, state differentiation, material, lighting, camera, synchronization, project-evidence, route, boundary, typography-motion, interaction, loading, mobile, and quality-tier findings while preserving the contract above. The completed command, export, browser, recording, and link-audit results are recorded in `VALIDATION.md`.
