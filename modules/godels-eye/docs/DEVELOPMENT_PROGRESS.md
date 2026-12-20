# v0.02 — Mathematical Visual Grammar
Preserves v0.01 shell and navigation. Adds typed fixture entities, selectable glyphs, contextual inspector, six entity types, four epistemic state previews and relation legend in Flowfeel Lab. No Lean integration or formal verification. No new dependencies. Relation examples are illustrative. Browser and full TypeScript build not validated in this environment.

## v0.03 — Mathematical Canvas
- Camera pan and cursor-anchored zoom; negative world coordinates supported.
- Shift rectangle selection, Shift header toggles, multi-fragment drag and visual groups.
- Existing shell and grammar retained. Groups are spatial only, not mathematical assertions.
- Reference data only. Browser interaction and full build require local validation.

## v0.04 — Advanced Fragment Cards
- Independent compact, source and structure views per card.
- Source token selection linked to existing entity IDs and inspector; hover highlights matching occurrences.
- Manual context/application/conclusion diagrams for three fixtures, explicitly unverified.
- Existing canvas and navigation retained. No new dependencies. No Lean execution yet.

## v0.05 — Lean Bridge (initial)
Preserves v0.04. Local read-only HTTP bridge invokes Lake for version and a fixed Mathlib proof. Flowfeel Lab exposes actual compiler output, including trace_state and #print axioms. No general extraction, semantic dependency graph, or automatic card import yet. Requires existing Mathlib project and copying scripts/GodelsEyeBridge.lean to its root. Run node scripts/lean-bridge.mjs "PATH_TO_MATHLIB_PROJECT" from Vite project. No Lean installed in build environment; end-to-end validation pending.

## v0.06 — Proof Cartography
Local .lean import (5 MB), provisional lexical declaration ranges, paginated source, selection, session-only review marks, and source-only fragments in Mesa. No semantic extraction or verification; range boundaries are approximate. Original file unchanged.

## v0.07 — Barrer
Adds a per-card source/structure wipe with pointer capture, keyboard arrows/Home/End, cancellation and committed gesture trail. Shared fixture entity IDs highlight in both directions. Existing imported fragments remain source-only; no invented semantic extraction. No new dependencies. Browser and full build not validated.

## v0.08 — Tensar
- Hold 300 ms, pull hypothesis, illuminate direct fixture uses, release/cancel to restore. Keyboard alternative and trace integration. No formal dependency extraction or proof mutation.

## v0.09 — Dependency Fields
Extends Tensar with a directed fixture graph, individual occurrence nodes, cycle-safe shortest-distance traversal, direct/full field modes and distinct dashed transitive illumination. Scope is intra-fragment only; no inferred cross-theorem links or formal extraction. Existing gesture and trail preserved.

## v0.10 — Desprender
Experimental fixture-only detachment preview. Release beyond 95 SVG units or use Delete on a focused hypothesis. Reachability is structural, not a formal failure. Restore resets the preview; original source and graph are unchanged. Persistent branches and Lean checking remain pending.

## v0.11 — Bifurcar
Local persistent fixture branches, parent references, original source snapshots, cumulative structural impact and side-by-side comparison. No Lean mutation or verification. Browser testing pending.

## v0.12 — Encajar
Fixture-only candidate matching, pointer drag preview, keyboard alternative, reversible placement and trace. Exact fixture goal comparison is not Lean unification; no formal verification or branch repair. Browser testing pending.

## v0.13 — Proof Repair
Branch-local repair preview reuses Fit with removed hypotheses excluded. Missing premises remain open; no formal verification or source rewrite. Placement is temporary and resets when switching branches. Original branch and source remain unchanged.

## v0.14 — Flowfeel User Lab
Isolated fixture laboratory reusing Sweep, Tension and Fit. Confirmed events timestamped relative to session start; selectable event history and JSON export. Reset remounts the instrument. No pointer replay, parameter calibration, browser benchmarks or user study yet. Branching remains in Mesa. No formal verification implied.

