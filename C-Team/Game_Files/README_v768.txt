THE C-TEAM v768 — Complete game and all-unlocked local test

Extract ALL files from this ZIP to a fresh folder.
Open Start_Game.html for the actual game.
Open Start_Local_Test.html for all-unlocked testing.
Keep the Game and Media folders next to both launcher files.

LOCAL TEST
All characters, Morph Ups, upgrades and both Anything Goes modes are available
immediately. Completing Office Hours is not required in this test launcher.

ACTUAL GAME
Anything Goes Mode and Anything Goes: Rivalry Mode stay locked until the final
level, Office Hours, is completed. The ending now preserves the authorized final
exit while its five pages are shown, allowing completion to be saved correctly.
Verified through the actual final-exit and ending flow, then by reloading the
actual game: both modes remain unlocked. Both modes were launched successfully
from the actual game after completion and from the fresh Local Test launcher.

YOSHI
Action uses the tongue with its existing sound. It aims at a nearby regular
enemy in front, extends to latch onto their body, holds them using Woody's
capture flags, and reels them toward Yoshi's mouth at Woody's pull speed.
The enemy is defeated/eaten only at the mouth. The pull preserves its position
between frames, preventing walking or platform logic from snapping it back.
Short enemies and nearby elevated enemies can be caught. Bosses are not eaten.
Extra Power remains the existing ground pound.

TESTS
QA_v768.json: fresh actual-game locks, final exit, five ending pages, completion
save, reload, fresh Local Test all-unlocked checks, and both mode launches in
each launcher. No JavaScript errors.
YOSHI_QA_v768.json: actual Action inputs for P1 and P2, right/left facing,
16-pixel ground enemy, elevated platform enemy, custom enemy, and retained
attack sound. All latch/pull/alive-until-mouth/eat checks passed.

All previous v767 gameplay and content changes are included in this complete ZIP.
