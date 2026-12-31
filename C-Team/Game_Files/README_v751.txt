THE C-TEAM — v751 — PATROL / RIDER / CAVE DEBUGGING

Extract into a fresh folder. Open Start_Local_Test.html for all-unlocked testing or Start_Game.html for normal progression. Do not mix older game files into this folder.

Apocalypse: a large sparkling forcefield charges for one second while allowing turning and movement. It then flies forward in the facing direction at release. The existing Apocalypse F sound plays on charge and again on release. Recharge remains two stars. Field radius is 75 pixels.

Both Caves of Wonders: a seven-second cycle, with one second of shaking and the original Mordor quake sound before the lava starts rising at 7, 14, 21 seconds. The rise lasts .3 seconds, high phase .55 seconds, and recession .35 seconds. The sound stops when the surge subsides. Three fixed platforms stay solid and above the lava. Pause and portal transitions suspend the timer. Each cave starts a fresh cycle on entry.

Painting level: retired the vehicle-type patrol implementation. Coyote, Troll, Pongo, Hulk Hogan, Crocodile and Chain Chomp use unified enemy collisions and separate patrol lanes distributed through the available stretches outside miniboss rooms. Physical downward stomps now defeat these regular enemies. Crash has two encounters centered at one-third and two-thirds of the board, with JUMP / SPECIAL / JUMP and SPECIAL / JUMP / SPECIAL sequences. Surviving stomp targets recoil sideways and keep a moved patrol lane.

Ordinary inert brick boxes are removed throughout the game. C reward boxes and solid brick portal dividers remain. Reward contents are unchanged.

Jungle: removes Lara Croft enemies. Adds Diddy & Dynamo (the cap-wearing monkey/blue ostrich in the supplied sheet), mounted Orko & Battle Cat, and Diddy + Yoshi as regular patrols. Orko fires purple magic, Diddy/Dynamo fires feathers, and Diddy/Yoshi throws green shells. All three are also selectable Supporting Cast. Walking frames advance with distance moved rather than cycling while idle. Four walk poses and one attack pose per rider are used.

Goomba Gauntlet: Diddy + Yoshi joins as a three-hit miniboss, throwing green shells, with JUMP / SPECIAL / JUMP hit requirements shown in the HUD.

Jungle tree rooms: moves crocodiles and riders away from the portal machinery. Second-room riders and regular crocs have separate interior patrol lanes. Donkey Kong & Rambi has fresh selective crops from the full original atlas, preserving Rambi's complete face and horn; four walks, three charge poses and one jump pose are stored as WebP. No new giant source atlases are shipped.

Egypt: the snakes now patrol left/right across a bounded lane instead of standing still.

Miniboss variety: Dixie uses JUMP / SPECIAL / JUMP, Brian is jump-only, Stewie and Call Girl are special-only, John Wick alternates SPECIAL / JUMP / SPECIAL, and Grim Reaper is special-only where that named encounter is used. Existing explicit rules for Wonder Tweek, Jafar, Evil-Lyn and others remain. ANY ATTACK remains on selected encounters, including Fred, Casper and Buzz Bee. Existing health caps and timed-hit encounters remain.

Assets: all added images are transparent WebP. Selective crops only. Retired four unused full army source sheets, superseded clipped DK crops and older duplicate control bundles from the delivered archive. Existing loader bundles are retained because they contain shared campaign art and sound data.

Validation: PLAYTEST_v751.json records actual physical stomps on the Painting patrols, attack projectiles, Apocalypse's delayed release and turning, lava warning/surge sampling in both caves, pause behavior, snake patrol reversal and the Yoshi miniboss accepting/rejecting the correct attacks. FINAL_CHECKS_v751.json and TARGETED_v751.json record board loads/rendering and the second tree-room checks. These are targeted automated checks, not a human completion of the campaign. Historical version notes are superseded by this file.
