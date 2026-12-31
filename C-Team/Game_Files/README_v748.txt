THE C-TEAM — v748 — ANIMATION / ENCOUNTER POLISH

Extract into a fresh folder. Open Start_Local_Test.html for all-unlocked testing or Start_Game.html for normal progression. Do not combine files from older versions.

SPRITES: Removed trapped white background areas between Iceman's limbs, Nightcrawler's boots/armpit, and Apocalypse's limbs/tubing. Intentional white gloves, boots and armor highlights remain. Fixed images stay transparent lossless WebP and use a refreshed image-cache query. Recent walking cycles run at half their previous rate: the four factory X-Men, Evil-Lyn/Mr. Potato Head/Rex, Homeless Jafar, Chuck E. Cheese and the swamp creature. Movement speed and attack timing are unchanged. The Thing is renamed Creature from the Black Lagoon throughout the current Supporting Cast entry.

BUZZ BEE: New transparent WebP art, four hovering poses plus one honey-pot throwing pose. Buzz Bee is playable through Supporting Cast. He hovers slightly above the ground and continuously cycles his four hovering frames even when idle, like Hobgoblin. Action throws a honey pot with Riddler's magic sound. In Smooth Criminal Cereal Factory he joins Snap as a three-hit miniboss defeated by stomps. His room uses the same authoritative collision and damage rules as the other minibosses. Only one Toucan Sam runner exists on the board, preventing the old bird clustering.

CRYPT: King Boo joins Peter Venkman and Ray Stantz, plus the existing two Boo ghosts. King Boo has three hits and accepts specials/bubbles, not stomps. He freezes while watched and approaches when unobserved, like the other ghosts. Existing Boo art is enlarged and given a crown. King Boo also joins Supporting Cast with Boo's native Action power.

MORDOR: Removed the fire-shooting Homer/Mage Marge enemy duos and replaced those encounters with Mordor Orc patrols. Existing Ork Willie positions are also converted to the same stable ground-patrol logic. Six orcs and one regular Troll patrol clear lanes. The first orc is shifted left; every new lane is checked against platforms. Troll Moe is removed from the Griffin living-room group; Brian and Stewie remain there. The regular Troll appears in Mordor.

HEALTH: Four-hit maximum for ordinary final bosses; existing timed encounters retain their three-hit chain. Office Hours: Wolverine and the first Shao Kahn/Shang Tsung pair have two hits each, Dr. Doom/Thanos have three, and the remaining ending pairs have four. Timed resets use each encounter's actual maximum. Death Star/Mace Windu side-boss barrels now use four charges and reduce health on every charge instead of retaining the old five-hit accounting.

HUD: Attack rules are shown in the HUD, including the rules for every active visible miniboss. World-space room instructions are removed. World-space character names and HP remain. The timer has its own row below attack instructions so they do not overlap. Tutorial text now points to the HUD. Existing final-boss HUD cards retain their attack rules; their world-space rule text is removed.

VALIDATION: PLAYTEST_v748.json covers 24 board builds/renders, idle hover animation, honey shots, Buzz Bee's stomp-only health, King Boo's special-only health, watched/unwatched ghosts, a 30-second bird-spacing simulation, Mordor lane clearance and Office Hours health escalation. FINAL_CHECKS_v748.json covers all 51 boss waves across the 24 boards, Supporting Cast powers and registered-enemy damage. SMOKE_v748.json checks final barrel accounting and multi-enemy HUD rules after the final adjustments. No runtime errors in these targeted automated checks. This is not a human completion of the full campaign.

All earlier v747 gameplay changes remain unless superseded above. Historical README/art/test files refer to their named earlier versions.
