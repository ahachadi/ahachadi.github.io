# Director's Cut implementation

Implementation date: 2026-07-17

## Outcome

The Director's Cut keeps the approved **Living Blueprint** identity and expands it from a strong editorial portfolio with a procedural background into one coordinated spatial system. Abdelaziz Hachadi remains the first and global identity. FZAI, LiqaaGo, Rooms, and Liqaa are temporary states of the same authored object, not separate brands controlling the site.

The work deliberately preserves the existing Next.js App Router, strict typed content, static export, SEO, contact flow, accessibility, route generation, project disclosure boundaries, and owned media. The advanced pass changes scene architecture, state choreography, interaction depth, route continuity, FZAI evidence presentation, performance tiers, runtime diagnostics, and QA coverage without inventing product facts.

## Version 1 to Director's Cut

| Area | Living Blueprint V1 | Director's Cut |
| --- | --- | --- |
| Spatial world | Central membrane, repeated bars, filaments, and a technical frame | Distant signal field, perspective floor, foreground occlusion, construction envelope, three fragment families, curved carriers, faceted core, rings, and contour shader |
| State vocabulary | Strong color and broad shape changes | Ten deterministic structural layouts with authored camera, fog, exposure, light, material, and rig poses |
| Scene synchronization | Discrete nearest-section state plus global progress | Discrete state plus normalized chapter progress, scroll direction, and velocity; active flagship chapters become the authoritative signal |
| Quality adaptation | Mobile reduction and DPR monitoring | Explicit low/medium/high structural tiers, capability ceiling, hysteresis, cooldown, and mobile caps |
| Loading and failure | Progressive poster fallback | Poster-under-canvas handoff, readiness crossfade, context-loss fallback, hidden/offscreen pause, and reduced-motion/no-WebGL paths |
| Interaction | Magnetic CTA and restrained pointer response | Contextual fine-pointer cursor, project-media depth, inspection mode, and progressive View Transitions |
| Case-study evidence | Shared semantic template | Dimensional project media and an accessible, verified FZAI system map |
| Engineering review | Smoke, visual, and route checks | Dedicated runtime policy tests, export budgets, rapid reverse-scroll coverage, and opt-in motion recordings |

## Unified state model

`MotionController` is the DOM-to-scene conductor. It publishes:

- `data-ecosystem-state` and an `ecosystem:state` event;
- `data-ecosystem-progress` and an `ecosystem:progress` event;
- optional scroll direction and viewport-normalized velocity with the progress event.

The scene consumes the same signal without making React rerender for every animation frame. The value is held in a mutable ref and sampled from React Three Fiber's frame loop. A smoothstep curve is applied before layout, camera, color, surface, and atmosphere interpolation.

Homepage regions declare their intended state in semantic HTML. Flagship project ScrollTriggers publish exact local progress while active, keeping project title masks, evidence surfaces, sculpture transformation, camera motion, and lighting reversible together. Outside those chapters, the controller chooses the ecosystem region nearest a viewport reading line. Adjacent regions with the same state become one continuous track.

The implemented narrative states are:

1. `hero` — scattered raw idea assembling toward the personal system;
2. `personal` — a legible double-strand intelligent structure;
3. `fzai` — tall architectural columns and stronger construction lines;
4. `liqaoo` — horizontal operational lanes, directional connections, and cobalt/violet depth;
5. `consumer` — a warmer paired shell for Rooms without exposing confidential mechanics;
6. `liqaa` — a crown-and-spire proof state supporting real public work;
7. `practice` — a quadrant-like systems map;
8. `media` — wider spatial bands and a more atmospheric field;
9. `about` — a quieter paired structure around the editorial portrait spread;
10. `contact` — a calm AH-inspired line signature.

## Procedural scene architecture

`components/three/EcosystemScene.tsx` owns the authored world.

### Structural grammar

The sculpture combines three instanced geometry families:

- capsule ribs provide architectural direction and the dominant silhouette;
- thin plates provide planar mass and controlled occlusion;
- octahedral nodes provide connection points and brighter signal accents.