## v0.15 — Acercar
- Spatial proximity of nonoverlapping cards, pair illumination, typed textual fixture matches and explicit visual alignment.
- No formal equivalence, semantic unification or magnetic physics. Browser validation pending.

## v0.16 — Structural Alignment
Restricted schematic token alignment with consistent bijective identifier renaming, repeated-symbol preservation, greedy one-to-one entity matching, visible bindings and unmatched entities in Acercar. Fixture-only; no Lean binder/type analysis, AST, graph isomorphism or formal equivalence. Browser validation pending.

## v0.17 — Observation Instruments
Four independent fixture projections (entity kind, operation skeleton, local variable repetition, reference dependencies), source IDs and paired selection in Acercar. Signature matches are not equivalences. No combined projections or Lean extraction. Browser validation pending.

## v0.18 — Plegar
Reversible graph projection for fixture fragments; preserves boundary edges and original graph. Engine tests passed; browser and full build pending.

## v0.19 — Structural Unification
Restricted ordered addition inequality anti-unification, paired substitutions, source-specific syntactic equalities and contextual candidate preview. No proof synthesis, formal typing, persistence or browser validation.

## v0.20 — Mathematical Library Index
Multi-file lexical indexing, source offsets, operator fingerprints, filters, pagination and opening declarations in Mesa. Session-only; no Lean verification or Mathlib corpus bundled.

## v0.21 Mathematical Atlas
SVG map of indexed declarations, regions by declaration kind, deterministic layout, selected lexical fingerprint links, pan/zoom and source opening. No formal dependency claims. Large-scale rendering and browser validation pending.

## v0.22 — Semantic Projections
Four atlas projections: declaration kind, lexical fingerprint, source file and directory-based suggested area. Stable declaration IDs and selected entry across projection changes; CSS point transitions with reduced-motion support. Region filter resets on projection change. Area classification is heuristic, links remain lexical and jump to target positions during point animation. Full browser/build validation pending.

## v0.23 — Macro Gestures
Atlas freehand lasso, identity-based selection, isolation, lexical histogram, JSON export and batch opening (30 limit). Polygon engine tested; browser and full build pending.

## v0.24 — Semantic Zoom
Four scale-dependent representations: territory, points, names, selected source preview. Cursor-anchored wheel zoom, center-anchored buttons, double-click/focus selected point, full source in inspector. Lasso remains available at territory scale. Thresholds provisional; no formal proof tree, pinch or viewport culling. Pure camera tests and TSX syntax checked; browser/build pending.

## v0.25 — Visual Mission Builder
Atlas selection or single declaration becomes a mission scope. Visual instrument cards configure an ordered plan; queued missions snapshot source and provenance. Local session only; no agent execution or formal verification. Scope illustration capped at 120 dots, full scope retained. Browser validation pending.

## v0.26 — Agent Execution
Local deterministic instrument runner; pause/cancel between steps, progress, candidate findings and trace. Runs live in mounted mission panels; navigation discards execution state. No LLM or formal verification. Engine tests and TSX syntax checked; browser/build pending.

## v0.27 — Discovery Inspector
Paginated candidate findings, evidence recovery from mission snapshots, original source preview and reversible human interest classification with trace. Review state is session-only and resets on rerun/unmount; no formal verification or cross-mission comparison. Pure engine tests and TSX syntax checked; full build/browser pending.

## v0.28 — Research Timeline
Structured session event log with timestamps, sequence, workspace, searchable/paginated timeline and JSON export. Mission start/pause/resume/cancel and review trace; Mesa reset preserves log. No state replay, durable storage or complete run snapshots. Existing run unmount limitation remains. Full browser/build pending.

## v0.29 — Formal Export
- JSON package includes mission snapshot, run, reviews and explicit unverified status. Lean excerpt export preserves source text with a warning. Session timeline remains separately exportable; no standalone proof or certificate is generated.

