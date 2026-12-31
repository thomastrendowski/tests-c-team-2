THE C-TEAM v868

Extract the entire ZIP into a NEW folder. Open Start_Game.html to play normally,
or Start_Local_Test.html for the all-unlocked local testing version.
Keep the Game_Files folder alongside those launchers.

v868 changes
- Removed the Misfit Toys jelly-gun spawners, collision handlers and projectiles.
- Removed the snowstorm movement slowdown. Added snow at the collision floor.
- Lowered ordinary Rudolph walking art and Abominable Snowman art slightly.
  Rudolph's flying/dash movement is retained.
- Re-cropped Christmas Vader's four walking poses from the corrected sheet.
- Walter's firing pose now keeps the direction chosen for that attack.
- Added ground Christmas Walter and Vader in the gap between houses 2 and 3.
- Santa and the workshop bosses accept any attack, including actual stomps.
  Removed hidden ordinary-enemy duplicates from the workshops.
- Moved the last workshop's platform and heart block before its entrance.
- Added Jack Skellington and Clarice patrols before, between and after houses.
  Both are also Supporting Cast. Jack throws short-range exploding pumpkins and
  holds his casting pose until the explosion; his special is a dash.
  Jack has five-star stats and five special charges, except two-star range.
  Clarice walks and dashes.
- Added Harry and Marv as separate patrolling enemies. As Supporting Cast,
  they share one Sticky Bandits team slot. Use the existing Duo Switch control
  (default J for player 1, N for player 2, or the configured controller button).
  Swapping preserves health, cooldown and special charges.
  Their primary attack is a dash; their special is a ground pound.
- Replaced Haunted Hollow, Bikini Bottom and Misfit Toys music with the three
  supplied songs. The old audio files and code references were removed.
- All 28 new cropped images are transparent WebP, stored once in the image pack.

Retains v867 updates
- Clean Jubilee firing crop and replacement Juggernaut walk/ground-pound art
  across enemy, Supporting Cast and Mystique summon paths.
- Sentinel Factory Goomba cleanup, Jubilee replacing Kool-Aid Man, and Mega Man
  joining the Cyclops/Wolverine room with any-attack damage rules.
- Christmas Walter/Vader platform enemies and Supporting Cast powers/sounds.
- Ground-enemy spacing improvements in Mordor, Sentinel Factory and Misfit Toys.
- Compact local-safe WebP asset pack without redundant physical image copies.

Verification
JavaScript syntax, cropped image review, launcher paths, removed audio assets,
Santa's actual stomp collisions in all three houses, twelve workshop damage
transactions, new Supporting Cast attacks/specials, Sticky Bandits shared
account/cooldown, enemy dash/pound, normal snow movement and five changed-level
build/update/draw paths passed automated checks.
Engine checks use a simulated DOM/canvas/audio environment. They do not replace
a full browser playthrough or a listening check of the supplied songs.
