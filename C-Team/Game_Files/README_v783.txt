THE C-TEAM — v783

Extract ALL files. Open Start_Game.html for normal progression or Start_Local_Test.html for all-unlocked testing. Keep Game and Media beside the launch files.

CHANGES
- Optimus Prime: new four-frame transparent WebP walking sequence, with separated stride and passing/crossing poses. Stable feet and scale. Truck transformation and robot charge retained.
- Pocahontas: maximum Range 2 and Recharge 3. ATTACK animation starts at frame zero on every cast, with a consistent cooldown timer.
- Ralph: SPECIAL plays only the Riddler clip; the generic fire sound is suppressed.
- Dossier: quote/combat cards meet the blue preview at its upper edge. Darth Vader uses the updated illustrated portrait in the native portrait map as well as selection. Hobgoblin has a working glider portrait in both routes.
- Bowser: ATTACK now launches the separate fireball from his original sprite sheet, with the existing flame sound. Only one fireball may be active; it ends on collision/range expiration. Bowser is lowered 2px. His shell SPECIAL is retained.
- Clayface: idle/walking art reduced by 1.1x and lowered 2px.
- Crash: full stat-scaled jump to the apex before the slam; removed the early forced-descent timer.
- Hobgoblin: SPECIAL lifts off into five-second glider flight with vertical steering, toggle-to-land, and Dr. T flight audio. Pumpkin impacts use the bomb sound.
- Iron Man: landing uses the authored seat/boot anchor instead of the smoke-cloud edge, lowering the body about 28px in the reported landing pose. Flight audio follows the actual flying state.
- Morph alignment: physical body anchors preserved for Joker wheels and vehicle effects. DeLorean idle/drive frames are leveled so both tire contacts share one floor line. Randall frames are leveled using front/rear hoof contacts. Shared ground alignment remains active for the rest of the roster.
- Mega Man: short ATTACK holds cancel; release after a full one-second charge to fire the piercing beam.
- Michael Jordan: the four supplied figures are split at their actual boundaries, converted to transparent WebP and installed for walking. Old five walking payloads removed from the embedded image bundle; ATTACK/projectile art preserved.

VALIDATION
Targeted checks passed for four Optimus frames and retained transformation, repeated Pocahontas casts and stats, Ralph sound selection, one-at-a-time Bowser fireballs, Crash apex before slam, Hobgoblin takeoff/steering/audio/use counting, Mega Man early-cancel/full-charge release, Iron flight audio and landing anchor, new Jordan assets, portraits, and compact dossier geometry. Local-file checks report zero uncaught browser errors, 24-board build/step/render smoke checks, clear stomp-boss lanes, Clayface's +2px baseline and matched DeLorean tire contacts. Dossier tested at 1280x720 and 800x600. These checks are not a complete playthrough.

Earlier v782 changes remain included. See ARTWORK_v783.txt for sprite provenance and the image-generation prompt.
