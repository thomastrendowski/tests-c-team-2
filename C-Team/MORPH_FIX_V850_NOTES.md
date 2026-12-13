# C-Team v850: Morph Up corrections

Use this complete build in place of v849. Extract the entire ZIP to a new folder, then open `C-Team_Clean/Start_Game.html`. `Start_Local_Test.html` is the separate all-unlocked test launcher.

## Corrected behavior

- **Actual transformation:** Li'l Sebastian's native update and three older rendering paths now yield to an active Morph Up. Michael Myers uses his own visible body instead of retaining the horse. The shared guard also covers duo, vehicle, NPC and newer Morph Ups, including player two.
- **Catwoman flash:** One slot in the transformation sparkle sequence incorrectly referenced a Catwoman walking sprite. It now reuses the neighboring sparkle image without loading another image. Catwoman's actual character art remains intact.
- **Clean reversion:** The shared revert clears the generic Morph Up marker and identity as well as the shield. This prevents Frodo + Gimli and Grinch + Max from regenerating a shield after their body has reverted.
- **Less repeated work:** Morph detection caches catalogue membership instead of rebuilding and sorting the catalogue for every query. Foot alignment caches its image-source classification instead of repeatedly scanning large embedded sprite URLs. Cache entries refresh if the build or source changes.
- **Poison Ivy:** Her shared four frames are authored facing left. The Gotham enemy now flips them for rightward travel, cycles all four poses, and uses consistent scale and torso anchors to reduce sideways jitter. Her behavior and Harley's helper direction are preserved.

## Verification

- All **42 Morph Ups** equipped from Li'l Sebastian and produced a visible body other than the previous horse-only rendering result, without JavaScript errors. These checks establish visible transformation, not exhaustive correctness of every attack pose.
- Michael Myers' actual image was identified in the player canvas draw calls. His competing Sebastian power flag stayed cleared while morphed.
- Real damage on Myers' last shield hit restored Li'l Sebastian and cleared Morph Up state.
- Focused final checks for Bowser, Frodo + Gimli, Grinch + Max and Michael Myers confirmed the original character row and body return, with no remaining shield, generic marker or identity.
- Ivy rendered frames **0, 1, 2 and 3** in both directions. Rightward motion flipped the left-authored art; leftward motion preserved it.
- The transformation's former Catwoman slot now shares the adjacent sparkle image object.
- Main JavaScript and all **43 decoded scoped patches** passed JavaScript syntax checks.

## Performance observations

This is a single warmed 100-frame simulation-plus-render sample for each state in headless Chromium with software rendering. It is not a frame-rate promise for the playtest computer.

| State | v849 median / p95 | v850 median / p95 |
|---|---:|---:|
| Normal Lil Sebastian | 23.0 / 32.0 ms | 16.9 / 27.7 ms |
| Michael Myers Morph Up | 28.0 / 38.5 ms | 20.2 / 25.7 ms |
| After reverting | 22.1 / 26.4 ms | 15.4 / 22.1 ms |

The fixes remove confirmed state conflicts and repeated computation. Smoothness during extended play and simultaneous attacks still needs checking on the target computer. Existing unique attacks and all Round 3 changes remain in place.

## Package preservation

Only the main game JavaScript, five launcher cache references and these new notes/validation files differ from v849. No original image, sound, video or other asset was removed or modified. Existing save keys and progression version are unchanged. The v849 notes remain as historical records; these notes supersede their unverified Morph Up body and Ivy animation assumptions.

Machine-readable observations: `MORPH_FIX_V850_VALIDATION.json` in this ZIP.
