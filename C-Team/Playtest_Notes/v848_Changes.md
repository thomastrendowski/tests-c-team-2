# C-Team v848: Leroy correction and package cleanup

Leroy Jenkins is a Morph-Up, not a regular playable character. The playable roster is restored to 80.

- Removed v847's extra playable registration, regular-character stat registration, input/render overrides, and duplicate player ability implementation for Leroy.
- Restored the existing final:leroy Morph-Up, its original dash and double-jump fire-breathing chicken. Leroy still appears alongside Amy in Painting; defeating him unlocks his Morph-Up and shows the Morph-Up profile popup.
- Preserved earned Leroy rewards. A mistaken v847 Leroy regular favorite converts into his Morph-Up favorite. Other favorites, completion data and story progress remain intact. Save keys and existing character indices remain unchanged.
- Deleted eight verified unreferenced backup bundles, containing obsolete copies of game/image data. These accounted for 24,348,777 compressed bytes in v847 and were not imported by a launcher or runtime source.
- The dedicated cast-v689 Yeti files were already absent. Obsolete backup copies are now removed too. The separate, used Abominable Snowman is retained.
- Catwoman's current supplied-sheet crops, stationary Gotham whip and four-star ratings remain. The new crops and metadata occupy only 273,143 raw bytes. Live asset aliases are retained for compatibility.
- Audited 17 exact duplicate file groups. Referenced sprite and audio paths were retained because identical bytes alone do not establish that a path is unused. No broad gameplay rewrite or speculative deletion was performed.

## Verification

Syntax checks passed. All 24 boards built, updated and rendered in headless Chromium without page errors or missing resources. Focused checks confirmed the 80-character roster, one Leroy Morph-Up catalog entry, Painting encounter/reward, Morph-Up popup, original dash movement, fire-breathing chicken, saved-progress repair, stationary Catwoman and four crocodile frames.

These are automated targeted checks, not complete manual playthroughs. Physical controller hardware and perceived audio mixing were not assessed. Open the usual Start_Game.html or Start_Local_Test.html after extracting the complete ZIP.
