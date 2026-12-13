# The C-Team v849: Round 3 changes and validation

Updated from the supplied **v848 Clean** archive. The original ZIP remains unchanged. Open **Start_Game.html** after extracting the entire updated ZIP. **Start_Local_Test.html** remains available for testing.

The 13 requested changes are implemented. Automated checks below cover targeted behavior; they do not certify a complete human playthrough of every campaign encounter.

## Changes

All gameplay changes are in `Game_Files/Game/js/cteam-v664.js`. The five existing HTML entry points use its v849 cache version.

| # | Change | Implementation and validation |
|---|---|---|
| 1 | Shared unlock labels | Character selection and profile metadata use a shared level-only formatter. Forrest displays **Level 1**. Actual Forrest placement and progression remain in The Pride Lands. Other labels derive from current progression keys; no mismatched level titles. |
| 2 | Compact unlock cards | Reworked the existing `showNext` card, with a 96-pixel left portrait, heading beside it, compact stats/copy and Continue. Visually reviewed at 1280×800 and 800×600. Willie fit without internal scrolling. Exceptional overflow retains a safe scroll fallback. |
| 3 | Correct Morph Up portraits | Each award creates its own initially blank image node. Its source comes only from that award, with the named portrait registry as fallback. The cycling preview renderer is no longer used for unlock cards. Consecutive Thanos, Iron Man and Leroy cards each loaded one correct portrait. |
| 4 | Repeated-work and cleanup fixes | Removed the full roster-unlock scan from every frame; scans run on successful progression saves. Portal-zone calculations are cached per simulation time, level and route. Ground-surface scans share a per-frame pool. Diagnostic event histories are bounded. No new simulation loop, interval or per-frame image construction was added. |
| 5 | Morph Up damage audit | Thanos/Bride boss hits now use `__CT639__.bossHit`, preserving TNT, shield, forcefield and special-only defenses rather than directly assigning protected boss HP. Tested all 42 Morph Ups through equip, F, Extra Power, reversion and cleanup. Targeted follow-ups resolved position/timing-dependent smoke-test misses. Damage was observed in 40 F configurations and 41 Extra Power configurations; contextual exceptions are listed below. |
| 6 | Shared walking-enemy landing | Added shared falling and landing integration for unsupported walkers, including release from captured/status effects. Old platform attachments are detached. Terrain, solid and moving platform surfaces are considered; intentional flyers, swimming, controlled actors and scripted aerial phases are excluded. The real Timon survived a Thanos lift (3 HP to 2 HP), landed and resumed simulation. Four staged walking cases also landed, including on an elevated platform. |
| 7 | Cooldown after ability end | Moved and extended the existing shared cooldown wrapper so it observes newer action handlers as well as legacy ones. It recognizes transformations, multi-stage actions and active Thanos captures, preserves per-form recharge, and updates the HUD. Extra Power charges retain their separate use system. Butters stayed Active during transformation, then began the full existing 12-second recharge in the tested upgrade state. |
| 8 | One Boss Battles guide | The normal tutorial retains one generic Boss Battles card directing players to the live HUD. Removed the automatic pre-fight Pride Lands overlay trigger and the old overlay resources and appended NYC-specific guide text. Final browser inspection found one general guide entry and no old boss modal. Live encounter rules remain intact. |
| 9 | Rewards after successful completion | `award` now records encounter flags in a per-attempt Set without saving ownership. Successful level completion commits those flags once and presents the existing sequential queue. Restarting clears uncommitted rewards. Verified Forrest remained locked and no card appeared during play, restart discarded the pending award, and completion saved and displayed it. Crash's encounter flag follows the same rule. Temporary pickups remain immediate. |
| 10 | Joker platform bounds | Ground-restricted Gotham room bosses derive patrol limits from their actual floor platform and body width. Joker's tested body bounds were x=2462 through x=2898. He stayed inside them over 480 simulation steps and three gift cycles. Standard damage defeated him normally. |
| 11 | Enemy audio visibility | Enemy source context now travels through existing audio helpers and delayed callbacks. Playback checks camera visibility centrally; tracked enemy loops stop when off-screen or on rebuild. Visible Joker explosions use the impact's location. Background music and UI flow remain separate, and original off-camera AI/simulation guards are preserved. Browser media-state checks confirmed off-camera playback was suppressed and an active loop stopped after leaving view. |
| 12 | First rising Gotham step removed | Removed only `[2070,60,150]` from the first Gotham boss approach's authoritative geometry. The ascending steps at x=2260 and x=2450 remain; the two descending steps remain. No rendered or collision object is created for the removed step, and geometry restoration cannot reintroduce it. Joker's central arena deck remains. |
| 13 | Shared modern Poison Ivy | The Gotham `ivy611` renderer uses Harley's already loaded `__CT676__.art.ivy0` through `ivy3`. No second artwork copy or new image load is needed. Browser checks confirmed all four references point to those exact shared frames. Ivy's AI and attacks remain unchanged. |

