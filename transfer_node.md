# Canonical alignment boundary

Canonical: T000125-alternative-uses-task after stable build and one-round plot. H is source-only and uses the actual origin/main shared psyflow-web runtime at E:/Taskbeacon/psyflow-web-rng116-publish.

| Aspect | Required parity | Implementation |
|---|---|---|
| Objects | brick,tin_can,towel,Chinese names | Identical YAML |
| Schedule | One balanced shuffled set,seed125031 | Built-in BlockUnit; web block.seed explicitly matches Python explicit seed |
| Phases | ready→generation→saved | Same StimUnit/TrialBuilder labels |
| Response | Fixed120s text buffer;Return never ends window | Native capture_response / web captureResponse,terminate false |
| Editor reset | Blank text/caret each object | Native rebuild/browser fresh DOM input |
| Final text | Preserve full string,including repeats,blank,incomplete | generation_response_text |
| Scores | Four null fields,pending_human_review | Same pure segmentation/pending semantics |
| Coding | Two anonymous independent raters and adjudication | Unchanged offline Python stdlib utility shipped in both |
| Reduced data | One object trial per row | ready,generation,saved prefixed fields |
| Markers |20onset,21conditional no-Return timeout,30saved | Software events;no physical calibration |

Intentional differences: browser text field is a horizontally scrolling single-line input; native textbox wraps and Return may insert newline. Semicolons are the portable delimiter taught in both. Browser exported Return may be normalized to Enter; it is an editing event,not a creativity score. Browser controls fullscreen/cursor/abort/export through shared runner. No microphone,EEG,per-idea RT or hardware timing. Native requires PsyFlow43e52fb Unicode fix. Browser Unicode fill/type verifies committed text,not operating-system IME composition. No preview protocol changes in shipped YAML.
