C-TEAM v876

Enable Pick Your Enemies in Modifiers, then enter Anything Goes.
Choose your characters, choose 1 to 10 enemies, then choose a level.
Enemy choices repeat in the selected order. Mandatory bosses and scripted encounters remain intact.

Ghost Enemies replaces Zombie Mode at the existing 10-trophy reward.
Ordinary enemies render at 50% of normal opacity. Bosses and players retain normal opacity.
Zombie tint and red-eye rendering removed. Existing ten-trophy unlock migrates; Ghost starts off.
Local Test retains all achievement and modifier unlocks.

Verification: actual character/picker/level button flow, back navigation, empty selection guard,
maximum ten, exact repeated ten-choice rotation, engine setup across all 24 levels,
opacity and state restoration, normal-mode roster restoration, save migration,
contact damage, stomping, and Ghost + Pick + Hard two-hit combination passed.
Tests use a DOM harness with mocked canvas/audio. A full visual and audio playthrough was not performed.

Changed game files: Game_Files/Game/js/cteam-v664.js and four HTML launchers.
Added this README and QA logs. No existing sprites, sounds, music, storyboards or other assets removed.
