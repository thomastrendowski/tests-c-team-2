THE C-TEAM v744 — FINAL CAVE LINEUPS AND SUPPORTING CAST

Extract everything, then open Start_Local_Test.html for all-unlocked testing.
Start_Game.html uses normal progression. Keep Game and Media together.

FINAL CAVE LINEUPS
- First Cave of Wonders (third pyramid): Homeless Jafar and Iago.
- Second Cave of Wonders (last/fifth pyramid): Homeless Jafar, Iago, and Aladdin
  on his magic carpet.
- Each takes three hits. Iago requires jumping; Homeless Jafar and Aladdin accept
  any attack. Portals unlock after the room is cleared. Both players travel
  together. Revisit either cleared cave from either side without respawns.
- Each cave has its own midboss cue and room-clear sound event.

SUPPORTING CAST
- Homeless Jafar: generated ragged traveler artwork with four walking poses,
  an airborne/recoil pose, and a separate full-length staff-casting pose.
  Action uses the shared Gandalf/Jafar staff-bolt logic and sound. Bolts emerge
  from the walking stick tip. All new frames are transparent WebP.
- The Thing: the existing green creature from Psyduck's swamp, with five native
  walking frames converted to lossless transparent WebP. Action is a close claw
  swipe; Extra Power uses the existing Supporting Cast ground pound.
- The floating Genie sprite request was rejected by the image tool, so this
  build uses the requested walking-stick fallback. No Genie or monkey was added.
- The earlier Jafar remains available in Supporting Cast, but is not in either
  cave. The recent created characters checked in the roster (Meeko, Megazord,
  Pooh, Xena, Ghostbusters, Dixie, Tweek, Call Girl, Timon, Chuck) were already
  playable and were retained.

COMPACTION
- Every new game image is WebP. The new artwork totals about 97 KB.
- Removed ten obsolete controls files after checking HTML and JavaScript
  references. Only the current controls entrypoint ships.
- Kept live legacy monster sprites and dynamic asset packs. The old green swamp
  sheet is still needed by enemies; The Thing reuses its animation design.
- The previous build already removed obsolete pizza mascot/Chuck images. Existing
  embedded artwork is already largely compressed WebP and shared. Avoided a new
  loader just to deduplicate approximately 5 KB of small image literals.
- The ZIP uses maximum lossless compression. See CLEANUP_v744.json.

TESTING
See PLAYTEST_v744.json and BOARD_SWEEP_v744.json for the final results.
The 24 boards loaded and advanced simulation without a page error. Supporting
Cast movement, live-encounter attack damage, WebP loading, cave lineups, exits,
and retained defeat state were checked. Targeted local checks do not replace a
full campaign playthrough with every character and controller.

The earlier fixes remain: reversible first-level portal tutorial, textured brick
walls, no added midboss TNT, varied midboss hit rules, one supported storyboard
per board, Fred at four hits, Butters maximum speed 3, Pirate Batman primary
range 1, Chuck's six-frame walking cycle and pizza volley, and werewolf patrols.
