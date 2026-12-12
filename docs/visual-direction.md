# VISUAL DIRECTION v0.19.1

Keep the logical 1920×1080 canvas and 30 fps. previewStage defaults to 1280×720; use --profile=draft for 960×540, --profile=review for 1600×900 or --profile=final for 1920×1080. diffPreview accepts the corresponding --mode values. Final render/verify remains 1080p. Existing numeric scales remain available.

## Framing
New opt-in layout presets: DIALOGUE_WAIST, DIALOGUE_BUST, EVIDENCE_WIDE (wide upper graphic, small cropped guides below), EXPLAIN_FULL, CHAPTER_CARD. Old layout geometry is unchanged. Actors accept framing: FULL_BODY, WAIST_UP, BUST_UP, SMALL_GUIDE. Crop uses prepared PSD dimensions when available; static actors without size metadata use a 0.58 ratio estimate. This is geometric framing, not anatomical detection. Explicit box defines the center and top of the crop. Full-body shadow:true draws a soft layered ellipse; enterFrames/exitFrames animate fade and vertical movement. Shadows are fixed to the floor, not the moving actor.

## Chapter card
Use layout CHAPTER_CARD, narrator, chapter:{number,title,kicker?,subtitle?,accent?}, normal dialogue (caption:CLEAR_ALL if not needed). Built-in dark panels, accent rule, separate title hierarchy and fade/slide. Duration follows the speech and gap; it does not automatically add silence.

## Captions
Both estimated JS and measured Python text paths avoid automatic forbidden line starts/ends where width allows. Prefer nearby punctuation/particle breaks when remaining text fits; explicit newlines are retained. This is heuristic, not full morphological analysis. Impossible narrow widths may still produce a QA warning or overflow rejection. All original text and per-glyph color are preserved.

## Boundaries
These engine additions do not change chapter01 V1 or previous demo scripts. Actual first-chapter editorial changes, graph redesign and material animation remain separate. Full render and manual visual review are needed to judge appearance.

## Editorial charts
Opt-in chart style:"editorial" uses a wider viewBox with larger labels. Each value can specify color. Bar revealFrames (0–180) animates the growth in sequence; exact data labels appear only when a bar has nearly finished, and final geometry uses the original value. Existing classic charts remain available; duplicate leading 出典： is removed in display. Use with EVIDENCE_WIDE or EXPLAIN_FULL.
