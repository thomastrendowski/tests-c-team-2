# C-Team: Playtest Round 1 Implementation

**Logged:** November 1, 2026  
**Status:** Round 1 implemented in v846; automated checks completed.  
**Authorization:** Implemented November 2, 2026 at the user’s request. The earlier hold is superseded.  
**Next reports:** Add to a separate **Playtest Round 2** list. Do not add to Round 1 unless explicitly requested.

## Round 1 fixes

1. **Deadpool hurt sound:** Increase Deadpool's hurt sound volume to **3×** its current level.
2. **Lilo & Stitch selection audio:** Play the **Hula Song** when either Lilo or Stitch is selected.
3. **Morph-Up health persistence:** Switching characters or powers must never restore Morph-Up health or resurrect a lost Morph-Up. If it had 2 HP remaining before switching, it must have 2 HP upon return.
4. **Supergirl sprite size (NYC):** Fix sprite sizes changing across her in-game animations; keep dimensions consistent.
5. **Restore Super Bear (NYC):** Restore him as an enemy with **only his designated special attack**; do not enable his other F or extra specials.
6. **Special-Only boss damage:** Hard-code boss hit logic so qualifying moves deal **1 HP per successful attack** against Special-Only bosses, including abilities that may be labeled **Attack** or **Special**, F attacks, double-jump specials, and stun-type specials. Do not count unintended duplicate hits from one attack activation; ordinary nonqualifying moves should not damage Special-Only bosses.
7. **Deadpool character-selection audio bug:** After Deadpool is used, other selected characters must not play Deadpool's hurt sound. Reset active audio and play the selected character's own sound.
8. **Homer special description:** Label the special **“The Simpson Family Joins In!”**
9. **Supporting-cast integration + Clayface copy fix (consolidates earlier #9, #13, #14):** Audit enemies for duplicate/incompatible character definitions and reuse their supporting-cast counterparts where available. For missing supporting-cast definitions, register them where appropriate or remove unintended duplicates. Clayface's copy attack must select the *nearest eligible enemy* within range **4** (check coordinate scale), and revert to his own form upon **either taking a hit OR double-jumping**. Fred Flintstone copying worked; Captain Crunch copying failed in Smooth Criminal Cereal. Ensure Captain Crunch has one compatible shared definition and his supporting-cast special uses the **existing anchors**, while his enemy attacks may differ.
10. **Kool-Aid Man sprites:** Fix missing in-game walking sprites and incorrect animation that looks like a hurt sprite. Since proper hurt sprites are absent, consider removing the visual hurt effect.
11. **Trix rabbit per cereal bowl:** In Smooth Criminal Cereal, spawn **only one Trix enemy per cereal bowl**.
12. **Flamingo pickup during abilities:** Prevent collecting flamingos while executing an attack or special; observed with Lilo & Stitch. Apply consistently across characters.
13. **Goomba Gauntlet fire flower enemy:** Register the fire-spitting **Piranha Plant** as supporting cast.
14. **Smooth Criminal Cereal JavaScript error:** Investigate `Uncaught TypeError: Cannot set properties of undefined (setting 't')` at `cteam-v664.js?v=845:49101`. User suspects Trix Rabbit, but cause is **not confirmed**. Inspect the undefined object and the related enemy/spawn/animation code, including possible duplicate Trix instances; test alongside #11.

## Playtest handoff

- These 14 items define the implemented **Round 1** scope.
- Round 1 is implemented in this package.
- Capture new bugs and improvements under **Round 2** separately.


## Implementation details

- Deadpool hurt audio runs through a dedicated gain node set to 3. The played audio element is the one connected to that node. A stale selected Deadpool row no longer overrides another character’s selected sound.
- Lilo & Stitch selection uses the existing Hawaiian dance song, `assets/v810/dance.mp3`.
- Morph-Up health is tracked per player, team slot and power. Character/power swaps retain remaining health, zero-health forms stay lost, and the progression watcher does not reset an existing HP value. The ledger resets when a new world is built. Save keys and stored unlock data are unchanged.
- NYC Supergirl flight frames use their opaque bounds at a fixed rendered height. NYC restores the three existing Super Bear enemy instances and their flying special, without enabling their punch or disabled laser volley.
- Special-only boss damage remains one HP. The existing hit routes now share activation records so contact, stun and projectile paths from one activation cannot each subtract health. Jump/TNT/forcefield gates remain in their existing handlers.
- Homer’s current family special is labelled **The Simpson Family Joins In!** in both its description and catalog metadata.
- Clayface’s nearest-target search combines existing combat targets with legacy enemy entries. Captain Crunch’s five cereal-level instances resolve to the single supporting-cast `crunch` definition. Copy distance is limited to 75% of canvas width, matching the engine’s four-star range scale, measured between hitbox centers. Existing hit and double-jump reversion routes are retained.
- Captain Crunch’s F attack and supporting-cast special use the existing three-anchor projectile attack. Enemy anchor logic is unchanged. Supporting-cast catalog audit found 268 entries and no duplicate names.
- Kool-Aid Man walking/dash sprite keys now use a numeric modulo inside parentheses. Previously the expression applied modulo to a concatenated string and produced `NaN`. Walking uses all four supplied frames. Hurt status no longer substitutes the hurt sprite.
- Trix creation reuses an actor already owned by the same cereal bowl. Three bowls each retain exactly one Trix during the focused simulation.
- The shared flamingo-touch function rejects active attack/special states. Idle collection remains available, including in the existing two-player collection route.
- Piranha Plant is registered in supporting cast and reuses the existing 29-frame sprite strip and fireball rendering/damage system. Its card uses one cropped frame.
- The cereal crash was caused by advancing a stale cast through `p._ct586NPC.t` before checking whether the character still owned an NPC state. Validation now precedes that write.

## Validation

- JavaScript syntax checks passed for both edited scripts.
- Headless Chromium loaded the game without page errors or missing resource responses.
- All 24 levels built, updated and rendered without exceptions.
- Focused browser checks covered three Trix bowls, stale-cast cleanup, NYC flight roster/rendering, four Kool-Aid walking frames, special-only boss hit deduplication, idle/attack/surf/dance flamingo collection, Captain Crunch copy/anchors, Piranha fireballs, living/depleted Morph-Up swaps, player-two swaps, and Clayface hit/double-jump reversion.
- Morph depletion was checked through the real damage route for Kool-Aid Man, Homer/Marge and Supergirl.
- The cereal and NYC boards each ran an additional 180 simulation frames. A final focused check confirmed Piranha Plant renders through the live player draw route using a 189 × 200 sprite cell and fires three fireballs.
- The 3x Deadpool gain connection and the selection song were checked programmatically. Perceived loudness and audio mixing were not assessed by listening.
- These are targeted automated checks, not complete playthroughs of every character, controller, mode and boss phase.

## Package and scope

Open the usual `Start_Game.html` or `Start_Local_Test.html` after extracting the complete ZIP. Existing game paths and all original assets remain present. Changed runtime scripts use cache version 846.

Round 2 is not implemented. Its updated list and supplied Catwoman sprite sheet are preserved separately under `Playtest_Notes`. The game’s Catwoman assets and behavior are unchanged in this round.