Every family is seeded deterministically and receives a target position, quaternion, and scale for every layout. The live scene starts in the same raw layout represented by the fallback poster, avoiding a second assembly replay after refresh. The same instances are reused through every state.

### Network and energy

Node positions feed a generated curved filament network. Each connection is written into a dynamic buffer as quadratic segments, and small instanced carriers travel along selected curves. LiqaaGo raises line visibility and flattens curve lift to emphasize organized flow; Rooms uses a softer curve profile; contact quiets the network.

The central core consists of:

- a physical dodecahedral inner body;
- three partial orbit rings;
- an icosahedral shader membrane.

The membrane shader uses procedural three-dimensional noise, three FBM octaves, restrained normal displacement, a moving signal band, Fresnel edge response, and contour lines derived from the noise field. State progress, velocity, inspection mode, mobile composition, and quality tier affect its energy, opacity, detail, and scale.

### World depth

The sculpture is placed inside four additional code-authored layers:

- a shader-driven distant signal field with pulsing technical point/cross marks;
- a perspective blueprint grid beneath the sculpture;
- five nested construction frames and center axes;
- optional foreground instanced fragments for medium and high quality.

Fog and layer opacity are state-aware. These planes create parallax and atmosphere while the meaningful project content remains HTML above the canvas.

### Camera, material, and light rail

Each layout owns a `ScenePose` containing camera position and target, FOV, camera roll, rig position/rotation/scale, exposure, fog density, key intensity, and rim intensity. Fragment surface profiles independently define roughness, metalness, clearcoat, and emissive energy. The scene damps toward the interpolated values instead of snapping when scroll direction changes.

The lighting rig uses ambient, authored key, rim, and warm fill lights. Medium and high desktop tiers add code-authored Drei lightformers; no HDRI or external environment file is loaded. ACES filmic tone mapping and sRGB output preserve material separation without a bloom dependency.

## Quality policy

`components/three/sceneQuality.ts` selects a cautious initial ceiling from viewport area, shortest side, pointer/touch signals, device pixel ratio, reduced motion, and available `deviceMemory`. Reduced motion and very low reported memory select the low tier before the renderer mounts.

| Tier | Ribs | Plates | Nodes | Filament pairs | Carriers | Field points | Foreground | Membrane detail | Desktop DPR ceiling |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Low | 28 | 12 | 12 | 18 | 4 | 28 | 0 | 1 | 1.0 |
| Medium | 48 | 22 | 20 | 34 | 8 | 58 | 4 | 2 | 1.28 |
| High | 72 | 34 | 30 | 52 | 12 | 96 | 8 | 3 | 1.5 |

Mobile applies a second ceiling of 40 ribs, 18 plates, 18 nodes, 28 filament pairs, six carriers, 46 signal points, no foreground fragments, no environment lighting, no antialiasing, and DPR 1.1. Its camera uses a wider FOV, reduced lateral travel, a recentered target, a smaller rig, and restrained pointer response.

Runtime performance samples can step down after three sustained low-factor observations or step up after ten sustained high-factor observations. Changes have an eight-second cooldown, and recovery cannot exceed the initial capability ceiling. The wide neutral band and slower recovery prevent rapid tier oscillation.

## Renderer lifecycle and fallbacks

`EcosystemCanvas` begins preloading the WebGL scene immediately after hydration while capability and quality selection complete. The scene poster remains mounted below the canvas throughout the lifecycle:

- reduced motion never mounts WebGL;
- unsupported WebGL remains on the poster;
- normal WebGL startup uses a lightweight CSS blueprint field instead of presenting the fallback poster as a frozen scene;
- shader compilation and three stable render frames mark the scene ready before a short crossfade reveals the live canvas;
- WebGL context loss returns the session to the poster;
- hidden tabs and offscreen narrative regions switch the frame loop to `never`;
- route changes rebuild visibility tracking for the new semantic regions.

React Three Fiber owns the declarative geometry, materials, buffers, lights, and shader resources and disposes them when the scene or a quality-keyed rig unmounts. Event listeners, observers, animation frames, and context-loss hooks are removed by their owning effects.