## v0.30 — Researcher Profiles
Session-local explorer dashboard derived from queued mission snapshots and actual event log. Unique declaration/file counts, planned instrument usage, activity distribution, recent trace and navigation. No authentication, durable profile, verified contributions, XP or ranking. Header profile entry is provisional. Pure statistics tests and TSX syntax checked; full build/browser pending.

## v0.31 — Public Missions
Local publication board, immutable scope copies, withdrawal and independent adoption with provenance. No networking or persistence. Engine and TSX syntax tested; browser build pending.

## v0.32 — Zones of Value
Session-local latest evidence per mission, deduplicated lexical patterns, reversible interest overlay in Atlas, source snapshot matching. No formal scoring or persistent history. Engine tests and TSX syntax checked; full build/browser pending.

## v0.33 Review & Certificates
Local documented review records with source snapshots, rationale, verdict and JSON export. Formal validity remains not-verified; no signatures or independent reviewer identity. Records are mounted per finding and must be exported before navigating away. Existing interest labels remain independent. No new dependencies. Roadmap now follows experimental gates after v0.34.

## v0.34 — Researcher Progression
Session activity milestones in existing Profile: mission scope, planned instrument diversity, trace and documented review event. UTC active days and logged areas. No XP, ranking, skill assessment or scientific certification. H1–H7 remain unevaluated. Next: v0.35 Proof Corpus Selection, experimental roadmap v0.35–0.124.

## v0.35 — Proof Corpus Selection
Ten provisional cases across ten areas. Lab panel registers animation and revision references, optional Lean reference and notes; exports versioned JSON. No source availability, proof validity or alignment is inferred. H1 remains unmeasured. Session only. Next: confirm actual Math Explainer assets and establish reproducible Lean baseline.

## v0.36 — Lean Formal Baseline
Ten draft Lean sources, two explicitly partial models (Pythagoras algebraic reduction and finite weighted partition). Local runner records exact source hashes, Lean version, toolchain, Lake manifest, diagnostics and axiom output. Run `node scripts/check-baseline.mjs "PATH_TO_MATHLIB_PROJECT"` from repository root with Mathlib already installed. Preserve report, source files and exact dependency checkout; report is not a signed certificate. No Lean executable in build environment; all drafts remain unverified. No animation correspondence inferred. Existing corpus panel extended without navigation changes.

## v0.37 — Lean Trace Extraction
Experimental trace_state checkpoints, local JSON diagnostics runner, source-matched report inspector. No Lean execution in build environment; no complete InfoTree or formal certification.

## v0.38 — Proof Dependency Extraction
Experimental Lean command reads direct constants from declaration type and value; report importer checks exact source identity. No transitive closure, local hypothesis usage, or authenticated verification. Lean execution pending.

## v0.39 — Animation Segmentation
Manual time intervals with four provisional annotation categories, before/after descriptions, local video reference, selectable timeline, source/revision-scoped session state and JSON roundtrip. Rejects overlaps, duplicate IDs and invalid bounds. No automatic segmentation, actual Math Explainer integration, verified source identity or H1 measurement. Existing corpus inspector extended. Next: manual correspondence workspace.

## v0.40 — Manual Correspondence Workspace
Importación de segmentación y traza exactas, selección múltiple de checkpoints, cinco tipos de correspondencia, justificación, desvinculación y exportación de snapshots. Sin revisión independiente ni validación Lean; sesión local. Selección por tarjetas, no arrastre.

## v0.41 — Synchronized Proof Explorer
Read-only import of v0.40 correspondence snapshots with source matching and anchor validation. Timeline seeks optional local video and exposes associated checkpoints; reverse navigation lists every matching segment. Half-open intervals, gaps remain unannotated. Video duration tolerance 0.25s, identity not authenticated. Session only; no formal verification or H1 measurement. Existing corpus panel extended.

## v0.42 Independent Annotation
Exportación de fuente sin anclajes, anotaciones locales por identificador declarado y comparación de dos observadores sobre fuente idéntica. Acuerdo descriptivo sobre pares completos; faltantes separados. No autentica independencia ni valida H1. Exportar antes de salir.