## Validation results

- JavaScript syntax check passed for the changed game script. HTML entry points retain their original structure and use the revised cache version.
- **24 of 24 levels** built, completed their asset preparation, and rendered in the final release smoke test with **no JavaScript page errors**.
- **80 playables and 42 Morph Ups** remain. Leroy remains a Morph Up.
- **42 of 42 Morph Ups** equipped and ran their scripted F/Extra/revert smoke scenarios without JavaScript errors. Checked capture, Thanos shot/wave and shared-action collections returned to zero after cleanup.
- The main-loop start counter remained **1**.
- Thanos projectile, lift, burst and landing shockwave produced regular-enemy damage in the exercised scenarios. The real Timon lift test preserved the surviving enemy and returned him to the ground.
- Protected-boss checks rejected damage to TNT-only, forcefield and shielded targets. The same damage pipeline removed one HP from an eligible unshielded boss. Joker was defeated through the normal damage API.
- Existing save version **553** was preserved across reload, including a completed level, Forrest's earned flag, collected story art and Leroy's Morph Up favorite.
- A headless simulation-plus-render sample measured a median **29.3 ms before** and **30.3 ms after five Morph Up cycles**, with p95 values of 37.5 and 37.9 ms. This was a loaded software-rendering test environment, not a desktop FPS promise. The measured collections showed no progressive accumulation. Physical-device smoothness still needs playtesting.

Full machine-readable observations are in `ROUND_3_VALIDATION.json` in the ZIP. The initial smoke fixture sometimes placed enemies behind a dashing character or below a platform. Follow-ups repositioned the actor/targets and allowed Mega Man's real audio-timed charge to finish before judging damage.

### Acceptance status

PASS below means the stated automated or targeted check passed, not that every campaign variation was manually played.

| Item | Result |
|---|---|
| 1 | PASS: shared label metadata and Forrest Level 1. |
| 2 | PASS: compact Willie popup, two reviewed viewport sizes. |
| 3 | PASS: three consecutive correctly loaded Morph Up portraits. |
| 4 | PARTIAL: repeated-work fixes and cleanup/profile checks passed; target-computer smoothness unverified. |
| 5 | PARTIAL: 42 attack smoke checks passed, with damage observed as reported; the three contextual move configurations remain unverified. |
| 6 | PASS, targeted: real Timon and staged ground/platform landing cases; every enemy/terrain combination unverified. |
| 7 | PASS, targeted: Butters transformation and full post-end recharge; every ability timing variation unverified. |
| 8 | PASS: one guide entry; retired modal absent. |
| 9 | PASS: mid-level suppression, commit, restart discard and saved ownership. Full campaign award combinations unverified. |
| 10 | PASS: bounded Joker cycles and normal defeat. |
| 11 | PARTIAL: central visibility/playback and loop-stop checks passed; subjective listening across all boards unverified. |
| 12 | PASS: exact step removed from authoritative geometry; remaining steps retained. Full route traversal unverified. |
| 13 | PASS: shared modern Ivy frame references; full human animation review unverified. |

## Asset cleanup report

- **No original artwork, audio, video or other game asset file was deleted, duplicated or changed.** Every original asset remains byte-identical to v848.
- Shared Ivy frames are reused by reference. No new art, audio or portrait files were added.
- The old logical assets `assets/gotham_ivy_run0.png` through `gotham_ivy_run4.png` were **retained**. `V408_IVY`, legacy helper render paths and their suppression/fallback logic still reference them. Removing those files or their registry data without a broader, separately verified retirement would be unsafe.
- Removed obsolete boss-guide DOM/text code and the single specified Gotham step. There is no separate boss-guide art file to delete.

## Limits and remaining playtesting

- This is a tested update for further playtesting, not a certified full-campaign completion. The automated pass built and rendered every board, but did not manually traverse every route, collectible and boss wave with every character or controller.
- The simple damage fixture did not establish damage for **Frodo's cloak F**, **Randall's interaction-dependent F**, or **McFly/DeLorean's Extra Power**. Those retained authored moves need their intended support/interaction sequence checked manually; no generic damage was added to them to manufacture a test pass.
- Full human checks remain for gamepad navigation through multiple queued awards, all special/boss pairings, every moving-platform edge case, perceived audio quality and frame smoothness on the target computer.
- Original save keys and progression conditions are retained. Browsers can scope local-file saves by location, so keep the existing folder/browser setup when comparing progress.

## Size comparison

Original ZIP: 373,786,615 bytes.

Original project files: 449,347,312 bytes. Updated game files before reports: 449,409,898 bytes. Exact final ZIP size is recorded in the accompanying change report.

The gameplay source grew by about 53 KB before compression. There are no new media assets. The remaining size difference comes from source changes, compression and the included change/validation reports.
