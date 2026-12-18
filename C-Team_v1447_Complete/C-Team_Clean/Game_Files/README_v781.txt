THE C-TEAM — v781

Extract ALL files. Open Start_Game.html for normal progression, or Start_Local_Test.html for all-unlocked testing. Keep Game and Media beside the launch files.

CHANGES
- Dossier font and panel layout are compact. Bluey/Bingo and Doc Ock descriptions explain ATTACK and SPECIAL directly; Doc Ock has no redundant star-rating prose in his attack description.
- Doc Ock uses the supplied four walking poses and separate idle pose. The old walk and idle files were removed.
- Shared rendering anchors visible feet to the supporting ground/platform. Saved foot positions for 819 assets support local HTML launch without depending on browser pixel-read permissions. Includes Forrest, Granny, Kanye/Yoshi, Katniss and normal Goombas. Loch Ness Monster receives the requested additional 10px offset.
- Yoshi's normal Action input now goes directly to the tongue engine. The tongue visibly extends, attaches to one ordinary enemy, reels it to Yoshi's mouth, then defeats it only at full retraction. The captured enemy is protected from generic attack damage and remains visible during the pull.
- Optimus SPECIAL replaces the large Megatron helper: six drawn transformation poses play robot-to-truck, the truck dashes forward, then the poses play backward to return to robot form. All new assets are WebP. Megatron remains in the game as an enemy/boss.
- Chuck Norris's existing hurt clip is explicitly restored for damage and selection.
- Stompable bosses, including encounters with mixed JUMP phases, are placed and constrained in clear horizontal lanes beside overhead platforms/blocks. Their own supporting platform is preserved.

VALIDATION
24-board build/step/render smoke pass with stomp-lane overlap checks. Targeted checks cover the new Doc walk frames, transformation and reverse sequence, one-charge SPECIAL accounting, normal keyboard tongue input, live target during the pull, zero tongue length at swallowing, the reported ground-alignment cases, and compact dossier layouts at 1280x720 and 800x600. These checks are not a full playthrough.
