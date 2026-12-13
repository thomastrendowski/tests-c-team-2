THE C-TEAM v745 — HOMELESS JAFAR WALKING REBUILD

Extract the entire ZIP, then open Start_Local_Test.html for all-unlocked testing.
Start_Game.html uses normal progression.

- Replaced every v744 Homeless Jafar image with a newly generated set:
  four side-view walking frames and ONE attack frame with the stick extended.
- All five new images are transparent WebP, under Game/assets/v745/.
- Walking uses the requested Leo-style contact / crossed passing / opposite
  contact / opposite passing sequence. Frames advance with distance traveled.
  They stop when he stops, and do not auto-cycle during the attack or in midair.
- Idle and air movement reuse the first walking frame; no extra recoil, floating,
  or airborne image remains. Attack holds the single stick-out image.
- Per-frame foot measurements replace the old hard-coded vertical offsets.
  Foot alignment is measured independently from the longer walking stick.
  Drawing has no bob or rotation. Character height stays consistent across poses.
- The staff bolt emerges from the new stick tip. Enemy patrols face their travel
  direction; casting faces the target.
- Changes apply to playable Supporting Cast and both cave enemies. Saved character
  keys, attacks, sounds, hit rules, controls, and final cave lineups are retained:
  first cave: Homeless Jafar + Iago; second: add Aladdin.
- All six old v744 traveler WebPs are excluded from this package. The Thing's
  v744 assets remain in use.

Targeted local checks: idle/stopped animation, all four walking frames, one attack
pose, per-frame ground alignment, live cave-enemy damage, and portal regression.
See PLAYTEST_v745.json. This was not a new full-campaign playthrough.
