> Superseded for Leroy and package cleanup by v848_Changes.md. Leroy is a Morph-Up; the playable roster is 80. The following records the v847 implementation.

> Superseded for Leroy and package cleanup by v848_Changes.md. Leroy is a Morph-Up; the playable roster is 80. The following records the v847 implementation.

# C-Team v847: Round 2 implemented

Updated from the v846 Round 1 package. Extract the complete ZIP and open the usual Start_Game.html or Start_Local_Test.html. Round 1 implementation notes and checks remain included.

## Changes

- Controller Jump confirms and advances Character, Morph-Up and Level Selection. Attack goes back. Gameplay mappings remain unchanged. Controller level confirmation completes the existing arm-and-launch sequence in one Jump press and plays the selection sound once; pointer and keyboard confirmation retain their existing flow.
- Stay Puft selection uses the existing entrance announcement.
- Fresh saves choose six characters in addition to the three fixed starters: Li'l Sebastian, Awesomeo and Little Debbie. The character grid fits all 81 playable entries and both navigation controls.
- Bluey & Bingo unlock on completion of McDonald's PlayPlace, verified as Level 7. Existing paired characters remain paired.
- Kansas: Mrs. Butterworth replaces Snuffy in the midboss room, John Wick remains, and Snuffy appears as a regular enemy in the color section.
- Tokyo: existing T-Rex final boss retained; Oprah added beside Megazord.
- Goomba cave: Kanye + Yoshi replace Donkey Kong; Peach and the cave route remain.
- Waterfall: Cruella replaces Meeko; Katniss + My Little Pony added. Both encounters accept any attack and have two HP.
- Shaqtis: one Fred becomes Night King; the other Fred remains. Night King's reward is his Morph-Up.
- Pride Lands: Forrest Gump appears with Timon and has two HP, accepting any attack.
- Painting: Leroy joins Amy and unlocks as a regular playable character. His existing dash art and original fire-breathing chicken special are reused. An explicitly selected Leroy Morph-Up favorite in an old save migrates to the regular roster.
- Every newly earned character or Morph-Up queues its profile content and selection audio. Encounter rewards save immediately. Existing save key/version and level completion data remain compatible. All 81 playable entries have a starter, chosen favorite or level/encounter unlock path.
- Dedicated Painting Yeti logic and eight sprite files removed. The separate Abominable Snowman remains.
- Crocodile rendering uses all four existing frames with opaque-bound cropping and consistent height, including Painting.
- Catwoman remains Supporting Cast. All older sprite payloads now resolve to crops from the supplied sheet, preserving shared asset indices and aliases. Gotham's four Catwomen stay stationary and whip. F uses Wolverine's claw sound; Special uses Motaro's tail-whip sound. Every rating and special-charge maximum is four.
- Active Catwoman and Leroy abilities retain Round 1's flamingo pickup restriction. Leroy chicken damage uses the existing shared damage route, retaining boss activation deduplication.
- Fixed a discovered heart-handler conflict: the progression wrapper now replaces a configurable push descriptor rather than assigning to a non-writable property installed by the existing heart filter. Filtering and reward classification are both retained.

## Verification and limits

JavaScript syntax checks, controller Character/Morph-Up forward/back routes, one-press level launch, unchanged gameplay Jump/Attack mapping, headless browser loading, all 24 board builds/updates/renders, fresh nine-character availability, reward ownership, unlock profile queue, Goomba cave transition, four crocodile frames, stationary Catwoman, requested audio paths, four-star ratings, Leroy dash and chicken, and selection-grid geometry were checked programmatically. Round 1 regression checks also passed for three single-owned Trix actors, stale cast cleanup, idle versus active-ability flamingo pickup, one-HP special-only boss damage with activation deduplication, the three NYC Super Bears and four Supergirls, and single Captain Crunch/Piranha supporting entries. Both new encounter rewards and level-completion rewards persisted across reload, without replaying an old unlock popup. Detailed browser outputs are included beside this note.

The automated harness disables automatic frame scheduling and image decode gating so it can advance the simulation deterministically. It does not change shipped game code. Audio asset routing was checked, without listening to perceived loudness or mixing. Physical controllers, full playthroughs, every character combination and long-term balancing were not manually verified.
