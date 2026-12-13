THE C-TEAM — v750 — MOVEMENT / CAVES / STOMP POLISH

Extract into a fresh folder. Open Start_Local_Test.html for all-unlocked testing or Start_Game.html for normal progression. Do not combine files from older versions.

Buzz Bee: grounded artwork, no hovering or idle auto-cycle. Four poses advance with movement distance. Action throws three honey pots with the existing Riddler sound. Shared attack IDs keep a single volley from taking multiple miniboss hits at once.

Casper: no idle auto-cycle. Floating poses advance while moving; the four flight poses animate during his dash. Dash uses the existing native dash sound. In the crypt he now walks/patrols left and right normally, remains near the ground, and does not freeze when watched. Casper takes stomps, specials or bubbles. His collision height matches the top of his artwork. He keeps three hits. The crypt stays locked while any encounter enemy, including Casper, remains alive.

Apocalypse: larger 150-pixel field and matching damage bounds, with a visible circular boundary. The six-second field allows movement and turning throughout its duration. Recharge rating is two stars; base Action cooldown is 8.5 seconds. Skeletor's base Jump is four stars; Shredder's base Speed is four stars. Current progression penalties/upgrades still apply to displayed gameplay ratings.

Stomps: accepted stomps on surviving minibosses now trigger a pronounced sideways recoil, about 160 pixels when the room has space. Near a boundary the direction reverses. The movement shifts the patrol lane and cancels the old attack position where applicable, so a player must reposition for another stomp instead of repeatedly hovering over one location. This covers Casper, Fred and other shared miniboss encounters, plus detected native final-boss stomps.

Cave of Wonders: both caves now have three fixed, always-solid visible platforms instead of the moving lifts that could drop away. Their tops are 100, 155 and 100 pixels above the floor. The second cave adds a brief Mordor-style lava rise every ten seconds: fast rise, a short high phase, then a fast 0.35-second recession. The platforms remain above the high lava. The first cave has no new lava hazard. Pausing and transitions suspend the room timer.

Haunted Hollow: removes the old outdoor ghost-emoji/environmental Boo layer and makes platform solidity explicit. The two existing Boo enemies in the crypt remain. A visible vertical lift is added immediately to the right of the first upper platform. It carries players from near the ground toward the platform's height.

Shredder hurt sound: removed the historical duplicate hooks that could replay his grunt even on rejected/invulnerable collisions. Native accepted damage now routes through one debounced Shredder clip. Eight repeated contact checks in the test play the clip once. Only one Shredder hurt recording was found, so no new voice recordings or artificial pitch variants were added.

Optional Borat sound: no identifiable Borat / Very nice clip or trigger was found in the active code, decoded legacy patch queue, or available tagged audio. The storyboard sound is left unchanged.

Validation: QUICK_v750.json checks idle/moving animation frames, three honey pots, Apocalypse's turning/cooldown and base stats. PLAYTEST_v750.json checks the Haunted Hollow rider lift, an actual physical Casper stomp and sideways movement, Fred health/recoil, landing on all three platforms in both caves, lava at 10.4 and 20.4 seconds and its recession, Shredder's accepted-damage sound count, and 24 board loads/renders. FINAL_CHECKS_v750.json checks two-player stomp damage, locked/cleared crypt return travel, and pause behavior. No runtime errors in these targeted automated checks. This is not a human completion of the full campaign.

No new images or audio files were added. Existing transparent WebP artwork remains in use. Historical README/art/test documents describe their named versions and are superseded by the changes above.