## v0.43 — Preliminary Structural Comparison
- Pairwise direct constant comparison, Jaccard, corpus frequency, reversible explicit exclusions and JSON export. No structural equivalence or H3 claim. Lean/browser validation pending.

## v0.44 — H1 Experimental Report
Aggregates two blinded annotation exports per corpus case, validates snapshots, reports exact non-intuition agreement among non-presentation segments and reverse checkpoint coverage. Missing annotations remain in denominator. Requires all ten cases with paired eligible segments and successful declared traces before threshold proxy is classified. Scientific verdict remains unevaluated; no real corpus data or authenticated reviewers. Session-only, export includes evidence. No navigation redesign.

## v0.45 — Mathematical Evidence Protocol
Provisional versioned envelope for H1 observations. Revalidates pairs and recomputes metrics on import; independent assessment dimensions are conservative defaults, never imported claims. Session-only inspector and JSON roundtrip. No general Proof IR, authenticated provenance or scientific gate validation. H1 experiment remains pending; protocol subject to revision after real data.

## v0.46 — Mathematical Object Identity
Exact UTF-8 textual content and declared source metadata are SHA-256 hashed separately. Import recomputes both hashes. No normalization, formal equivalence, authenticity or binary media hashing. Two recent snapshots per selected corpus case, session only. Existing navigation preserved.

## v0.47 — Versioned Source Registry
Session registry of v0.46 identities, explicit parent links within the same locator, branching, conflict rejection, lineage inspection and validated JSON roundtrip. Parent links are declared provenance, not formal derivations. Import replaces the session registry; export before leaving. H1 remains unevaluated.

## v0.48 — Proof IR Foundation
Experimental checkpoint IR from exact baseline trace sources. Recomputes both source hashes, retains original report and distinguishes missing captures from observed messages. Edges encode report order only, not logical dependencies. Import reconstructs derived fields. Session-only; no expression AST, kernel validation or authenticated provenance. H1 remains unevaluated.

## v0.49 — Expression & Type Representation
Experimental standalone syntax parser, scoped binder indices, declared type tree, JSON reconstruction and inspector. No Lean elaboration, inference, or automatic checkpoint extraction.

## v0.50 — Proof State Model
Manual local contexts and goal snapshots, experimental expression parsing, documentary A/B differences, validated JSON reconstruction. No Lean extraction, scope resolution across local declarations, type checking or inference validation. Session only.

## v0.51 — Inference Representation
Manual candidate transitions between validated documentary proof-state snapshots. Explicit input/output goal references, operation label, arguments, justification, derived delta, JSON reconstruction. No tactic execution or formal validation; session only.

## v0.52 — Typed Dependency Hypergraph
Experimental goal vertices and declared transition hyperedges; exact snapshot deduplication, conjunctive reachability simulation, validated JSON reconstruction. No logical dependency extraction or formal verification. Session only.

## v0.53 — Lean Intelligence Adapter
Combines existing trace and dependency reports with exact declared environment and source hash checks. Preserves original evidence, distinguishes type/value constants, reconstructs derived fields on import. Session only; no Lean execution or authenticated provenance. Six synthetic assertions and strict engine compilation passed; full Vite/browser/Lean tests pending.

## v0.54 — Reproducible Processing Pipeline
Versioned constant projection from Lean evidence, exact prefix and lens, SHA-256 input/result/recipe identity, local replay with mismatch rejection. Session-only; no Lean execution, independent replication or formal validation. Synthetic tests: seven assertions.

## v0.55 Math Explainer Bridge
Integración documental de correspondencias v0.40 y paquetes Lean v0.53; exige coincidencia exacta de traza, reconstruye enlaces segmento-checkpoint y conserva segmentos sin anclaje. No verifica identidad del archivo audiovisual, no ejecuta Math Explainer ni Lean. Datos de sesión exportables; H1 pendiente.

