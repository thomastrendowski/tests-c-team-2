C-TEAM v874: HALL OF QUESTIONABLE FAME

Extract this ZIP into a NEW folder. Open Start_Local_Test.html for the local test build, or Start_Game.html for the normal progression build.

ACHIEVEMENTS
The intro screen has an Achievements button. All 27 team achievements from the supplied document are included, as confirmed during implementation. A matching team earns its trophy by clearing any level. Meg + Minion may have any third teammate. Each achievement shows a checkmark when earned. Trophy progress is out of 27. Existing character unlocks, storyboards and game progress stay in the same save.

MODIFIERS
The intro screen has a Modifiers button. Settings apply only to Anything Goes and Anything Goes: Rivalry, when starting a level. They do not change normal progression. The five permanent unlock thresholds remain:
  5: Hard Mode
 10: Zombie Mode (unlock recorded; gameplay pending, toggle disabled)
 15: Pick Your Enemies
 20: No Cooldown
 25: Unlimited Specials
No sixth reward or One-Hit Wonder was added. Settings combine, and changes take effect at the next level start.

Hard Mode: eligible ordinary enemy population is multiplied by 1.25 and rounded up. Bosses and mandatory encounter actors are excluded. Extra actors use existing definitions and are placed on available surfaces outside walls, cereal hazards and occupied locations. Ordinary one-hit enemies gain a visible first-hit indicator and require a second separate normal hit. Existing multihit health is retained. Extra Power damage continues through the original combat paths. Boss attacks gain one HP of damage through the existing HP damage system; protection and invulnerability are handled before that damage. Boss health, movement and vulnerability rules are unchanged.

Pick Your Enemies: select up to ten entries from the full character / Morph Up / Supporting Cast catalog. Choices repeat across eligible ordinary enemy slots. Mandatory bosses and scripted encounters remain. Selecting no enemies keeps the authored cast. Existing character art and attack adapters are reused; no new art or sound assets were added.

No Cooldown: removes F recharge after an active attack ends. Active attack locks remain in place. It does not grant Extra Power charges.

Unlimited Specials: Extra Power availability is unlimited while retaining the existing activation accounting, animations and safety locks. It does not itself remove F recharge. The original charge limits return on a level started without this modifier.

Zombie Mode: this build had no existing zombie gameplay system. Its permanent 10-trophy unlock and menu entry are implemented, but its control is explicitly labeled gameplay pending and cannot be enabled. No zombie behavior was invented.

MODIFIED FILES
Game_Files/Game/js/cteam-v664.js: achievements/save integration, menu controls, mode-scoped modifiers, optional boss damage source propagation, and recharge handling.
Start_Game.html, Start_Local_Test.html, Game_Files/Game/index.html, Game_Files/Game/Local_Test.html: build query updated to 874.
README_v874.txt and QA/v874-*.txt: implementation notes and validation evidence.
All existing assets remain in the package. No image/audio files were removed or regenerated.

VALIDATION LIMIT
Validation uses a deterministic JavaScript engine harness with mocked canvas/audio/DOM media. Automated compatibility checks are not a full visual or audio playthrough. See QA evidence for the exact checks performed.
