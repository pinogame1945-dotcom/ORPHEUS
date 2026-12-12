# Production camera and anchor controls

Optional per-utterance camera: `"camera":{"shot":"CLOSE_UP","target":"right"}`. The shot lasts for that utterance and its following gap. A line without a camera returns to wide framing. WIDE, TWO_SHOT, FULL, MEDIUM, BUST, CLOSE_UP, EXTREME_CLOSE_UP are supported. Explicit focus (normalized x/y) and scale may override the preset. OBJECT is available in the low-level plan with a layer ID. Camera affects world layers but not compiled captions or `screenSpace:true` layers; screen effects remain in screen coordinates. Captions continue to use their existing timing.

Scene actor `anchors` can override HEAD/FACE/MOUTH/HAND/BODY/FEET with normalized x/y in the unflipped contained portrait. Scene prop `anchor:"HEAD"` interprets x/y as offsets from that point and width/height as fractions of the displayed portrait. Low-level attached props can also use it. Existing attachments without anchor preserve behavior. Body points are estimates, not detected anatomy; calibrate per cast/pose when required. Camera does not guarantee ideal composition or add a quality gate.

Cast cache is local-only and keyed by pinned archive hash, exact requested role set, code and library versions. It checks image hashes and regenerates corrupt entries. A different set of roles regenerates to keep the shared crop stable. Set ORPHEUS_DISABLE_CAST_CACHE=1 to bypass. No raw artwork cache is uploaded to public Actions.

This change does not implement true per-scene differential rendering or cross-run private asset caching.