## v0.56 — Proof IR Validation Gate
Auditoría por caso de paquetes Lean, reproducción opcional y puente perceptivo. Reconstruye evidencia, exige coincidencia exacta y conserva estados pendientes. No evalúa los 50 casos externos ni certifica validez formal. Datos de sesión, exportación JSON.

## v0.57 Researcher Identity Foundation
Local pseudonymous UUID identity, alias editing, browser persistence, JSON backup and explicit replacement preview. Imports normalize assurance to local-self-declared. No authentication, attribution of prior events, server or cross-device synchronization. Existing navigation preserved.

## v0.58 — Persistent Research Workspace
Local versioned Mesa snapshot: fragments, camera, positions, selection, groups and research trail. Validates references on load and write. Invalid saved data blocks automatic overwrite. No mission, corpus panel, run or cross-device persistence. Browser testing pending.

## v0.59 Contribution Ledger
Local declared contributions, author snapshot, reference, persistent merge with duplicate/conflict checks. No authentication or formal verification.

## v0.60 — Community Synchronization
Intercambio documental versionado de registros completos, previsualización de novedades y duplicados, rechazo de conflictos, confirmación explícita y relectura antes de incorporar. Conserva autores declarados y no eleva confianza. Actualización de vista ante cambios de almacenamiento en otras pestañas. No hay servidor, autenticación, transacciones concurrentes ni sincronización de Mesa. Exportar puede revelar referencias y alias de terceros; revisar antes de compartir.

## v0.61 — Scientific Mission Registry
Local persistent registry, four mission families, explicit question/scope/criterion/budget, declared author, reversible archive, JSON exchange with conflict rejection. Separate from executable missions. No authentication, formal verification or remote sync. Existing navigation retained.

## v0.62 — Formalization Missions
Local draft linking open scientific mission, declared author, baseline snapshot and editable Lean candidate. JSON inspection and Lean export; no execution, equivalence check or persistence of drafts.

## v0.63 — Correspondence Missions
Local candidate packages with two distinct baseline sources, relation category, mapping, limits, declared author and mission snapshot. Import reconstructs sources and unverified status. Session only; no automatic discovery or Lean verification.

## v0.64 — Explanation Missions
Manual explanation candidates linked to an imported animation segmentation, baseline source, open scientific mission and declared researcher. Includes limitations and comprehension challenge. JSON export/import reconstructs candidate with unverified status and unmeasured learning. Session-only; no animation rendering, verification or learning evaluation.

## v0.65 — AI Provider Gateway
Local request preparation for OpenAI, Anthropic and Gemini; explicit model, question, context and output token budget. Inspect and export request without credentials; manually import response text as unverified candidate. No network calls, API keys, automatic execution, cost estimates or formal validation. Existing navigation preserved. Provider compatibility pending live integration tests.

## v0.66 Agent-Assisted Exploration
Manual sequential role orchestration, explicit pause/resume/cancel, external response recording and JSON trace. No API calls, autonomous agents or verification. Session only.

## v0.67 — Isolated Lean Execution
Experimental CLI: `node scripts/isolated-lean.mjs IMAGE@sha256:DIGEST candidate.lean report.json`. Requires a trusted local Linux Docker image with Lean on PATH, readable toolchain and any required precompiled libraries. No image supplied. No host Lean fallback. Docker is not a complete security boundary; use a disposable VM for hostile code. No network, read-only root and source mount, nonroot, dropped capabilities, CPU/memory/PID limits, 30s timeout and output cap. Cleanup best effort. Imported reports are untrusted, source hash checked, no formal validity granted: exit zero does not exclude sorry, axioms or metaprogramming. No Docker/Lean available for integration testing. UI uses existing Missions layout.

## v0.68 Evidence Submission
Local submission packages for formalization, correspondence and explanation. Optional isolated report requires exact formalization source. SHA-256 content identity, independent unverified assessment dimensions. No publication, authentication or persistence.

