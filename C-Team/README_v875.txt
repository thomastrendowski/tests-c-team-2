C-TEAM v875

Extract into a new folder. Open Start_Local_Test.html for the fully unlocked test build, or Start_Game.html for normal saved progression.

ACHIEVEMENTS
All 27 achievements now use their original emoji emblems. Each responsive card contains the trophy name, completion status, a CHARACTERS label, the full team, and its description in one box. The collection scrolls, supports keyboard focus, and adapts from three columns to one on narrower screens.

LOCAL TEST
Local Test now starts with all 27 trophies and all five modifier unlocks available. Modifiers still start OFF unless you previously selected them. Test unlocks use the existing separate Local Test save and do not grant rewards in the normal game.

ZOMBIE MODE
Zombie Mode is now implemented and selectable. It gives ordinary enemies a desaturated greenish tint, subtle dark shading, and glowing red eyes. The effect is applied at draw time, including enemies selected through Pick Your Enemies. Player sprites, bosses, scripted encounters, enemy behavior, attacks, stats, and original image files are unchanged. Turn the modifier off and the normal rendering returns. It remains an Anything Goes modifier and normally unlocks at ten trophies.

OTHER MODIFIERS
Hard Mode, Pick Your Enemies, No Cooldown, Unlimited Specials and the 27-trophy progression are retained from v874. No additional reward was introduced.

MODIFIED FILES
Game_Files/Game/js/cteam-v664.js: achievement card layout and styling, original emoji mapping, Local Test reward availability, Zombie Mode descriptor and optional enemy rendering.
Four HTML launchers: updated script query to v875.
README_v875.txt and QA/v875-*.txt: current change notes and validation evidence.

VALIDATION
Targeted automated checks cover all 27 emoji cards, team and description content, scrollable collection semantics, all five Local Test unlocks, normal-mode save isolation, the ten-trophy Zombie unlock, enemy-only visual rendering on Goomba Gauntlet / Island of Misfit Toys / Smooth Criminal Cereal, unchanged enemy position/velocity/health during rendering, and clean modifier disabling.
Canvas/audio are mocked in the JavaScript harness. A full visual browser playthrough remains unverified. Earlier v874 Hard Mode and modifier validation reports remain in QA as historical evidence.
