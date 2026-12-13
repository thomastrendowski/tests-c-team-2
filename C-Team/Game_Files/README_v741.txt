C-Team v741 — encounter and portal debugging build

Extract the ZIP completely, then open Start_Local_Test.html.

Changes:
- Michael Jordan removed from Egypt pyramid midbosses. Fred is 4/4 and accepts stomps and attacks.
- Shared midboss damage transaction: one HP per accepted hit, cooldown, defeat handling, and slide knockback. Typical midbosses have 3 HP; Fred, Wonder Tweek and Call Girl have 4.
- Tweek uses JUMP > SPECIAL > TNT > ANY ATTACK, with an on-screen next-action cue. Other encounters accept normal attack options and offer TNT.
- Jungle trees are sequential at approximately one-third and two-thirds of the board. Each entrance blocks passage and uses a separate fixed-camera room; exit uses Stewie's portal.
- Cottage, Coon's Lair, bedroom and crypt use compact one-screen portal rooms with a continuous floor and no inherited outdoor collision platforms.
- Visible brick walls between portal pairs in Coon and Friends, bedroom, cottage and Haunted Hollow. Main board music continues in these rooms; cave passages retain cave music.
- Cottage bosses are Bobby Hill and Michael Jordan. Jordan's Morph Up unlock level is Dazed and Confused.
- Coon's Lair contains Wonder Tweek and Call Girl; Professor Timothy removed from this room. Mint-Berry Crunch patrols outside.
- Poison-ground actors and low pickups are anchored to platforms; Zoidberg and Patrick removed from that board's regular enemy population.
- Springfield and crypt transition crashes fixed (undefined jungle variables removed).
- Pizza monster's old hut mascot walk renderer replaced with a two-frame WebP monster walk cycle.

ARTWORK LIMITATION:
The image-generation service failed twice with an unsupported-parameter error. The included pizza WebP uses the existing pizza-creature artwork, not a newly generated Pizza the Hutt likeness. Two selected frames replace the active old hut-mascot walk animation. The original embedded asset data is retained for compatibility with unrelated legacy effects.

Validation:
JavaScript syntax check; headless local-file builds and short runtime/draw smoke checks for all 24 boards; focused room/health/phase checks; portal-transition checks. These are targeted checks, not complete end-to-end playthroughs. See VALIDATION_v741.json, RUNTIME_v741.json, ALL_LEVELS_v741.json and TRANSITIONS_v741.json.