## v0.69 — Contribution Attribution
Local session graph of validated submission packages and self-declared typed relations. Rejects duplicate edges and dependency cycles; replication and challenge are not dependency edges. Export/restore JSON. No authentication, proof of priority or formal verification.

## v0.70 Scientific Reputation
Local descriptive profiles from reconstructed attribution graphs. Unique submissions, contribution categories, external direct reuse, transitive descendants and external author IDs. No ranking, authenticated identity, verified impact or persistent state. Export and recompute on import.

## v0.71 — Collective Research Pilot
Local H7 protocol and three-arm descriptive session registry; candidate evidence reconstruction, declared budgets, export/restore. No causal inference or formal verification.

## v0.72 — Primitive Observation Corpus
Manual open observations anchored to imported correspondence snapshots; one observation per segment, conditions and limits, JSON roundtrip. No taxonomy, formal verification or H2 measurement. Session only.

## v0.73 Operational Segmentation
Manual nested temporal units over v0.72 observations. Strict containment, nonoverlapping siblings, subtree removal, JSON roundtrip. No formal inference extraction; session only.

## v0.74 — Observation Comparison
Pairwise source-linked operational unit inspection, lexical Jaccard and manual correspondence with explicit limits. Session only; no semantic equivalence or automatic clustering.

## v0.75 — Emergent Operation Clustering
Lexical Jaccard threshold graph over leaf units, connected components, singleton retention, source snapshots and recomputed import. Up to 20 packets and 300 distinct leaves. Session only; no semantic equivalence or validated primitives. Existing navigation retained.

## v0.76 — Primitive Candidate Registry
Local candidate registry from reconstructed clustering; explicit hypotheses, conditions, limits, proposed counterexamples and reversible withdrawal. No semantic verification. Export before replacing.

## v0.77 — Operational Semantics
Declarative input/output, transformation, intended relation and limits per active candidate; reconstructs source registry on import. Session only, JSON export. No executable semantics or formal validation.

## v0.78 — Precondition & Effect Model
- Source-linked declarative contracts with preconditions, effects, invariants, proof obligations and counterexample notes. Import/export and reversible removal. No executable checks or formal verification. Session only.

## v0.79 Primitive Composition
Ordered declarative chains, repeatable steps, reorder/remove, textual boundary inspection and preserved proof obligations. No execution or formal compatibility.

## v0.80 — Primitive Coverage Analysis
Imports v0.76 candidate registry or v0.80 report; reversible subset selection, unique unit coverage, overlap, exclusive contribution and uncovered units. Denominator is the deduplicated leaf units of the imported lexical clustering, not all proof steps. No semantic coverage, independent evaluation or H2 verdict. Session-only; export before leaving.

## v0.81 — H2 Experimental Gate
Paired single-label annotations, exact-source discovery exclusion, conservative consensus coverage and Cohen kappa. Threshold proxy: 100 proofs, five declared areas, <=40 selected candidates, >=80% consensus coverage, kappa >=0.6. No scientific verdict, independent review authentication or semantic deduplication. Session only; JSON template and report. No browser or full Vite build tested.

## v0.82 Semantic Animation Engine
Independent shear fixture with stable vertex IDs, reversible scrub and numerical area measurement. H2 report inspection only; no automatic candidate-to-animation mapping, formal validation or Math Explainer runtime integration. Session only.

## v0.83 Interactive Mathematical Instruments
Two independent analytic demonstrators: rotation versus linear path with norm inspection, and ellipse scaling with optional area constraint. Pointer scrubbing and keyboard-accessible range controls; reset. Local numerical evaluation only, no formal certification or Math Explainer integration.

## v0.84 — Discover Mode
Two predefined counting exercises, visual exploration, candidate rules, bounded exact contrast, counterexamples, optional hint, self-authored justification and session JSON export. No general proof checking, learning assessment or Math Explainer integration. Existing navigation retained.

## v0.85 — Proof Reconstruction Challenges
Two fixed rule graphs, premise checks, alternative routes, undo, optional availability hints and JSON export. No Lean certification or learning measurement. Session only.

