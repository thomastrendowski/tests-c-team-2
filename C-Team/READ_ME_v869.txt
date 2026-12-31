THE C-TEAM v869

Extract the entire ZIP into a NEW folder. Open Start_Game.html for normal play,
or Start_Local_Test.html for all-unlocked testing. Keep Game_Files alongside
the launchers. All v868 changes are retained.

This update
- Sticky Bandits no longer enter Bluey & Bingo's shared renderer. Only Harry
  and Marv appear. Their existing switch controls, health and charges remain shared.
- Jack's updated hand-extended sprite replaces the old embedded-pumpkin throw
  sprite. One separate pumpkin starts at his hand and travels at that height.
  The pumpkin is roughly the same size as his conjured pumpkin, and only one
  projectile can be active per Jack. He holds the hand pose until it explodes.
  Jack's walking/casting frames use common scale and foot anchors.
- Juggernaut uses the same supplied walking/ground-pound artwork as Supporting
  Cast, enemies and Mystique's helper. Idle holds frame 1; walking animates only
  while moving. All stats and special charges are five stars.
- Restored the PlayPlace storyboard gallery lookup and its level pickup.
  The image was present, but the gallery requested an outdated full-size path.
- Snow's visible ground is 3 pixels higher. Haunted Hollow's crypt artwork is
  10 pixels lower. These visual adjustments leave collision physics intact.
- Harry Vanderspiegel's primary attack animation runs 1.2x faster than v868.
- Removed ordinary, non-boss Grinch actors inside the final Misfit Toys workshop.
  The existing boss Grinch is retained.
- Added Kevin McCallister and the Pigeon Lady as two additional final-workshop
  bosses. Each has 2/2 HP and accepts special attacks rather than stomps.
- Added both to Supporting Cast with three-star stats and three special charges.
  Kevin sets a toy car on the floor; it rolls forward and explodes.
  The Pigeon Lady throws a pigeon in an arc; it explodes on impact.
  Their secondary Supporting Cast move is Ground Pound.
- Both explosions use Tom Brady/Gronk's explosion cue. The Pigeon Lady uses
  Crazy Cat Lady's voice cue without invoking any cat/meow attack behavior.
- All 26 new or revised sprite frames are transparent WebP. New Jack artwork
  replaces the obsolete v868 Jack payloads instead of keeping a duplicate set.

Validation
JavaScript syntax, crop review, actual special-only boss stomp collisions,
boss health transactions, exclusive Sticky Bandits rendering, stationary
Juggernaut art and shared helper frames, Jack's single hand-height projectile,
Supporting Cast stats/charges, car/pigeon attacks and ground pounds, workshop
enemy projectiles, PlayPlace storyboard placement/image mapping, Harry's attack
clock and changed-level build/update/draw paths were checked automatically.

Engine checks use a simulated DOM, canvas and audio environment. A full browser
playthrough and listening check are not claimed.
