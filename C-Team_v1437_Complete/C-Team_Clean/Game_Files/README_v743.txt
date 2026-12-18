THE C-TEAM v743 — CAVES, PORTALS, MIDBOSS VARIETY

Extract the entire ZIP, then open Start_Local_Test.html for all-unlocked testing.
Use Start_Game.html for normal progression. Keep the Game and Media folders together.

CHANGES
- Cave of Wonders now appears twice: the existing third pyramid and the last
  (fifth) pyramid. Each cave has its own cached room and defeat state.
- The second cave contains Aladdin, Iago, and Jafar, each with three hits.
  Aladdin accepts any attack; Iago requires stomps; Jafar requires a special.
  Revisit either cleared cave from either side without respawning its guardians.
- Jafar is also in Supporting Cast. His regular attack uses Gandalf's staff-bolt
  windup, speed, sound, duration, and 2.5-second cooldown. His sprites are WebP.
- A solid wall and matching portals appear before Timon in the first board.
  These portals cross the wall directly to Timon's side, without entering a room.
  Action or Down activates them; the matching portal returns to the approach.
  Both players travel together. An on-screen tutorial explains the route.
- Replaced primitive portal-wall artwork with a generated WebP masonry texture.
  Collision remains at the visible wall rectangle. Trees retain their tree art.
- Removed all added midboss TNT boxes, their falling/arming/explosion behavior,
  and the old midboss barrel requirements. Existing final-boss barrel mechanics
  and barrel artwork are retained.
- Midbosses now mix any-attack, jump-only, special-only, and alternating rules.
  Examples: two Banes use different rules; the three Wonka/Nami rooms vary;
  Santa and Jovie's three rooms differ; Wonder Tweek alternates Jump / Special /
  Jump / Special. Snap alternates Special / Jump / Special. Bubble attacks count
  as special attacks and work in any-attack encounters too. No encounter requires
  carrying a specific character just to produce a bubble.
- Shared hit protection prevents legacy damage paths from bypassing those rules
  or instantly killing a midboss. Native stomp callbacks preserve their hit type;
  a small tolerance recognizes the native bounce before the shared hit check.
  Shields continue to block damage; the label tells players to wait.
- Fred remains four hits. Tweek and Call Girl remain four; most others are three.
- Werewolves now patrol normally between dash attacks and their lanes avoid
  haunted doorways.
- Chuck E. Cheese remains playable and throws three pizza slices. His old still
  was replaced with six generated, transparent WebP walking poses.
- Butters' maximum speed is 3. Pirate Batman's primary range is 1; his existing
  secondary cannon remains separate. Story progression still applies its normal
  upgrades to maximum stats.
- Removed four confirmed obsolete mascot image files and their obsolete drawing
  hooks. See SPRITE_CLEANUP_v743.json. Dynamic legacy sprite packs were retained.
- One supported storyboard per board remains in place; the Coon board's item is
  inside the lair. The sweep found no duplicate active storyboard objects.

VALIDATION
All 24 boards loaded and advanced local simulation without a page error.
Targeted tests exercised two-player tutorial/cave travel, forward and reverse
cave trips with persistent defeats, wrong-attack rejection, physical stomps,
Tweek's four-hit sequence, Chuck's moving pizza volley, Jafar's friendly and
hostile bolts and matching sound, and werewolf patrol movement. No added midboss
TNT or room barrel arrays remained in the 24-board sweep. JavaScript syntax and
HTML script paths were checked. Detailed checks are included as JSON files.
These are targeted local gameplay checks, not a complete campaign playthrough
with every character, controller, and mode.

ARTWORK
See ARTWORK_v743.txt for generated artwork prompts and the Jafar sprite credit.