## v0.86 — H6 Learning Evaluation
Import/export of pseudonymous paired pre/post pilot scores, declared groups, duration and eligibility (unseen, unaided). Descriptive mean gains and between-group difference. External rubric and assignment required; no causal inference or actual participants. Session only. Stage IV implementation closes; H2/H6 scientific gates remain pending.

## v0.87 Structural Mining Foundation
Local lexical index of terminal operational units, source inspection, exact locator duplicate rejection, paginated search and JSON roundtrip. No semantic equivalence or formal verification. Limits: 20 sources, 2000 units.

## v0.88 Operational Fingerprints
Manual candidate labels on indexed terminal units, temporal sequences, coverage and contiguous n-grams (1–5), gaps break patterns, reproducible JSON. No semantic or formal equivalence.

## v0.89 — Sequence Alignment
Global dynamic programming with unit costs, unknown penalty, deterministic traceback, source inspection, paginated columns and JSON reconstruction. Manual labels and temporal order only; no formal equivalence.

## v0.90 Structural Distance
Reference-relative normalized edit cost and total variation over known labels; coverage explicit, empty comparisons null. Session import/export; no semantic equivalence.

## v0.91 — Recurring Subgraphs
Four non-induced directed motifs on pairwise projections of declared hypergraphs. Source provenance, bounded enumeration, import/export. No formal inference or semantic equivalence.

## v0.92 — Structural Motif Registry
Registers one provisional interpretation per detected motif type, reconstructs counts from original hypergraphs, supports withdrawal and JSON exchange. Session only; no semantic or formal validation.

## v0.93 — Anti-Unification Engine
Restricted first-order syntactic anti-unification of Expression IR without binders. Ordered disagreement pairs share metavariables; original expressions and substitutions exported, recomputed on import. No type checking, algebraic normalization or formal validity. Session only.

## v0.94 — Cross-Domain Correspondences
Importa alineaciones, conserva unidades originales, registra interpretaciones y condiciones de coincidencias conocidas entre dominios del corpus. Exportación reconstruida; sin validación formal ni evaluación H3.

## v0.95 — Strategy Extraction
Manual strategy candidates from v0.94 mappings; ordered reversible steps, explicit conditions, invariants, effects and limits. JSON reconstruction retains source evidence. No automated extraction, transfer or formal verification. Session only.

## v0.96 — Strategy Transfer
Importa estrategia v0.95 y documenta transferencia manual a un tercer caso, obligaciones por paso, estados abiertos/plausibles/bloqueados y exportación reconstruible. Sin verificación Lean ni evaluación H5. Cambio de destino reinicia anotaciones.

## v0.97 Mathematical Relevance
Manual six-dimensional relevance profile over v0.96 transfer packets, explicit reasons and limits, reversible assessments and JSON export. No aggregate score, authenticated review, novelty search or formal validation.

## v0.98 — Negative Evidence Atlas
- Import v0.97 relevance or v0.98 atlas, classify declared negative evidence, link to original transfer step or whole experiment, filter, edit, remove and export.
- Mandatory claim, scope, method/budget, result and limits. Recompute counts from validated records.
- Session only; no automatic counterexample checking, exhaustive search verification, spatial Atlas integration or scientific verdict.

## v0.99 — H3 Experimental Gate
Provisional four-criterion review of v0.98 evidence, two declared reviewers, consensus screening, JSON roundtrip. No independent identity verification or scientific verdict.

## v0.101-dev — Foundation Recovery (first increment)
Based on v0.99 supplied archive; v0.100 unavailable. Adds independent TypeScript contracts for projects, extraction sessions, mathematical declarations, provenance, verification and graph geometry. Edges point from prerequisite to dependent. Existing features remain unchanged except version label. Contracts are not runtime validators or a migrated graph engine. No new dependencies. Full Vite build and browser regression remain pending because the supplied archive excludes package.json, tsconfig and installed dependencies.
