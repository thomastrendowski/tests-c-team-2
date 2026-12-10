THE C-TEAM v870

Extract the entire ZIP into a NEW folder. Open Start_Game.html for normal play
or Start_Local_Test.html for all-unlocked testing. Keep Game_Files alongside
the launchers. Previous v869 updates are retained.

Changes
- Pigeon Lady now uses the Browns QB throw sound for her primary attack,
  including her boss version. Her explosion sound is unchanged.
- Chuck Norris's selection header replaces all five stat ratings with:
  "Chuck Norris does not need stats."
  His attack label now includes Roundhouse Kick, Passive Counterkick and
  Immune to Environments. His special remains Atomic Roundhouse.
- Added four King Moonracer enemies that patrol on the ground between the
  workshops. Retired the old floating, screen-crossing Misfit Toys lion.
- Christmas platform enemies are pinned to a current visible platform.
  A stale platform reference is replaced rather than leaving Vader floating.
- Removed regular, non-boss Grinch actors throughout Misfit Toys, including
  legacy actor/enemy/runner lists. Existing boss Grinches remain.
- Corrected the actual snow background's split point to the visible snow edge.
  The white snow surface now meets the physical floor instead of showing a
  water-colored gap below characters. Legacy delayed render installers also
  use the corrected snow renderer, so they cannot restore the old position.
- Haunted Hollow's crypt artwork is split at the foreground floor ledge.
  The wall and floor portions fill the screen and meet at the collision floor.
  Ground physics and character positions have not been shifted to compensate.
- No new image or audio payloads were required for these changes.

Validation
Automated checks confirmed four moving, grounded Moonracers and no old flying
lion; regular Grinch removal across multiple enemy containers with bosses
preserved; holiday actor support rebinding; the snow draw beginning at y=471
beside the physical floor at y=472 and covering the screen bottom; crypt floor
alignment at y=472 with full-screen coverage; the Pigeon Lady's Browns QB cue;
and Chuck's selection header rendering zero stat ratings with the complete
attack description. Snow, Haunted Hollow, PlayPlace and Sentinel Factory
build/update/draw checks passed. Actual source background artwork was also
reviewed with the corrected floor mapping.

Engine checks use a simulated DOM, canvas and audio environment. They do not
replace a full browser playthrough or an audio listening check.