## Motion and DOM choreography

The GSAP system remains native-scroll and deliberately avoids ScrollTrigger pinning.

- Hero: the field establishes, the hero clip opens, the two name lines reveal through masks, and copy/actions arrive quickly. Leaving the hero shifts those elements into the Selected Work threshold.
- Projects: FZAI reveals from a construction edge, LiqaaGo opens from a horizontal center band, and Rooms resolves from a warmer inset. Index, title, media, and scene progress share one chapter trigger.
- Capabilities: alternating directional node reveals form the systems map.
- Ventures: alternating ledger wipes preserve the editorial register.
- Media: asymmetric polygon crops and contained image scale create a spatial theatre.
- About and contact: slower opposing construction-axis movements reduce tempo before the resolved signature.
- Case studies: a restrained generic construction wipe replaces the homepage choreography.

`gsap.context` scopes all mutations, `gsap.matchMedia` separates desktop/mobile/fine-pointer/reduced-motion work, and cleanup reverts timelines, triggers, magnetic transforms, data attributes, listeners, and media contexts. Font readiness, image/asset load, body resize, viewport resize, and orientation changes schedule a ScrollTrigger refresh.

## Interaction layer

`InteractionController` provides four progressive enhancements:

1. A contextual cursor for fine pointers at 768px and above. It supports default, link, magnetic, and project modes while preserving native form and text cursors.
2. Normalized project-media depth variables, cleared as soon as the pointer leaves the active evidence surface.
3. An inspection mode exposed above 767px by an accessible button and the `I` shortcut outside editable fields. It slows the core and carriers and slightly enlarges the construction.
4. Same-origin browser View Transitions for eligible route links. Unsupported browsers, reduced motion, external links, downloads, modified clicks, hashes, and file URLs retain native navigation.

The ecosystem layer, site header, and main document have separate transition names so the world and navigation can remain visually continuous while the route content changes behind a short veil.

## FZAI verified system map

The FZAI case study now includes `FzaiEvidenceMap`, an HTML-first interactive diagram sourced from the existing typed contribution array. Four buttons expose verified implementation boundaries for identity/access, nutrition/recipes, workouts/coaching, and private data/media. Pointer entry, keyboard focus, and click all select the same module; `aria-pressed` communicates selection and the central detail uses an `aria-live` region.

The map explicitly states that it does not claim production scale or business outcomes. Its boundary labels retain the documented Supabase auth/RLS/private-storage and server-side AI/demo-fallback distinctions. LiqaaGo and Rooms do not receive speculative system maps because their mechanics are intentionally withheld.

## Development tuning

In development, append `?scene-tuning=1` to any route. The panel can:

- select all ten narrative states;
- scrub normalized state progress;
- force low, medium, or high quality;
- toggle inspection helpers.

The controls publish through the same production events rather than a parallel implementation. They are excluded from production builds.

## Asset and sound decision

The advanced pass remains procedural. It introduces no model, GLB/glTF, texture, HDRI, material pack, shader pack, stock image, motion template, or audio asset. The Drei environment is made from code-authored lightformers. Sound was intentionally omitted because the experience is complete without autoplay, consent, mute-state, and licensing complexity.

See `THIRD_PARTY_ASSETS.md` for the complete runtime and internal-artifact provenance register.

## Remaining opportunities

- The fallback poster represents the hero assembly, while later product transformations remain communicated by semantic content when WebGL is unavailable.
- LiqaaGo and Rooms remain intentionally abstract until verified public product evidence exists.
- The current scene uses authored shader/material effects without a post-processing stack; future post-processing should only be added if it improves silhouette and survives the existing export and performance budgets.
- Optional sound can remain a future enhancement only if it adds narrative meaning, has verified licensing, defaults to silent, and exposes persistent accessible controls.

Final command outcomes are recorded in `docs/VALIDATION.md`, and the completed three-round screenshot and motion review is recorded in `docs/DIRECTORS_CUT_QA.md`.
