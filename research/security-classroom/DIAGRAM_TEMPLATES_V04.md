# Classroom diagram template catalog v0.4
Baseline: CSF01 v0.7 / preview commit df67c8abd17f8a2b6208acd60dcca39c16e0a6c8. Board is 1020×528, header below y=76, diagram safe area x90–930/y120–450, footer y464–520. Existing lesson design and dialogue remain unchanged. Board-specific geometry complements, not replaces, general scene layout presets in src/layouts.mjs.
| ID | Diagram pattern | CSF01 mapping | Implementation status |
|---|---|---|---|
| TERM_CARD | Terminology, definition, objective | FIG-01-001, T01-01 | Existing local renderer; extraction pending |
| COMPARISON_TABLE | Column/row comparisons | FIG-01-002 | Shared tableLayout integrated |
| HUB_RELATION | Nondirectional central relationship | FIG-01-003 | Existing renderer; generalization pending |
| CATEGORY_GRID | Equal category cards | FIG-01-004 | Existing renderer; extraction pending |
| PURPOSE_TREE | Mission → business → resources | FIG-01-005 | Existing renderer; anchored migration pending |
| STAKEHOLDER_MAP | Center + left/right groups | FIG-01-006 | Shared relationMap/verticalStack/connect integrated |
| REQUIREMENT_TABLE | Requirements and management registers | FIG-01-007, FIG-01-008, FIG-01-006 expectations | Shared tableLayout integrated |
| DEPENDENCY_MAP | Providers → company → recipients | FIG-01-009, FIG-01-010 | Existing renderer; anchored migration pending |
| SUMMARY_LIST | Code + takeaway rows | FIG-01-011 | Existing renderer; extraction pending |
| DATA_CHART | Bar/line charts | future quantitative lessons | Existing src/charts.mjs; classroom adapter pending |
| PROCESS_FLOW | Steps/branch/feedback | future CSIRT, response, recovery | Existing graph path and flow modules; classroom adapter pending |
| NETWORK_MAP | Communications, controls, packet movement | future protection/detection | Existing graph paths/followers; classroom adapter pending |

Rules: headings share baseline and must not overlap heading underline. Columns center on a shared vertical center, using reserved final slots; new nodes do not rearrange earlier nodes. Connections derive endpoints from card bounds and reveal transforms, not handwritten center coordinates; existing graph pathGeometry/partialPath is reused. Use no arrows for mere association. Table dimensions are checked before rendering; cell text is still manually wrapped and requires visual verification. No source strip. Geometry QA tests verify bounds, overlaps and endpoints; image-level review is still required. This change only migrates stakeholder map and table geometry; do not claim remaining diagrams are automatically corrected.
