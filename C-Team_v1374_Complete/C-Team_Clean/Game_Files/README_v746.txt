THE C-TEAM — v746 — QUALITY OF LIFE / ENCOUNTERS

Extract into a fresh folder. Open Start_Local_Test.html for all-unlocked testing or Start_Game.html for normal progression. Do not combine files from older versions.

Pizza Panic: forced grease/conveyor movement removed. Grease is a flush, visible ground strip and remains a contact hazard. Retired pizza character uses his original four walking frames. Xena and Evil-Lyn are special-only minibosses (bubble attacks count). Evil-Lyn fires Jafar-style magic, bursts into Harry’s pizza monster, rushes forward, and returns to normal. Her cropped WebP sprites contain four walking poses and one staff pose; the crouch pose is excluded. The staff frame anchors to her body rather than its full image width.

Boxes: WebP C-emblem mystery boxes, ordinary bricks, and dull used boxes. Hidden rewards shuffle each run: two hearts, one Morph Up emoji, and two coin boxes per board; Office Hours has one of each. The C emblem pulses; a hit box bounces and becomes dull. Hearts only come from C boxes. Upward swept collisions support both players and dispense one reward per box. Boxes have head-bump clearance above existing surfaces. Swamp boxes remain above logs. Coins and regular enemies are cleared from brick portal dividers.

Rooms: Psyduck’s portal enters Bobby Hill’s living room with Bobby Hill and Michael Jordan. The background was revised to make furniture smaller relative to the normal character sizes. Springfield has Bartman and Lisa outdoors, Brian and Stewie in a compact fixed-camera living room. Bartman’s missing projectile drawing function is fixed. The crypt adds two Boo ghosts: they freeze in place when either player faces them, and approach when unobserved. Defeat them along with the minibosses to leave.

Cast: Mr. Potato Head draws with his feet on the floor. He and Rex join Supporting Cast, along with Evil-Lyn, Nightcrawler and Jubilee. Sentinel Factory’s giant fallback Goombas are replaced with alternating Nightcrawler and Jubilee patrols. Nightcrawler teleports to attack and returns, using Riddler’s magic sound. Jubilee fires Maggie-style stun shots. Solo Wolverine uses his existing walk/claw frames without Deadpool.

Timed encounters: the first accepted hit starts a 15-second countdown. Land all three hits before time expires; timeout restores three hits and waits for a new first hit. Pause and portal transitions suspend the countdown. One miniboss from Sentinel Factory onward uses this rule, except levels 20 and 21. Selected final bosses in Sentinel Factory, Springfield and Mordor also use it. Existing attack-type restrictions remain. The first-level tutorial explains the rule.

Storyboards: exactly one collectible per board remains, on the existing planned platform placements. The 26 tiny thumbnail images together use only 21,440 bytes. Replacing them with a common pickup would save very little, and each level’s full artwork is still needed for the gallery, so the distinct thumbnails remain.

Orko/Battle Cat was optional and would require new combined artwork and animation; it is left out of this debugging pass.

Validation: PLAYTEST_v746.json covers 24 board loads/renders, 118 mystery-box head hits, Supporting Cast actions, timed damage, special-only damage and two-player forward/return portal trips. Progression gates were isolated for the individual box collision checks; Kansas/Oz state matched each box side. FINAL_CHECKS_v746.json covers collected rewards, current ghost behavior, final boss health and Bartman’s active projectile. These are automated targeted gameplay tests, not a human completion of the full campaign.

All new image files are WebP. Historical validation files refer to their named earlier versions.
