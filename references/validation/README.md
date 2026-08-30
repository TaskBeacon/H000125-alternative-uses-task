# Validation evidence

All participant text and rater fixtures here are synthetic software test data.

Actual validation runtime: E:/Taskbeacon/psyflow-web-rng116-publish,origin/main62effb06c5a7a0f6b7bef7bb92ba7f8b1fd016ee. No changes to shared web source. scoped_config.json was executed as E:/Taskbeacon/tmp/aut125-tsconfig.json; paths are relative to that location and explicitly target the origin-based runtime. vitest_config.mjs is an archived machine-specific validation config,not a task app shell.

scoped_typecheck.log empty means exit0. production_build.log is an actual Vite production build. scoped_runtime_parity_tests.log:16pass across5files,including4AUT tests of compiled plans/finalizers,YAML and Python semantics. coding_tests.log:6 independent coding tests pass. parity_initial_failure.log retains initial incorrect test import of unexported createFinalizeHelpers; the final test supplies the documented finalizer-helper interface directly and uses portable repository paths.

runtime_tests.log is the **full** repository test run:156pass,2baseline failures in authoring-guard for unrelated H000097 node_modules and H000113 trial_per_block mismatch. global_typecheck.log records pre-existing H000076 unsupported direction property and H task tests unable to resolve vitest. Neither global check is represented as green. Current task and actual runtime dependency scope passes; unrelated task files remain unchanged.

Browser instruction and typed images are actual viewport captures from production preview4176. The completed full-protocol run used all3objects and120s each, with synthetic typed Chinese text, an empty object, repeats and an unfinished final segment. browser_reduced.json, browser_reduced.csv and browser_raw.jsonl are the actual downloaded files; browser_validation.json records their exact-text and canonical pending-score parity,11raw/3reduced rows, and measured windows120.0004/120.0014/120.0004seconds. Return did not end generation early. All four metrics stayed null; the offline coding utility rejects unreviewed forms. Browser Unicode committed text is tested; OS IME composition is not claimed. browser_console.json has no warning/error entries.

The browser download-event observer timed out despite successful UI downloads. Exact files were recovered from C:/Users/frued/Downloads and validated; no export was synthesized and no repeated session was substituted. Raw response text is nested under extra_data; the validation script was corrected to use that actual export schema.
